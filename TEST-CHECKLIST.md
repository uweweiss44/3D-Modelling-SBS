# Zentrale Prüfliste – 3D-Modelling SBS
Stand: 10.12.2026 | Development: 0.56.7.20.24 | Stable: 0.56.7.19

Status: BESTANDEN = vom Nutzer bestätigt; FEHLER = beobachteter Fehler; NACHPRÜFUNG = nach Korrektur erneut testen; OFFEN = noch nicht bestätigt; TEILWEISE = Umsetzung unvollständig; NICHT UMGESETZT = Entwicklungsaufgabe, kein bestandener Test.

## Offene Bedienprüfungen (aktuelle Development-Version)
| ID | Prüfung | Status | Herkunft |
|---|---|---|---|
| P01 | Geometrische Bedingungen anzeigen, erstellen, ändern, deaktivieren | OFFEN | .20 |
| P02 | Konflikte bei Maßänderung erkennen, betroffene Bedingungen markieren, gültige Korrektur übernehmen | OFFEN | .20 |
| P03 | Identische Bedingungen erkennen und gezielt deaktivieren | OFFEN | .20 |
| P04 | Blatt mit mittlerer Maustaste verschieben, auch bei 100 % | FEHLER (.20.8) | .20.3 Fehler, .20.4 Korrektur |
| P05 | Blatt mit zwei Fingern verschieben, auch bei 100 % | NACHPRÜFUNG | .20.3 Fehler, .20.4 Korrektur |
| P06 | Handsymbol: linke Maustaste und ein Finger; Modus ausschalten | OFFEN | .20.4 |
| P07 | Verschieben ohne unbeabsichtigte Maßänderungen | OFFEN | .20.4 |
| P08 | Mausrad, Pinch, Slider, Einpassen, unabhängiger 3D-Zoom nach Änderung | NACHPRÜFUNG (iPad-Pinch korrigiert), PC-Mausrad erneut testen | .20.3 bestanden, .20.4 geändert |
| P09 | Maße nach Zoom und Verschiebung bearbeiten; Werte unverändert durch Navigation | NACHPRÜFUNG | .20.4 |
| P10 | Schnittsteuerung und Winkelsteuerung gleichzeitig offen | NACHPRÜFUNG | .20.3 |
| P11 | Geometrische Bedingungen und Bedingungsanalyse gleichzeitig offen | OFFEN | .20.4 |
| P12 | Geometrische Bedingungen und Bearbeitungsfenster gleichzeitig offen | OFFEN | .20.4 |
| P13 | Fenster unabhängig verschieben, minimieren, schließen; Vordergrund bei Auswahl | NACHPRÜFUNG | .20.4 |
| P14 | Andocken, Fensterpositionen speichern, alle Fenster schließen | NACHPRÜFUNG | .20.3 bestanden, .20.4 geändert |
| P15 | Winkeländerungen rückgängig machen und wiederholen (Regler, Eingabe, Schnellwahl, Reset) | OFFEN | .20.4 |
| P16 | Maßbezugspunkte per Touch hervorheben | OFFEN | .7.9 |
| P17 | Aktualisierung bei tatsächlich neuer Version; Abbruch und Offline-Verhalten | OFFEN | .20.5 |
| P18 | Gesamtregression PC/iPad: Zeichnung, 3D, Schnitte, Maße, Toleranzen, JSON, Undo/Redo, Offline | OFFEN | vor Stable |
| P19 | Automatische GitHub-Prüfung und Release-Simulation für aktuellen Stand | OFFEN | .20.6 |
| P20 | Kompakte Überschrift, Infotext aus-/einblenden | BESTANDEN | .20.6 |
| P21 | Breite nutzen, rechte Bedienelemente, automatischer Umbruch | BESTANDEN | .20.6 |
| P22 | Automatisch/Kompakt/Komfort, Abstände und Touchflächen | BESTANDEN | .20.6 |
| P23 | Werkzeugleisten beim Scrollen sichtbar, Zoom oberhalb | BESTANDEN | .20.6 |
| P24 | Zeichenfläche maximieren und Bedienleisten wiederherstellen | BESTANDEN | .20.6 |
| P25 | Darstellungseinstellungen nach Neustart erhalten | BESTANDEN | .20.6 |
| P26 | Zeichnungsblatt und 3D nach Layoutänderung korrekt, Druck ohne Werkzeugleiste | OFFEN | .20.6 |
| P27 | Systemtests oberhalb des Blatts, Ausführung und Ergebnisanzahl | OFFEN | .20.7 |
| P28 | Systemtestfenster verschieben, minimieren, schließen, Position speichern | OFFEN | .20.7 |
| P29 | Zeichnungsblatt bei offenem Systemtestfenster bedienbar | OFFEN | .20.7 |
| P30 | Mittlere Maustaste: Drag bei 100 % und Zoom, Loslassen, kein Browser-Autoscroll, keine Maßänderung | FEHLER (Verschieben ohne Funktion; übrige Teilprüfungen offen) | .20.8 |
| P31 | Aktive Ansichten, Modi, Fenster und Checkboxen farblich erkennbar | OFFEN | .20.9 |
| P32 | Mausdiagnose: Start, Bewegung, Ende, Position und Fehler sichtbar | OFFEN | .20.9 |
| P33 | Mittlere Maustaste: Pointer- und Mausereignisse, Verschieben und Loslassen | NACHPRÜFUNG | .20.9 |
| P34 | Höhe, Breite, ganzes Blatt einpassen; Seitenverhältnis erhalten | OFFEN | .20.10 |
| P35 | Automatische Anpassung bei Resize, iPad-Drehung und Toolbar-Änderung | OFFEN | .20.10 |
| P36 | Aktiver Fit-Modus, Speicherung, manueller Zoom/Pan und unabhängiges 3D | OFFEN | .20.10 |
| P37 | Zeichnungsblatt und Unterfenster unabhängig offen, schließen und verschieben | OFFEN | .20.11 |
| P38 | Andere Funktionsfenster und Maßkontextmenü bleiben offen; keine Doppelung | OFFEN | .20.11 |
| P39 | Vordergrund, aktive Markierung, alle schließen, Regression gemeinsamer Steuerelemente | OFFEN | .20.11 |

