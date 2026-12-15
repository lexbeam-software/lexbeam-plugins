# tools

This branch holds the OpenAI / agent-plugins.org variant of the three plugins, kept apart from `main`.

- `openai/<plugin>/plugin.json`: the root manifest with the agent-plugins.org `$schema` and the `com.openai` interface block.
- `openai/<plugin>/mcp.json`: the MCP server entry in the agent-plugins.org format.
- `openai/<plugin>/assets/icon.png` and `openai/<plugin>/assets/logo.png`: the images those manifests name.

Plugins: `azubiklar`, `installflow`, `normlotse`. Every file is byte-identical to `main` at `bc08c7f`, where it sat at
`<plugin>/<file>`.

Why: the Anthropic directory refuses every update of a plugin that ships an image or font (`AUTO_REFUSED`, seen
15.12.2026), and it ignores the root `plugin.json` (`AGENT_PLUGINS_MANIFEST_DETECTED`). So the plugin folders on `main`
carry no images, no root `plugin.json` and no root `mcp.json`. The OpenAI route is parked; these files stay here so
nothing is lost when it resumes. To build that variant, copy `openai/<plugin>/` over a checkout of `<plugin>/` from
`main`.
