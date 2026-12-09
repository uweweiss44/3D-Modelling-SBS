# Versionsverwaltung

Stable: Hauptverzeichnis, nur nach bestätigter Bedienprüfung ändern.
Development: development/, neue Funktionen zuerst hier testen.
Archiv: versions/<Version>/, bestehende Archive nicht überschreiben.

Vor Freigabe: node scripts/check.cjs. Nach ausdrücklicher Bedienfreigabe: node scripts/release.cjs VERSION, anschließend node scripts/check.cjs und Commit. GitHub Pages veröffentlicht main automatisch. Bei jeder Development-Version den Cache-Stand in development/sw.js aktualisieren. Die Versionsbereiche teilen den originweiten localStorage; vor Tests JSON-Sicherung anlegen. Automatische Prüfungen ersetzen keine Bedienprüfung.