## Bereits bestätigt
- .20.9: PC-Mausrad-Zoom bestätigt; unabhängiger Maustest erkennt mittlere Taste nicht. Vergleich mit anderer Maus offen, App-Ursache nicht abschließend ausgeschlossen.
- .20.6: Nutzerprüfung 19/19 bestätigt; zusätzlicher Fehler: Zweifinger-Zoom im Zeichnungsblatt auf iPad funktioniert nicht, PC-Mausrad funktioniert. P26 Darstellung bestätigt, Druckprüfung noch offen.
- .20.5: GitHub Actions Application checks erfolgreich.
- .20.5: 8/8: Version, keine JS-Fehlermeldung, Aktualisierungsbutton, Versionsprüfung, Meldung aktuelle Version, Cmd+R iPad, Strg+R Windows (nachträglich bestätigt), bisherige Funktionen.
- .20.3: 18/21; Fehler: Mausverschiebung, Zweifingerverschiebung, gleichzeitige Haupt-/Untermenüs. Betroffene Tests oben erneut offen.
- .20.1 und .20.2: Bedienprüfungen bestätigt (19 bzw. 6 Punkte).
- .19: Stable, iPad 13/13 bestätigt. Frühere bestätigte Funktionen bleiben Bestandsschutz; keine pauschale Übertragung auf geänderten Code.

## Offene Umsetzung / technische Risiken
- .20.8: Nutzer meldet weiterhin keine Funktion beim Verschieben mit gedrücktem Mausrad. Alle übrigen Prüfpunkte nicht geprüft. Ursache offen.
- U09 NACHPRÜFUNG: Einheitliche visuelle Kennzeichnung aktiver Funktionen und geöffneter Fenster für nächste Version.
- U08 FEHLER: .20.8 separate Mausereignisse und Unterdrückung von Browser-Autoscroll; praktische Bestätigung offen.
- U07 NACHPRÜFUNG: Gestensteuerung .20.7 überarbeitet; Zweifinger-Zoom und Verschiebung auf iPad praktisch prüfen. (getrennt von Bedienprüfung)
- U01 TEILWEISE: alle geeigneten Haupt-/Untermenüs unabhängig; bisher nur ausgewählte Fenster.
- U02 TEILWEISE: dauerhafte Speicherung sämtlicher Fensteröffnungszustände.
- U03 TEILWEISE: schnittbezogene Winkelhistorie; Wechsel zwischen Schnitten darf Historien nicht vermischen.
- U04 OFFEN: Release-Skript und Speicher-Namensräume prüfen; Development-Schlüssel dürfen bei Stable-Freigabe nicht ungewollt übernommen werden.
- U05 OFFEN: vollständiger geometrischer Solver und Vorschläge für fehlende Bedingungen; bisher keine vollständige Lösung.
- U06 OFFEN: Normprüfung und weitere geplante Funktionen (Maß-/Geometriebezüge, GD&T, ISO-Passungen, Kollisionsvermeidung, Prüflisten, Berechnungen, Geometrieelemente, Lernmodus, Druck/PDF). Nicht als implementiert behandeln.

