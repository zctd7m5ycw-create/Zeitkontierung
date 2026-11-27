# Veröffentlichen und auf iPhone oder Android installieren

Die App wird als statische Webseite über **GitHub Pages** bereitgestellt (kostenlos).
Die Zeiterfassungsdaten liegen trotzdem nur auf dem jeweiligen Gerät – GitHub speichert nur die
App-Dateien.

## 1. Repository anlegen und Code hochladen (einmalig)

1. Auf [github.com](https://github.com) anmelden und **New repository** wählen.
   - Name z. B. `zeitkontierung`
   - Sichtbarkeit: _Public_ (für GitHub Pages im kostenlosen Tarif erforderlich; es sind
     nur App-Dateien enthalten, keine Zeiten) oder _Private_ mit einem bezahlten Tarif.
   - Keine README o. Ä. anlegen lassen.
2. Den entpackten Projektordner hochladen. Am einfachsten im Terminal:

   ```bash
   cd zeitkontierung
   git init -b main
   git add .
   git commit -m "Zeitkontierung 1.0.0"
   git remote add origin https://github.com/<BENUTZERNAME>/zeitkontierung.git
   git push -u origin main
   ```

   Alternativ mit [GitHub Desktop](https://desktop.github.com/). Wichtig: Der versteckte
   Ordner `.github` muss mit hochgeladen werden – er enthält die automatische
   Veröffentlichung.

## 2. GitHub Pages einschalten (einmalig)

1. Im Repository: **Settings → Pages**.
2. Unter **Build and deployment → Source** die Option **GitHub Actions** wählen.
3. Unter **Actions** prüfen, dass der Lauf „Prüfen und veröffentlichen“ grün ist
   (dauert ca. 1–2 Minuten). Falls er vor dem Einschalten von Pages lief:
   **Actions → Prüfen und veröffentlichen → Run workflow**.

Die App ist danach erreichbar unter:
`https://<BENUTZERNAME>.github.io/zeitkontierung/`

Jede Änderung, die auf `main` hochgeladen wird, wird automatisch geprüft (Typen, Regeln,
Formatierung, Tests) und nur bei Erfolg veröffentlicht.

## 3. Auf dem iPhone installieren

1. Die Adresse oben in **Safari** öffnen (nicht in Chrome o. Ä.).
2. Unten auf **Teilen** tippen (Quadrat mit Pfeil nach oben).
3. **Zum Home-Bildschirm** wählen und **Hinzufügen** tippen.
4. Ab jetzt die App immer über das Symbol **Zeitkontierung** auf dem Home-Bildschirm öffnen.

Warum der Home-Bildschirm wichtig ist: Safari darf Daten von normalen Webseiten nach
einiger Zeit ohne Nutzung löschen. Für Apps auf dem Home-Bildschirm gilt das nicht.
Außerdem öffnet die App so im Vollbild und funktioniert offline.

## 3b. Auf Android installieren

1. Die Adresse in **Chrome** öffnen.
2. Oben rechts auf **⋮** tippen und **Zum Startbildschirm hinzufügen** wählen.
3. Bietet Chrome „Installieren“ oder „Verknüpfung erstellen“ an: **Verknüpfung erstellen**
   wählen. „Installieren“ erzeugt eine Android-App außerhalb des Play Stores, wofür manche
   Geräte eine Sicherheitswarnung anzeigen. Die Verknüpfung funktioniert genauso.
4. Die App immer über das Symbol öffnen. Unter **Einstellungen → Info** sollte nach
   einigen Starts **Speicherung: Dauerhaft** stehen.

Damit die Daten auf Android erhalten bleiben:

- Für diese Seite **keine Website-Daten löschen** (Chrome → Einstellungen → Datenschutz →
  Browserdaten löschen bzw. Website-Einstellungen). Das löscht auch die Zeiten.
- **Nicht im Inkognito-Modus** nutzen – dort wird beim Schließen alles gelöscht.
- In Android unter Apps → Chrome → Speicher **nicht „Daten löschen“** tippen
  („Cache leeren“ ist unkritisch). Reinigungs-Apps oder „Gerätewartung“ entsprechend einstellen.
- Bei dem Browser bleiben, mit dem die App angelegt wurde: Jeder Browser hat eigene Daten.

## 4. Updates

Neue Versionen werden beim nächsten Öffnen automatisch geladen. Die gespeicherten Zeiten
bleiben dabei erhalten. Versionsnummer anpassen in `package.json` (`version`); sie wird
unter **Einstellungen → Info** angezeigt.

## 5. Datensicherung und Gerätewechsel

- **Sichern:** Einstellungen → **Sicherung erstellen** → im Teilen-Menü
  **In Dateien sichern** (iPhone, z. B. _iCloud Drive_) bzw. **Google Drive** (Android).
- **Neues Gerät:** App wie oben installieren → Einstellungen → **Sicherung einspielen**
  → Sicherungsdatei auswählen. Achtung: Dabei werden alle Daten auf dem Gerät ersetzt.

## Hinweis zur Adresse

Die Daten sind an die Adresse gebunden. Wird das Repository umbenannt oder später eine
eigene Domain verwendet, startet die App dort ohne Daten – vorher eine Sicherung
erstellen und danach einspielen.
