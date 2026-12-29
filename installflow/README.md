# Installflow für Claude

Welche Unterlagen verlangt der Netzbetreiber für eine Wallbox? Installflow durchsucht für Sie die
veröffentlichten Anschlussregeln von Stromnetzbetreibern in Nordrhein-Westfalen. Jede Anforderung
erscheint mit Quelle und Prüfdatum, soweit die Unterlagen sie belegen.

**Zum Ausprobieren** „Welche Netzbetreiber kommen für 50733 infrage? Wie kann ich den richtigen bestätigen?“

Die Anteile aus dem Marktstammdatenregister zeigen, wer in der Gegend Solaranlagen an Hausanschlüssen
angeschlossen hat. Prüfen Sie den zuständigen Betreiber auf Ihrer Stromrechnung oder in den
Anschlussunterlagen. Erst dann lassen sich die Regeln für Ihren Anschluss zuordnen.

## In Claude Code installieren

```text
/plugin install installflow --marketplace lexbeam-software/lexbeam-plugins
```

## Werkzeuge

| Werkzeug | Beispielargumente | Wofür |
|---|---|---|
| `installflow_find_operator` | `{"query": "Dortmund"}` | Betreiber nach Postleitzahl, Gemeinde, Namen oder MaStR-Nummer finden |
| `installflow_operator_rules` | `{"operator": "dortmunder-netz-gmbh"}` | Technische Anschlussbedingungen, Ergänzungen, Anmeldeportal und Formulare mit Quellen nachlesen |
| `installflow_coverage` | `{}` | Datenstand, Abdeckung und Übereinstimmung mit der Modelljury prüfen |

Alle drei Werkzeuge sind kostenlos. [Dokumentation](https://mcp.installflow.de/)

> Keine Rechtsberatung, keine Gewähr. Maßgeblich sind die Dokumente des Netzbetreibers.

## Daten und Datenschutz

Eine Postleitzahl genügt für die regionale Suche. Lassen Sie Straße, Hausnummer und Kundennummer weg.

Das Plugin enthält eine Textanleitung für Claude und führt auf Ihrem Rechner keine Skripte oder Hooks aus.
Claude sendet die Argumente eines Aufrufs, etwa eine Postleitzahl oder den Namen eines Netzbetreibers,
an https://mcp.installflow.de/mcp. Dafür brauchen Sie weder Anmeldung noch Schlüssel.

Der Server läuft bei Scaleway in Paris. Er erhält auch Verbindungsdaten wie IP-Adresse, Zeitpunkt, URL und
User-Agent. Er speichert weder Argumente noch Ergebnisse und setzt keine Cookies. Einzelheiten zur
Anfragebegrenzung und zur Protokollierung finden Sie in der [Datenschutzerklärung](https://mcp.installflow.de/privacy).

## In English

Installflow finds possible electricity grid operators in North Rhine-Westphalia and shows their published
connection rules, forms, sources and dates. A postcode suggests candidates. Confirm the operator on your bill.
All three tools are free and answer in German.

## Lizenz

Die Dateien dieses Plugins stehen unter der [Apache-2.0-Lizenz](LICENSE). Lexbeam Software betreibt den
gehosteten Dienst. [Impressum](https://www.lexbeam.com/de/impressum)