## Verbindlicher Ablauf
1. Bei jeder Änderung diese Datei mit neuen IDs, Version und betroffenen Regressionstests aktualisieren; bestandene Tests nicht löschen.
2. Testergebnis mit Datum, Version, Plattform und Beobachtung dokumentieren; nicht getestet ist kein Fehler und kein Erfolg.
3. Technische Prüfungen von manuellen Bedienprüfungen unterscheiden. Syntaxprüfung ersetzt keinen Browsertest.
4. Vor Stable: alle release-relevanten offenen Tests abschließen, Fehler beheben, technische Prüfung und Speicherisolation bestätigen, explizite Nutzerfreigabe einholen.
5. Stable und Archiv nicht ohne Freigabe ändern. Bei Chatwechsel diese Datei als zentrale Arbeitsgrundlage lesen.

- .20.11: Allgemeine Fenstererhaltung erweitert. Dynamische Fensteröffnungszustände nach Neustart, konsistente Aktualisierung gleichzeitig offener Editoren und vollständige Hervorhebung weiterhin offen; keine Stable-Freigabe.
| P40 | Bemaßungsprüfung: Infotext, gleich breite Ein/Aus-Tasten, aktive Markierung, direkte Aktualisierung ohne Fensterwechsel | OFFEN | .20.12 |

Bedienstandard: explizite Ein/Aus-Auswahl für vergleichbare Funktionen; weitere Umstellung separat prüfen.

## Zeichnungsimport und 3D-Rekonstruktion (Roadmap 0.59)
- Vorstufe .20.13: Live-Kamera, native Fotoauswahl, Bildimport, Vorschau, Rotation, Kontrast, PNG-Export; lokale Verarbeitung, keine Geometrieänderung.
- 0.59.1 DXF/SVG; 0.59.2 Vektor-PDF; 0.59.3 Ansichten/Kanten; 0.59.4 einfache 3D-Rekonstruktion; 0.59.5 Maße/Bezüge; 0.59.6 komplexere Geometrien; 0.59.7 Perspektivkorrektur, Zuschnitt, Mehrblatt, Rasterbilder und Kamera-Analyse; 0.59.8 KI/OCR und Handschrift; 0.59.9 Unsicherheiten, Kalibrierung, manuelle Korrektur und Modellübernahme. Keine erfundene Geometrie.

| ID | Prüfung | Status | Version |
|---|---|---|---|
| P41 | Kamera starten, Aufnahme, stoppen, verweigerte Berechtigung, Kamera aus bei Fenster schließen/minimieren und Seitenwechsel | OFFEN | .20.13 |
| P42 | Foto-/Bildimport, Vorschau, Drehung, Kontrast, PNG-Export, Entfernen, ungültige Datei | OFFEN | .20.13 |
| P43 | PC/iPad, unabhängiges Fenster, bestehendes Modell unverändert, Regression | OFFEN | .20.13 |

- .20.13 iPad: Kamera zweimal erfolgreich, Minimieren stoppt Kamera; erneuter Start hängt bei Berechtigungsanfrage (P41 teilweise bestätigt, Neustart FEHLER).
- P44 (.20.14 BESTANDEN – iPad-Wiederholungsprüfung 13/13; Timeout-Auslösung nicht separat geprüft): wiederholter Kamerastart nach Minimieren/Schließen/Aufnahme, 15-s-Timeout, Abbruch, native Fotoalternative; tatsächliche iPad-Ursache nicht bestätigt.

- .20.14 iPad: 13/13 gezielte Bedienprüfungen bestätigt, einschließlich fünf wiederholter Starts/Stopps, Aufnahme, Minimieren, Schließen und nativer Fotoalternative. Keine Anmerkungen. PC, expliziter Timeout-Test und übrige Bildverarbeitung bleiben offen.

- P45 (.20.15 OFFEN): Erstöffnung mittig im Bildschirm, unabhängig von Blattzoom/Pan; Kontextmenü außerhalb transformierter Zeichenfläche, gespeicherte Positionen, Doppelklick, Reset, Resize, versetzte dynamische Dialoge. PC/iPad und Regression offen.

- .20.15 P45: 11/16 bestätigt, 5 offen: Doppelklick-Zentrierung, versetzte Dialoge, Positionsreset, Bildschirmdrehung, Systemtests. Bestätigt: Version, keine JS-Fehler, Haupt-/Unter-/Maßkontextmenü mittig, unabhängig von Blattzoom und Pan, Positionserhalt und Speicherung, unabhängige Menüs, bisherige Funktionen. Separater Fehler: Maßkontextmenü-Aktion Schließen wirkungslos. P46 offen: redundante Schließen-Aktionen bei vorhandenem X entfernen; X und ESC prüfen, Abbrechen/Übernehmen sowie Alle Fenster schließen erhalten.

