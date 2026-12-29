# azubiklar für Claude

azubiklar erklärt Rechte und Geld in der Ausbildung, in einfachem Deutsch und mit Paragraf: Mindestvergütung,
Vergütung nach Tarif für 50 Berufe, Ausbildungsvertrag, Arbeitszeit unter 18, Urlaub, Berufsschule, Probezeit
und Kündigung, Teilzeit und Dauer, Geld und Hilfe vom Staat, Schulabschluss, Ausbildung finden und Hilfe, wenn im
Betrieb etwas falsch läuft. Die Antworten gelten für Ausbildungen im Betrieb nach dem Berufsbildungsgesetz oder
der Handwerksordnung, in ganz Deutschland. Für Pflegeberufe, rein schulische Ausbildungen, Beamte und duale
Studiengänge gelten teils andere Regeln. azubiklar hat keine Stellenanzeigen; für freie Plätze nennt es die Suche
der Bundesagentur für Arbeit. Die öffentliche Seite ist [azubiklar.de](https://azubiklar.de).

Das Plugin bringt eine Anleitung für Claude (Skill) und die Verbindung zum azubiklar-Server. Es hilft
Auszubildenden und allen, die sie begleiten oder beraten: Eltern, Lehrkräften, der Berufsberatung und Jobcentern.

Auf deinem Rechner führt das Plugin keinen Code aus: Die Anleitung ist Text, die Abfragen beantwortet der azubiklar-Server in Paris.

> Angaben ohne Gewähr. Maßgeblich ist der Gesetzestext. Das ist keine Rechtsberatung.

## In Claude Code installieren

```text
/plugin install azubiklar --marketplace lexbeam-software/lexbeam-plugins
```

## Werkzeuge

| Werkzeug | Beispielargumente | Wofür |
|---|---|---|
| `azubiklar_antworten` | `{"frage": "Wie viel Urlaub habe ich?"}` | kurze Antworten zu einer Frage oder einem Thema, jede Antwort zu einem Recht mit Paragraf |
| `azubiklar_mindestverguetung` | `{"start_jahr": 2026, "ausbildungsjahr": 1}` | die gesetzliche Mindestvergütung (§ 17 BBiG) nach Startjahr 2024 bis 2027 und Ausbildungsjahr 1 bis 4, brutto im Monat, mit Fundstelle im Bundesgesetzblatt |
| `azubiklar_tarifverguetung` | `{"beruf": "Tischler"}` | die durchschnittliche tarifliche Ausbildungsvergütung für 50 Berufe nach Zahlen des BIBB; ein Durchschnitt, kein Anspruch gegen einen bestimmten Betrieb |
| `azubiklar_about` | `{}` | Themen, Geltungsbereich, Gesetze, Stand der Texte und die Suche der Arbeitsagentur nach freien Plätzen |

Alle Werkzeuge sind kostenlos, lesen nur und brauchen keinen Schlüssel. Beschreibung des Servers:
[mcp.azubiklar.de](https://mcp.azubiklar.de/).

## Daten und Datenschutz

- Die Anleitung ist eine Markdown-Datei für Claude. Das Plugin enthält keine Hooks und führt auf deinem Rechner
  keine Skripte aus.
- Die einzige Verbindung führt zum azubiklar-Server unter https://mcp.azubiklar.de/mcp, ohne Anmeldung und ohne
  Schlüssel. Ruft Claude eines seiner Werkzeuge auf, erreichen die Argumente des Aufrufs (zum Beispiel eine
  Frage, ein Thema, ein Beruf oder das Jahr, in dem die Ausbildung beginnt) und die Verbindungsdaten
  (IP-Adresse, Zeitpunkt, aufgerufene Adresse, User-Agent) diesen Server. Vom übrigen Gespräch erhält Lexbeam
  nichts; der Anbieter des KI-Assistenten verarbeitet das Gespräch nach seinen eigenen Bedingungen.
- Der Server läuft bei Scaleway in Paris. Er verwendet die Argumente nur für die Antwort, speichert weder
  Sitzungen noch Argumente noch Ergebnisse, setzt keine Cookies und betreibt keine Analyse und kein Tracking. Im
  Arbeitsspeicher zählt er Anfragen je IP-Adresse für eine Minute; der Zähler wird nirgends gespeichert. Sein
  Protokoll hält nur Starts und die Art eines Fehlers fest und wird nach 7 Tagen gelöscht. Einzelheiten und
  Speicherdauern: [Datenschutzerklärung](https://mcp.azubiklar.de/privacy). Ob Scaleway als Betreiber der
  Plattform eigene Zugriffsprotokolle mit IP-Adressen führt, haben wir bei Scaleway angefragt; die
  Datenschutzerklärung weist diesen Punkt offen aus.
- Sonst verlässt über das Plugin nichts deine Sitzung. Die Werkzeuge brauchen keine Angaben zu deiner Person;
  bitte sende keine. Die Antworten stammen aus Gesetzen und amtlichen Veröffentlichungen und enthalten keine
  Angaben über Privatpersonen.
- Quellen: die Gesetzestexte, gelesen am 14.12.2026, und für die Vergütung nach Beruf die Studie „Tarifliche
  Ausbildungsvergütungen 2025“ des Bundesinstituts für Berufsbildung (BIBB) unter der Lizenz CC BY-SA 4.0. Jedes
  Ergebnis nennt Fundstelle und Stand.

## In English

azubiklar explains the rights and the pay of apprentices (Auszubildende) in company-based training in Germany, in
plain German and with the section of the law for every answer about a right: minimum pay, average collectively
agreed pay for 50 occupations, the training contract, working hours under 18, leave, vocational school, probation
and termination, part-time, state support such as BAB, school leaving certificates and where to get help. The
answers hold for training under the Vocational Training Act (BBiG) or the Crafts Code (HwO); care professions,
school-based training, civil servants and dual study programmes partly follow other rules. azubiklar holds no
vacancies. The plugin adds a German skill and the connection to the hosted azubiklar MCP server at
https://mcp.azubiklar.de/mcp, which needs no login or key and stores no tool arguments. The plugin runs no code on your computer: the skill is text, and the hosted server in Paris answers the queries. All four tools are free.
Answers are in German and are general information, not legal advice.

## Lizenz

Die Dateien dieses Plugins stehen unter der [Apache-2.0-Lizenz](LICENSE). Lexbeam Software betreibt den
gehosteten Dienst. [Impressum](https://www.lexbeam.com/de/impressum)
