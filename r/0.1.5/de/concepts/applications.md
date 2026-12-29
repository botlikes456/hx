# Empfohlene Anwendungen

## Gut geeignet

HX richtet sich an Anwendungen, bei denen Formulare und Daten das Produkt sind:

- **Interne Unternehmenswerkzeuge und Admin-Konsolen** — CRUD-Oberflächen, Genehmigungsabläufe, Backoffice-Konfiguration.
- **Formularlastige Anwendungen** — lange Formulare, dynamische Feldsätze und mehrstufige Assistenten, bei denen viele Steuerelemente ein Modell lesen und schreiben.
- **Datenintensive Arbeitsbereiche** — Tabellen, Filter, Detailpanels und Editoren auf denselben Objekten; die Bindung vermeidet das Kopieren von Zeilen zwischen Komponenten.
- **Koordination zwischen Komponenten** — ein Picker in einem Panel aktualisiert eine Zusammenfassung in einem anderen, oder eine Tabelle aktualisiert sich aus einem Formularmodell, ohne den Zustand in eine gemeinsame übergeordnete Komponente zu heben.
- **Bündel mit empfindlichen Abhängigkeiten** — Anwendungen, die sich keine CSS-in-JS-Laufzeit oder eine Formularbibliothek zusätzlich zu React leisten können.

## Weniger geeignet

- **Kleine statische Seiten**, bei denen ein paar kontrollierte Eingabefelder einfacher sind als die Einführung einer Datenschicht.
- **Architekturen, die React-State als einzige Quelle der Wahrheit festlegen** (zum Beispiel ein unveränderlicher Redux-Store mit Time-Travel-Anforderungen). HX kann solche Daten weiterhin rendern, aber ein reaktives Modell als zweite Quelle der Wahrheit zu halten verfehlt den Zweck.