- P45 Nachtest .20.15: Doppelklick-Zentrierung iPad BESTANDEN, PC linke Maustaste FEHLER (keine Reaktion). P47: plattformübergreifende Doppelklick-Zentrierung korrigieren und erneut prüfen; Ursache noch nicht bestätigt.

- .20.16 P46/P47: redundante Schließen-Aktionen entfernt; Pointer-Doppelklick-Fallback für Titelleisten, ESC für vorderstes sichtbares Fenster, Kontextmenü im Vordergrund. Bedienprüfung PC/iPad, Drag, X, ESC, Minimieren, Reset, Resize, versetzte Dialoge und Regression offen. Bestehende Minimierfunktionen unverändert; primärer Dialog hat weiterhin kein Minus.

- .20.16 Rückmeldung: P48 ESC auf iPad schließt laut Nutzer die gesamte App; OS-Verhalten versus App-Handler untersuchen. P49 Minus in keinem Menü sichtbar laut Nutzer; Wiederherstellung ebenfalls offen. P50 eigenes eingefügtes Maß nicht änderbar; steuernd/abgeleitet und Bearbeitungsweg prüfen. P47 PC-Doppelklick noch nicht bestätigt; Soll: Titelleiste zentriert Fenster ohne Blattänderung.

- P47 Nachtest .20.16: Doppelklick linke Maustaste PC BESTANDEN laut Nutzer. iPad .20.15 bereits bestätigt; erneuter iPad-Test .20.16 offen. P48–P50 bleiben offen.

- .20.17 P48–P50: sichtbare Minus/Plus/X-Titelsteuerung auch Hauptdialog und Maßkontextmenü, ESC-Ziel korrigiert, abgeleitete eigene Maße öffnen Bezugspunkteditor, treibender Status bei Bezugspunktänderung erhalten. iPadOS-ESC nicht kontrollierbar falls OS Ereignis abfängt. PC/iPad, Maßänderung und Regression offen.

- P51 .20.18 OFFEN: Maßkontextmenü zweizeilig Aktuell/Ursprung; Sperren/Entsperren und Menüaktionen aktualisieren Beschriftung, Verfügbarkeit und Werte anhand aktueller Maßdaten; Position und Scrollzustand erhalten, gelöschtes Maß schließt Menü. PC/iPad und Regression offen. P48–P50 nicht pauschal abgeschlossen.

- P52 .20.18: Screenshot PC zeigt JavaScript-Fehler 'ResizeObserver loop completed with undelivered notifications.' sowie horizontale Scrollleiste im Maßkontextmenü. Ursache untersuchen, Größenanpassung stabilisieren und horizontales Überlaufen vermeiden. Zweizeiliger Kopf sichtbar.

- .20.18 Bedienprüfung: 19/20 bestanden, 0 ungeprüft, 1 Fehler (ResizeObserver-Warnung P52). P51 bestätigt: zweizeiliger Kopf, Sperren/Entsperren, sofortige Optionen/Beschriftung, Menü offen, Position/Größe erhalten, Ursprung/Werte, eigene Maße, Allgemeintoleranz, Löschen, Minimieren, Doppelklick, bisherige Funktionen und Systemtests. Horizontale Scrollleiste separat P52 offen. Keine weiteren Anmerkungen.

- P52 .20.19 OFFEN: ResizeObserver schreibt nicht mehr synchron im Callback; framegebündelte Aktualisierung nur bei geänderter Toolbargröße. Maßkontextmenü mit Border-Box, ohne horizontale Buttonränder, Textumbruch und nur vertikalem Scrollen. PC/iPad: Warnungsfreiheit, schmale Fenster, Zoom/Fit, Drehung, Menüaktionen und Systemtests prüfen. P48 und übrige frühere offene Punkte bleiben offen.

- .20.19 P52: Bedienprüfung 20/20 bestanden, keine Fehler oder Anmerkungen. ResizeObserver-Warnung nicht mehr aufgetreten, horizontales Menüscrollen beseitigt, Texte lesbar, vertikales Scrollen, Menüfunktionen, Zoom/Pan/Fit, Browsergröße, iPad-Drehung, Maximierung, Regression und Systemtests bestätigt. GitHub-Prüfung: [{"name":"Application checks","status":"completed","conclusion":"success"}]. Frühere offene Punkte bleiben offen; keine Stable-Freigabe.

