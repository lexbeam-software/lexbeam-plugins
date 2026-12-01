# Lexbeam plugins

Plugins for Claude by [Lexbeam Software](https://lexbeam.com): each one adds a German skill and the connection to a
hosted MCP server that answers from typed, sourced data. Each folder is one plugin.

| Plugin | For | Hosted MCP server |
|---|---|---|
| [Installflow](installflow/) | Electricians and planners in North Rhine-Westphalia: what the distribution grid operators require for a wallbox, PV system, heat pump, battery storage or house connection (all 113 listed, rules for 102) | https://mcp.installflow.de/mcp |
| [azubiklar](azubiklar/) | Apprenticeship seekers around Münster: saved listings dated 2 October 2026. Collection is paused. Check each opening with its employer. | https://mcp.azubiklar.de/mcp |
| [Normlotse](normlotse/) | External data protection, information security and AI officers: new publications of German and EU regulators and courts, matched to client profiles, with a monthly proof of monitoring | https://mcp.normlotse.de/mcp |

## Try one free task

The listed free servers were contacted with an MCP client on December 1, 2026.

| Plugin | Source date and availability | What a first result shows |
|---|---|---|
| Installflow | The September 25 coverage record lists 113 operators and documents for 102. Request `installflow_coverage` for current coverage. | Look up a distribution operator and identify the applicable document, edition and source. Missing documents stay explicit. |
| azubiklar | The Münster snapshot is dated October 2, 2026. New collection is paused. | Ask for a saved listing with a trial day. The tool returns the original listing and its recorded evidence. Check availability with the employer. |
| Normlotse | The monitoring snapshot was checked on December 1, 2026. Coverage and successful reads vary by date. | Look up a source using the free tools and inspect the publisher link. The company offer is under review. |

The servers need no login. Their basic tools are free; the tools marked Pro take a licence key that the user
states in the conversation. Answers are in German.

## Install

Once listed, the plugins appear in Claude's directory under Customize. Until then, add this repository as a
marketplace: in Claude, open Customize, then Plugins, choose Add marketplace and enter
`lexbeam-software/lexbeam-plugins`.

## Data and privacy

Every plugin's README has a section "Daten und Datenschutz" that names what the plugin sends and where. In
short: the plugins ship Markdown skills and one MCP connection each, run no hooks or scripts, and send tool
arguments only to their own server, hosted by Scaleway in Paris. The servers store no tool arguments or results
and set no cookies; each server's privacy policy is linked from its README.

## License

The files in this repository are licensed under Apache-2.0 (see LICENSE). The hosted servers and their data are
services of Lexbeam Software, Speditionstraße 15A, 40221 Düsseldorf, Germany
([imprint](https://www.lexbeam.com/de/impressum)).
