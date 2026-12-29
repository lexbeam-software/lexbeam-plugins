# Normlotse für Claude

Normlotse hilft Datenschutz-, Informationssicherheits- und KI-Beauftragten, Veröffentlichungen nach Thema
zu sichten. Es erfasst Meldungen der Datenschutzaufsicht, der Datenschutzkonferenz, des EDSA, des BSI,
der EU-Kommission und der Bundesgerichte BGH, BAG und BVerfG.

**Zum Ausprobieren** „Welche Meldungen zur Videoüberwachung gibt es im letzten verfügbaren Monat?
Zeige Datenstand und Quellen.“

Die Treffer erscheinen **mit einer Woche Verzögerung**. Das Zeitfenster endet vor dieser Woche.
Wenn der Server den Datenstand als „Veraltet“ kennzeichnet, fehlen zusätzlich neuere Veröffentlichungen.
Jeder Treffer nennt Quelle, Datum, Belegsatz und die Wahrscheinlichkeit der Zuordnung zum Thema.

## In Claude Code installieren

```text
/plugin install normlotse --marketplace lexbeam-software/lexbeam-plugins
```

## Werkzeuge

| Werkzeug | Beispielargumente | Wofür |
|---|---|---|
| `normlotse_features` | `{}` | Themen, Abgrenzungen und gemessene Übereinstimmung nachlesen |
| `normlotse_latest` | `{"days": 30, "limit": 10}` | Veröffentlichungen nach Zeitraum und Thema filtern und die Zahl der Treffer begrenzen |

Beide Werkzeuge sind kostenlos. [Dokumentation](https://mcp.normlotse.de/)

> Keine Rechtsberatung. Normlotse liefert Quellen, Regeln und Wahrscheinlichkeiten.
> Die Bewertung trifft die beauftragte Fachperson.

## Daten und Datenschutz

Übermitteln Sie keine Namen oder vertraulichen Angaben zu Mandanten.

Das Plugin enthält eine Textanleitung für Claude und führt auf Ihrem Rechner keine Skripte oder Hooks aus.
Claude sendet die Argumente eines Aufrufs, etwa eine Themenkennung und den Zeitraum,
an https://mcp.normlotse.de/mcp. Dafür brauchen Sie weder Anmeldung noch Schlüssel.

Der Server läuft bei Scaleway in Paris. Er erhält auch Verbindungsdaten wie IP-Adresse, Zeitpunkt, URL und
User-Agent. Er speichert weder Argumente noch Ergebnisse und setzt keine Cookies. Einzelheiten zur
Anfragebegrenzung und zur Protokollierung finden Sie in der [Datenschutzerklärung](https://mcp.normlotse.de/privacy).

## In English

Normlotse helps privacy, information security and AI officers review German and EU regulatory publications
by topic. Both tools are free and answer in German. Results are delayed by one week. Check the data date and
the original publication before assessing a match.

## Lizenz

Die Dateien dieses Plugins stehen unter der [Apache-2.0-Lizenz](LICENSE). Lexbeam Software betreibt den
gehosteten Dienst. [Impressum](https://www.lexbeam.com/de/impressum)