## Konsolidierte Nachprüfung vor Stable (.20.19)
- Phase 1: P05–P09, P10–P14, P16, P27–P29, P31, P36–P39, P45–P49: verbleibende Teilprüfungen für Gesten, Fenster und aktive Zustände. P04/P30/P32/P33 separat mit anderer Maus; P48 iPad ESC weiterhin Fehler/offen.
- Phase 2: P01–P03, P15, P40, P50 und U03: Bedingungen, Winkelhistorie, Maßabhängigkeiten, Audit und Sperrschutz.
- Phase 3: P41–P44 verbleibende PC-, Berechtigungs-, Timeout- und Bildverarbeitungstests.
- Phase 4: P17, U02/U04, Speicherisolation, Offline, Update und Release-Simulation.
- Phase 5: P18/P26 Gesamtregression und Druck, explizite Freigabe. P19 aktuelle GitHub-Prüfung .20.19 bestanden; P51/P52 gezielte Bedienprüfungen bestanden. U05/U06 getrennte Entwicklungsaufgaben. Historische Ergebnisse bleiben erhalten.

- P53 .20.19 Phase 1: Nutzer meldet, dass aktiv angewählte Winkelsteuerung nicht vor das Maßkontextmenü gelangt (Screenshot PC). Einheitliche dynamische Stapelreihenfolge für alle Fenster, Aktivierung über Werkzeugleiste und Fensterklick, aktive Hervorhebung prüfen. P39/P53 FEHLER; Korrektur offen.

- Phase 1 .20.19: 24/27 bestanden, 0 ungeprüft, 3 Fehler: P53 Vordergrund, P31 aktive blaue Hervorhebung, P48 iPad ESC. Bestätigt: PC Radzoom/Hand, iPad Pinch/Zweifingerpan/Hand, keine Maßänderung beim Pan, Maßbearbeitung nach Navigation, unabhängiger 3D-Zoom, Touch-Bezugspunkte, gleichzeitige Schnitt-/Winkelsteuerung und Bedingungen/Analyse/Editor, unabhängiges Verschieben, versetztes Öffnen, Positionsspeicherung/Reset, alle schließen, Systemtestfenster verschieben/minimieren/wiederherstellen/schließen und Blatt bedienbar, PC ESC, Fit-Markierung und Speicherung. Mittlere Maustaste separat offen. Korrektur .20.20 vorgesehen; keine Stable-Freigabe.

- .20.20 P53/P31/P48: gemeinsame Stapelreihenfolge, Kontextmenü ohne festen Vorrang, erneute Toolbar-Auswahl bringt geöffnetes Fenster nach vorne statt es zu schließen, blaue Titelleisten und aktiver Rahmen, ESC zusätzlich im Window-Capture. iPadOS-Systemabfang nicht kontrollierbar; praktische Prüfung offen.

- .20.20 Phase 1 Nachprüfung: 16/17 bestanden, 1 offen (iPad ESC P48, früherer Fehler nicht als behoben bestätigt), 0 neue Fehler. P53 Vordergrund und P31 blaue Hervorhebung bestanden, PC ESC, Fensterpositionen, Schließen, Minimieren/Wiederherstellen, Regression und Systemtests bestätigt. Mittlere Maustaste weiterhin separat offen. GitHub-Prüfung: [{"name":"Application checks","status":"completed","conclusion":"success"}]. Phase 2 kann unabhängig begonnen werden; keine Stable-Freigabe.

## Geplante Änderungen 0.56.7.20.21 – Sammlung während Phase 2 (noch nicht umgesetzt)
1. Alle Maße einschließlich eigener Maße und Hilfsmaße ausblenden.
2. Gemeinsame Verwaltung ausgeblendeter und gelöschter Maße mit Maßwert, Maßart, Ansicht und Ausrichtung.
3. Eigene Maße wiederholt erstellen ohne Fensterneustart; Übernehmen bleibt offen, Fertig schließt.
4. Bearbeitung vorhandener Maße nach erfolgreicher Übernahme schließen; bei Fehler offen lassen.
5. Kontextmenükopf mit aktuellem Wert, Ursprung, Maßart, Maßfunktion, Sperrstatus.
6. Optionale T/A-Kennzeichnung im Bearbeitungsmodus, nicht im Ausdruck.
7. Bearbeitungsfenster eindeutig einem Maß zuordnen, kein ungefragter Wechsel.
8. Punktgleichheit (Koinzidenz) einheitlich benennen.
9. Übernehmen/Fertig/Schließen vereinheitlichen.
10. Vorschau ausgeblendeter und gelöschter Maße blau gestrichelt mit Maßhilfslinien und Bezugspunkten.
11. Gelöschte eigene Maße wiederherstellen, ohne alte Abhängigkeiten unbemerkt zu reaktivieren.
Phase 2 läuft; P48 iPad ESC und mittlere Maustaste weiterhin separat offen. Keine Codeänderung oder Stable-Freigabe.

