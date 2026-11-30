# LISA inTec · Website

Statische Website der LISA inTec GmbH (HTML, CSS, JavaScript ohne Bibliotheken). Sie läuft auf jedem Webhosting
ohne Datenbank oder CMS, zurzeit über GitHub Pages: https://djsunji.github.io/LISA-InTec/

## Idee

Leitmotiv ist der **Weg der Glasfaser**: Eine Schnittzeichnung zeigt, wie der Anschluss von der Zentrale
über Kabeleinzug, Hausanschluss und Steigzone bis zum ONT und ins Heimnetz kommt. Jede der sechs Stationen
ist anklickbar und erklärt, welche Leistung von LISA inTec dazugehört.

- Heller Hintergrund mit sanften Farbverläufen und einem leuchtenden Glasfaserband, Farben aus dem Logo (Dunkelblau, Hellblau und die drei Faserfarben im «A»)
- Schriften: Unbounded (Titel), Instrument Sans (Text), Martian Mono (Beschriftungen)
- Nur Fotos mit Glasfaserbezug (Unsplash-Lizenz, Nachweis im Impressum). Sie werden direkt von images.unsplash.com geladen;
  eigene Fotos können sie jederzeit ersetzen (dann die Datenschutzerklärung anpassen).
- Animationen: Glasfaserband und Lichtimpulse im Startbild, Spleissgerät, Messkurve, Faserbündel im Schlussaufruf.
  Bei «Bewegung reduzieren» im Betriebssystem bleiben sie stehen.
- Anfrageformular ohne Server: Es erstellt eine fertige E-Mail an info@lisa-intec.ch

## Seiten

| Datei | Inhalt |
|---|---|
| `index.html` | Start: Schnittzeichnung, sechs Stationen, Leistungen, Zielgruppen, Über uns |
| `dienstleistungen.html` | Fünf Leistungen im Detail, Ablauf, häufige Fragen |
| `kontakt.html` | Kontaktangaben, Anfrage-Assistent, Standort |
| `impressum.html`, `datenschutzerklaerung.html` | Rechtliches |
| `assets/site.css`, `assets/site.js` | Gestaltung und Interaktionen |
| `robots.txt`, `sitemap.xml` | Für Suchmaschinen |

## Weiterleitungen

Damit alte Links weiter funktionieren, leiten kleine Seiten weiter:

- `datenschutz.html` (erste Version) → `datenschutzerklaerung.html`
- `Impressum/` (Adresse der bisherigen Website) → `impressum.html`
- `vorschlag/…` (Entwurfsadressen) → gleichnamige Seite im Hauptordner

Die übrigen Adressen der bisherigen Website (`/dienstleistungen`, `/kontakt`, `/datenschutzerklaerung`) passen
bereits, weil GitHub Pages sie ohne `.html` ausliefert.

## Offene Punkte

- UID-Nummer und Geschäftsführung für das Impressum
- Hosting-Anbieter für die Datenschutzerklärung
- Domain: www.lisa-intec.ch per DNS auf GitHub Pages zeigen lassen (oder die Dateien beim bisherigen Hosting hochladen)
- Google Search Console: `sitemap.xml` einreichen; Google-Unternehmensprofil mit gleicher Adresse und Telefonnummer pflegen
