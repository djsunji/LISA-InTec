# LISA inTec · Vorschlag 2

Komplett überarbeiteter Entwurf der Website, getrennt von der bestehenden Seite im Hauptordner.
Die Seiten sind mit `noindex` markiert, damit Suchmaschinen den Entwurf nicht aufnehmen.

## Idee

Leitmotiv ist der **Weg der Glasfaser**: Eine Schnittzeichnung zeigt, wie der Anschluss von der Zentrale
über Kabeleinzug, Hausanschluss und Steigzone bis zum ONT und ins Heimnetz kommt. Jede der sechs Stationen
ist anklickbar und erklärt, welche Leistung von LISA inTec dazugehört.

- Heller Hintergrund mit sanften Farbverläufen und einem leuchtenden Glasfaserband, Farben aus dem Logo (Dunkelblau, Hellblau und die drei Faserfarben im «A»)
- Schriften: Unbounded (Titel), Instrument Sans (Text), Martian Mono (Beschriftungen)
- Nur Fotos mit Glasfaserbezug (Unsplash-Lizenz, Nachweis im Impressum)
- Animationen: Lichtimpulse in der Zeichnung, Spleissgerät, Messkurve, Faserbündel im Schlussaufruf.
  Bei «Bewegung reduzieren» im Betriebssystem bleiben sie stehen.
- Anfrageformular ohne Server: Es erstellt eine fertige E-Mail an info@lisa-intec.ch

## Seiten

| Datei | Inhalt |
|---|---|
| `index.html` | Start: Schnittzeichnung, sechs Stationen, Leistungen, Zielgruppen, Über uns |
| `dienstleistungen.html` | Fünf Leistungen im Detail, Ablauf, häufige Fragen |
| `kontakt.html` | Kontaktangaben, Anfrage-Assistent, Standort |
| `impressum.html`, `datenschutzerklaerung.html` | Rechtliches |

## Offene Punkte

- UID-Nummer und Geschäftsführung für das Impressum
- Hosting-Anbieter für die Datenschutzerklärung
- Vor dem Livegang `noindex` entfernen und die Seiten in den Hauptordner übernehmen