- Änderungspunkt 12 (.20.21), hohe Priorität: Nutzer meldet sporadische falsche Kanten bzw. möglicherweise falsche Schnittflächen im 3D-Modell, Screenshot geneigter Vollschnitt A–A, α=30°, β=0°. Interne Zellgrenzen als mögliche Ursache (nicht verifiziert). Schnittflächenvereinigung, echte Außen-/Knickkanten, Schraffur, numerische Flächenberechnung und 2D/3D-Konsistenz für alle fünf Schnittarten und verschiedene Winkel/Positionen prüfen. Keine Codeänderung während Phase 2.

## Phase 2 – Gesamtbedienprüfung 0.56.7.20.20
79 Punkte: 60 bestätigt, 11 nicht geprüft, 8 Fehler. Fehler: 55 Aus-/Einblenden, 63 Maßänderung Undo, 64 Redo, 65 Bedingungsänderung Undo, 66 Redo, 67 eigene Maße Undo/Redo, 74 Schnittansichten, 75 3D-Modell. Nicht geprüft: 7 Punktgleichheit, 9 Winkelbedingung, 39 Hilfsmaß aus Abhängigkeiten, 41 Hilfsmaß nicht direkt editierbar, 42 Rückwandlung Standard, 43 theoretisch genau Darstellung, 44 ohne allgemeine Toleranz, 62 fehlende Maße (bekannte Implementierungslücke), 68 Winkel Undo, 69 Winkel Redo, 70 schnittbezogene Winkelhistorie. Alle übrigen Punkte bestätigt, einschließlich Systemtests. Keine Stable-Freigabe.
Weitere geplante Änderungen .20.21:
13. Maßänderung Undo/Redo korrigieren.
14. Bedingungen Undo/Redo korrigieren.
15. Eigene Maße Undo/Redo korrigieren.
16. Zusammenspiel der Änderungshistorien prüfen und vereinheitlichen; Winkelhistorie separat prüfen.
17. Automatische Regressionstests für gemeldete Fehlerfälle ergänzen. Schnittgeometrie (Punkt 12) höchste Priorität. Ursachen noch nicht verifiziert. Code unverändert.

- .20.21 Arbeitspaket 1, Punkt 12: toleranzbasierte Vertex-Zuordnung, Unterteilung überlappender Kanten und Unterdrückung koplanarer interner Kanten, mittlere Flächentiefe, Ausschluss vollständig abgeschnittener Zellen vor Flächenerzeugung. Gezielter synthetischer Nahttest und JS-Syntax bestanden. Browserprüfung, numerische Schnittflächenregression und alle Schnittarten noch offen; keine Stable-Freigabe. Punkte 13–17 und Bedienkomfort bleiben offen.

- .20.21 Bedienprüfung Punkt 20: Fehler gemeldet – verdeckte Kanten fehlen bzw. werden im Zeichnungsblatt und 3D-Modell nicht korrekt dargestellt (Screenshots α=30°, β=30°, Gesamtmaße verändert). Quellcode unterdrückt verdeckte Kanten ausdrücklich in Schnittansichten und 3D. Korrektur und erneute Sichtbarkeitsprüfung offen; übrige Prüfpunkte noch nicht formal übermittelt.

## Ergänzungen nach Bedienprüfung .20.21 – noch nicht umgesetzt
18. Verdeckte Kanten im Zeichnungsblatt und 3D-Modell korrekt berechnen und darstellen: sichtbare Volllinien, verdeckte schmale Strichlinien, sichtbare Kanten haben Vorrang, keine internen Zellgrenzen; Neuberechnung bei Drehung, Schnitt und Maßänderung.
19. Menü Darstellung um Volumenmodell, Drahtmodell und Flächenmodell erweitern; Transparenz für Flächenmodell, sichtbare und verdeckte Kanten getrennt schaltbar, alle Schnittarten unterstützen, Darstellungsart speichern. Einheitliches internes Volumenmodell als geometrische Grundlage; keine unabhängigen Geometrien. Gezielte Bedien- und Regressionstests vor Stable-Freigabe. Umsetzung vor dem Arbeitspaket Änderungshistorie vorgesehen. Programmcode unverändert.

