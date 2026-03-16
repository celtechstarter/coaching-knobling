# Coaching Website — Hubertus Knobling

Professionelle Website für Python & Linux Trainings von Hubertus Knobling.

## Tech Stack

- [Next.js](https://nextjs.org/) (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui
- Framer Motion

## Setup

```bash
git clone <repo-url>
cd HubiPort
npm install
npm run dev
```

Der Dev-Server läuft dann unter [http://localhost:3000](http://localhost:3000).

## Weitere Befehle

```bash
npm run build   # Produktions-Build erstellen
npm run start   # Produktions-Server starten
npm run lint    # Code-Qualität prüfen
```

## Projektstruktur

```
app/            # Next.js App Router (layout, page, globals.css)
components/     # Seitenabschnitte und UI-Komponenten
public/         # Statische Dateien (favicon, lebenslauf.pdf)
lib/            # Hilfsfunktionen (cn utility)
```
