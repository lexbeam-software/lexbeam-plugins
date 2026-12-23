"""Check the catalog offline, optionally comparing it to public MCP metadata."""
import argparse
import json
from pathlib import Path
import re
import subprocess

ROOT = Path(__file__).resolve().parents[1]
# Only these public hosts may receive the fixed discovery request.
HOSTS = {name: f"https://mcp.{name}.de" for name in ("azubiklar", "installflow", "normlotse")}


def require(condition, message):
    if not condition:
        raise ValueError(message)


def live_tools(host):
    request = json.dumps({"jsonrpc": "2.0", "id": 1, "method": "tools/list"})
    result = subprocess.run([
        "curl", "--disable", "--fail", "--silent", "--show-error", "--max-time", "25",
        "-H", "Content-Type: application/json", "-H", "Accept: application/json, text/event-stream",
        "--data", request, host + "/mcp",
    ], check=True, capture_output=True, text=True)
    body = result.stdout.strip()
    if not body.startswith("{"):
        body = "\n".join(line[5:].strip() for line in body.splitlines() if line.startswith("data:"))
    reply = json.loads(body)["result"]
    require(not reply.get("nextCursor"), f"{host}: incomplete tool list")
    return {tool["name"] for tool in reply["tools"]}


def check(entry, root_readme, live):
    name = entry["name"]
    base = ROOT / name
    host = HOSTS[name]
    manifest = json.loads((base / ".claude-plugin/plugin.json").read_text())
    require(entry["source"] == f"./{name}", f"{name}: wrong source")
    for field in ("name", "description", "homepage", "repository", "license"):
        require(entry[field] == manifest[field], f"{name}: marketplace and manifest disagree on {field}")
    require(f'[{manifest["displayName"]}]({name}/)' in root_readme, f"{name}: missing catalog link")
    for field, route in (("privacyPolicyUrl", "/privacy"), ("documentationUrl", "/"), ("termsOfServiceUrl", "/terms")):
        require(manifest[field] == host + route, f"{name}: wrong {field}")
    config = json.loads((base / ".mcp.json").read_text())
    require(config == {"mcpServers": {name: {"type": "http", "url": host + "/mcp"}}},
            f"{name}: expected one hosted HTTP connection")
    readme = (base / "README.md").read_text()
    require(host + "/mcp" in readme and host + "/privacy" in readme, f"{name}: check server and privacy addresses")
    skills = list((base / "skills").glob("*/SKILL.md"))
    require(len(skills) == 1, f"{name}: expected one skill")
    skill = skills[0].read_text()
    require(f"name: {skills[0].parent.name}\n" in skill, f"{name}: skill name differs from folder")
    tools = set(re.findall(r"^\| `(\w+)` \|", readme, re.M))
    refs = set(re.findall(r"`((?:azubiklar|installflow|normlotse)_\w+)`", skill))
    require(tools and tools == refs and all(t.startswith(name + "_") for t in tools),
            f"{name}: check tool table and skill references {sorted(tools ^ refs)}")
    if live:
        actual = live_tools(host)
        require(tools == actual, f"{name}: documented only {sorted(tools - actual)}, live only {sorted(actual - tools)}")
    print(f"{name} {manifest['version']}: {len(tools)} tools checked" + (" against live server" if live else ""))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--live", action="store_true", help="also request tools/list from each public endpoint")
    args = parser.parse_args()
    entries = json.loads((ROOT / ".claude-plugin/marketplace.json").read_text())["plugins"]
    folders = {p.parents[1].name for p in ROOT.glob("*/.claude-plugin/plugin.json")}
    require(sorted(entry["name"] for entry in entries) == sorted(HOSTS) == sorted(folders),
            "Check for missing, duplicate or unlisted plugins")
    readme = (ROOT / "README.md").read_text()
    for entry in entries:
        check(entry, readme, args.live)


if __name__ == "__main__":
    try:
        main()
    except (ValueError, KeyError, OSError, subprocess.CalledProcessError) as error:
        raise SystemExit(f"Catalog check failed: {error}") from error