- .20.22: Punkte 18/19 implementiert: analytische projizierte Kantenintervalle anhand Flächengrenzen und Tiefenwechseln, zusammenhängende Strichlinien, sichtbare/verdeckte Kanten getrennt, drei 3D-Darstellungsarten, Transparenz 0–90%, lokale Speicherung. Synthetischer Teilverdeckungstest und JS-Syntax bestanden. Browser-/iPad-Prüfung offen; transparente Darstellung nutzt bisherige Vorderflächen und Tiefensortierung, keine vollständige transparente Mehrschichtdarstellung. Numerische Schnittflächenprüfung weiterhin offen. Änderungshistorie auf .20.23, Bedienkomfort auf .20.24 verschoben; keine Stable-Freigabe.

20. .20.22: Parametrisches Raster erlaubt keine zusammenfallenden X-Ebenen. Nutzer meldet Maß 15→20 mm (P1 X25→20, P2 X40), Fehlermeldung Ebenenkollision X20/X20. Geometrisch zulässige gemeinsame Koordinaten unterschiedlicher Kanten ermöglichen, ohne echte Nullstärken oder ungültige Topologie zuzulassen; unabhängige Geometriebezüge, Abhängigkeiten, Schnittberechnung und Undo/Redo prüfen. Modellarchitektur prüfen, Mindestabstand nicht pauschal entfernen. Noch nicht umgesetzt.

- Ergänzung Punkt 20: .20.22 Nutzer meldet Werte über 15 mm abgewiesen; 12 mm erfolgreich, 20 mm und 23,1 mm nachweislich abgewiesen (X20/X16,9 bei 23,1). Feste Rasterreihenfolge und irreführende Mindestabstandsmeldung prüfen; tatsächliche Grenze zwischen 15 und 20 noch nicht verifiziert. Regressionstests für 12, 15, 16, 19,9, 20, 20,1 und 23,1 mm bei zulässiger Geometrie und unveränderten übrigen Bedingungen ergänzen. Keine Codeänderung.

- .20.22 Bedienprüfung: alle 27/27 Punkte bestätigt, keine offenen oder fehlerhaften Punkte innerhalb dieser Prüfliste. Punkt 20 parametrische Geometrie separat offen; numerische Schnittflächenprüfung und vollständige transparente Mehrschichtdarstellung weiterhin offen. Nutzer fragt nach Auswahl der Ansicht rechts unten auf dem Zeichnungsblatt; separate Auswahl derzeit nicht vorhanden, als möglicher Bedienkomfortpunkt zur Abstimmung. Keine Codeänderung oder Stable-Freigabe.

21. .20.23 implementiert: unabhängige Auswahl rechts unten (Schnittprojektion, 3D ohne/mit Schnitt, Hilfsansicht, leer), separate 3D-Darstellungsart, feste isometrische Orientierung, automatische Größenbegrenzung für neue Ansichten, lokale Speicherung; Transparenz und Kantenoptionen gemeinsam mit Hauptansicht, bisheriger Schnittansicht-Schalter bleibt übergeordnet. JS-Syntax bestanden; praktische Prüfung offen. Änderungshistorie auf .20.24 und Bedienkomfort auf .20.25 verschoben. Punkt 20 weiterhin offen. Stable unverändert.

- .20.23 Bedienprüfung: 19/19 bestätigt, 0 offen, 0 Fehler, einschließlich Systemtests und Speicherung der Ansichtsauswahl.
22. Vorgeschlagene einheitliche Menüumschaltung: erster Klick öffnet, erneuter Klick schließt, blaue Kennzeichnung synchronisieren, Position/Einstellungen erhalten, andere Fenster unberührt, Klick auf Fenster bringt es nach vorne. Noch nicht umgesetzt; bei minimierten Fenstern und ungespeicherten Eingaben Verhalten gesondert prüfen. Für Bedienkomfort .20.25 vorgesehen. Keine Stable-Freigabe.

- .20.24 Punkte 13–16 implementiert, Punkt 17 teilweise: gemeinsame Geometrie-/Maßeinstellungs-Historie (200 Zustände, inklusive Sperren, Bedingungen, eigene Maße, Abhängigkeiten), beide bisherigen Undo/Redo-Schaltflächen verwenden dieselben Stapel; Winkelhistorie pro Schnitt-ID separat. Neue Änderung verwirft Redo, Ersetzen beim Import leert Haupthistorie. Drei Kopierisolationstests ergänzt, keine vollständigen automatischen Bedienablauftests. JS-Syntax bestanden. Browserprüfung offen, insbesondere Winkelwechsel, wiederholte Eingaben, Import und veraltete Bearbeitungsfenster. Historie nicht dauerhaft gespeichert. Stable unverändert. Punkte 20 und 22 weiterhin offen.

