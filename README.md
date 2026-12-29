# Lexbeam plugins for Claude

Choose a plugin and try the example in Claude. Each plugin answers in German using one hosted MCP server.
All three work without an account or licence key.

| Plugin | What it does | Try asking |
|---|---|---|
| [Installflow](installflow/) | Find possible electricity grid operators in North Rhine-Westphalia and check their published connection rules. | Welche Netzbetreiber kommen für 50733 infrage? Wie kann ich den richtigen bestätigen? |
| [azubiklar](azubiklar/) | Look up pay and rights in company-based apprenticeships across Germany, with sources. | Meine Ausbildung beginnt 2027. Wie hoch ist die Mindestvergütung im zweiten Jahr? |
| [Normlotse](normlotse/) | Review German and EU regulatory publications by topic. Results are delayed by one week. | Welche Meldungen zur Videoüberwachung gibt es im letzten verfügbaren Monat? Zeige Datenstand und Quellen. |

## Install

In Claude, open **Customize → Plugins → Add marketplace**. Enter
`lexbeam-software/lexbeam-plugins`, then choose the plugin you want to install.

## What the answers cover

- [Installflow](https://mcp.installflow.de/) uses registry data to suggest operators. Confirm the operator on
  your electricity bill before relying on its rules for a particular connection.
- [azubiklar](https://mcp.azubiklar.de/) distinguishes statutory minimum pay from collectively agreed averages.
  For vacancies it points to the Federal Employment Agency.
- [Normlotse](https://mcp.normlotse.de/) shows the data date and the evidence behind each match. A match flags
  an item for review. The professional using the results decides whether it applies.

## Data and privacy

Each plugin contains a text skill and one MCP connection. No plugin runs local scripts or hooks.
Claude sends tool arguments to the selected server in Paris. Leave out personal details, customer names
and secrets. See **Daten und Datenschutz** in each plugin's README for the data sent and privacy policy.

## Check the catalog

Run `python3 .github/check_catalog.py` from the repository root to compare the marketplace, manifests,
server addresses, tool tables and skills. Add `--live` to compare them with the hosted servers using only
`tools/list`. This sends no user questions and calls no product tools.

### Check the server builds

Build the intended server revisions in the `mcp` directories of sibling checkouts `normlotse`, `netzlotse`
and `ausbildungs-atlas`. Use `npm ci` and `npm run build` in each. From this repository run
`node --test scripts/contracts.test.mjs` and `node scripts/check-server-contracts.mjs`.
An optional first argument to the second command names the parent directory of the three checkouts.

The check uses local in-memory MCP discovery with paid access off. Each skill and tool table must list
the available tools. Keep a JSON argument object in the second column of each tool row. The check validates
these examples against the advertised input schemas and compares the nine shared OAuth source files.
The different confirmation pages, routing modules and types stay separate. These checks run only for maintainers.

## License

The plugin files are licensed under [Apache-2.0](LICENSE). Lexbeam Software operates the hosted services.
[Imprint](https://www.lexbeam.com/de/impressum)
