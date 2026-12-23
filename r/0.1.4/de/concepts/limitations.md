# Einschränkungen

Reaktives Binden ist bewusst klein gehalten: Es bewegt Werte, aber es ersetzt weder React-State noch ein Validierungssystem. An diesen Grenzen muss das Design vorbeiarbeiten.

## Grenzen des Modells

- **Die Wurzel muss ein Objekt sein.** `reactive([])` wirft einen Fehler; umhülle Arrays in einem Objekt (`reactive({items: []})`).
- **`.` und `*` sind reservierte Pfadzeichen.** Eine Eigenschaft, deren Name `.` enthält, wird in Segmente zerlegt, und eine Eigenschaft namens `*` wird als Wildcard behandelt, sodass beide nicht wörtlich adressiert werden können.
- **Mutiere über den Proxy.** `ERO.revoke()` gibt das zugrunde liegende einfache Objekt zurück; Änderungen an diesem Objekt lösen keine Events aus. Dasselbe gilt für jede abgetrennte Kopie.
- **Lange Pfade sind Strings.** Pfade werden zur Laufzeit nicht gegen den Modelltyp geprüft. Das Lesen eines falsch geschriebenen Pfads liefert `undefined`; das Schreiben eines solchen legt den angegebenen Pfad an, sodass ein Tippfehler unbeabsichtigte Strukturen erzeugen kann, statt fehlzuschlagen.

## Stille Schreibvorgänge

`ERO.setValueSilent()` verwendet standardmäßig `mute-all`: Der Schreibvorgang wird angewendet, aber es werden keine Änderungs-Events ausgelöst. Übergib `'loud'` oder `'mute-leaf'`, wenn einige Listener weiterhin laufen müssen. Eingabekomponenten verwenden die stille Form für entprellte Eingaben, sodass Bindungslogik nicht davon ausgehen darf, dass jeder Tastendruck ein Event erzeugt.

## React-Integration

- **Spiegle das Modell nicht in React-State.** Eine `useState`-Kopie derselben Daten würde das Synchronisationsproblem wiederherstellen, das das Modell vermeiden soll. Verwende React-State für reine UI-Anliegen (`open`, `hovered`, lokale Entwürfe) und das reaktive Modell für Geschäftsdaten.
- **Das Modell ist keine Validierungs-Engine.** Die Bindung liefert Wertweitergabe, keine Regeln. Verwende [`HxWithCheck`](/components/with-check) und die Formular-Kontext-APIs für die Validierung.
- **Mutationen sind keine Render-Anfragen.** Eine Komponente rendert neu, wenn sich ein Pfad ändert, den sie abonniert hat. Das Schreiben in einen Pfad, der nirgends angezeigt wird, ist korrekt und günstig, aber es aktualisiert keine beliebigen React-Komponenten, die das Modell während des Renderns lesen.