- .20.24 Bedienprüfung: 35/36 bestätigt, 0 offen, Fehler 33 Schnittansichten nach Rückgängig nicht korrekt; Reproduktion und Korrektur offen. Keine Stable-Freigabe.
23. Bedingungen nach Hinzufügen sofort in Liste aktualisieren.
24. Anzeigemodi alle/ausgewählte/keine Bedingungen.
25. Linksklick auf Geometriekante zeigt zugehörige Bedingungen (Auswahlkonflikte mit Maßbearbeitung vermeiden).
26. Verknüpfte Maße einer Linie oder Geometrie anzeigen.
27. Bei Bearbeitung nur betreffende Bedingung anzeigen, danach vorherigen Modus wiederherstellen; Konflikte weiterhin erkennbar.
28. Vorschläge mit orangefarbiger Geometriehervorhebung.
29. Vorschläge einzeln anwählen, keine automatische Übernahme.
30. Dynamisch kompakte Auswahllisten.
31. Bearbeitetes Maß blau hervorheben.
32. Schnittblickrichtung je Schnitt umkehrbar, Pfeile, Projektion, Materialabtrag und 3D konsistent, JSON und Historie berücksichtigen.
- Punkte 23–32 vorgeschlagen, nicht implementiert. Farbkonzept blau Auswahl, orange Vorschlag, rot Konflikt, grau deaktiviert. Vorschlag: .20.24.1 Fehler 33, .20.25 Maßverwaltung/Menüs/kompakte Listen, .20.26 parametrische Geometrie, .20.27 Bedingungen/Geometrieauswahl, .20.28 Schnittblickrichtung. Reihenfolge noch abzustimmen.

- .20.24.1 Fehler 33: Nutzer bestätigt fehlendes Undo der Schnittposition in Zeichnungsblatt und 3D. Schnittliste und Auswahl in Haupthistorie aufgenommen, Schnittparameter außer Winkel sowie CRUD erfasst, Positionsregler per Pointer-Geste gruppiert, sync nach Wiederherstellung. Zusätzlicher Schnittkopie-Systemtest, JS-Syntax bestanden. Winkelhistorie bleibt separat; Wechselwirkung mit vollständigen Schnittsnapshots noch zu prüfen. Praktische Prüfung offen, Stable unverändert.

- .20.24.1 Nutzer meldet inkrementelles Undo von Schnittreglern in 3D, zeichenweises Undo von Schnittnamen, Winkeländerungen als Paket. Kein formaler vollständiger Prüfbericht.
- .20.24.2 implementiert: Gruppierung je Eingabefeld und Schnitt bis change/blur/erneuter pointerdown, kein Reset bei gewöhnlichem Tastendruck, Winkel in globale Historie integriert, Winkelpresets einzeln, gemeinsamer Winkelreset bewusst atomar, unveränderte Schnittzustände übersprungen. Separate Winkelhistorie durch globale chronologische Historie ersetzt (Verhaltensänderung). JS-Syntax bestanden; Browserprüfung und tatsächliche Gruppierung insbesondere 3D/Touch offen. Stable unverändert.

- .20.24.2 formale Bedienprüfung: 22/22 bestätigt, 0 offen, 0 Fehler. Fehler 33 und gemeldete Gruppierungsfehler aus .20.24.1 in gezielter Bedienprüfung behoben. Punkte 13–16 funktional bestätigt, 17 automatische Regressionstests weiterhin teilweise offen. Separate Winkelhistorie durch bestätigte globale chronologische Historie ersetzt. Plattform der Prüfung nicht ausdrücklich angegeben; iPad-Gestenprüfung nicht separat bestätigt. Nächster Schritt .20.25 gemäß Planung, keine Stable-Freigabe.

- .20.25 unterteilt in .25.1 Maßverwaltung (1,2,10,11), .25.2 Maßbearbeitung (3–9), .25.3 Menüumschaltung (22), .25.4 kompakte Listen und Hervorhebung (30,31).
- .20.25.1 implementiert: eigene Maße ausblenden, gemeinsame Maßverwaltung mit Wert/Typ/Ansicht/Richtung, blau gestrichelte Vorschau, Archiv gelöschter eigener Maße (max. 100), Wiederherstellung als abgeleitet ohne alte Abhängigkeiten, Snapshot/JSON erweitert. JS-Syntax bestanden. Browserprüfung offen. Direktes Löschen bereits ausgeblendeter eigener Maße noch nicht angeboten; Vorschau manuell ausschalten. Stable unverändert.
