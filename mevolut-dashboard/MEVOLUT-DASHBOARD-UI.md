# Mevolut Dashboard UI – Implementation Guide

## Übersicht

Fintech-Dashboard mit Kennzahlen, Transaktionen und Analytics. Lime-Akzent (#ccff00) nur für CTAs und Chart-Highlights auf dunklem Grund.

---

## Token-Regeln

### Farben

| Token | Verwendung |
|-------|------------|
| **Primary Green** | Success, bestätigte Transaktionen, primäre Aktionen |
| **Accent Lime (#ccff00)** | Nur CTAs (Transfer, Request, Upgrade) und Chart-Highlights |
| **Status** | Grün=success, Rot=failed, Blau=processing, Amber=pending |
| **Hintergründe** | 3 Stufen: main #1a1a1a → cards #2a2a2a → elements #3a3a3a |

### Abstände (Vielfache von 4px)

- **Cards**: 16px Innenabstand
- **Sektionen in Cards**: 16px Abstand (Titel + Blöcke)
- **Header**: 12px vertikal, 24px horizontal
- **Content**: 24px Desktop, 12px Mobile

### Typografie

- **Metrik-Werte**: 28px bold
- **Card-Titel**: 14px semibold
- **Labels**: 12px semibold (Section-Header optional ALL CAPS)
- **Body**: 14px regular
- **Line-height**: 1.5

### Komponenten

- **Buttons**: 8px border-radius (Icon-Buttons: 6px)
- **Cards**: 12px border-radius, 1px Border
- **Inputs**: wie Buttons, sichtbarer Focus-Ring (2px offset)
- **Badges**: 4px border-radius, Padding links
- **Transitions**: 250ms ease

### Dark/Light

- Light: #fff → #f8f8f8 → #e0e0e0
- Text: gleiche Gewichte, invertiert
- Accent #ccff00 unverändert; Kontrast mind. 4.5:1

### Responsive

- **sm**: 1 Spalte, Sidebar ausgeblendet, Content 12px
- **md**: 2 Spalten, Sidebar nur Icons (60px)
- **lg+**: 3 Spalten, Sidebar ausgeklappt (180px), Content 24px

---

## Verboten

- Primary Green nicht für Nicht-Success
- Lime nicht für etwas anderes als CTAs/Highlights
- Keine Karten-Verschachtelung > 2 Ebenen
- Max. 2 Schriftgrößen pro Datenzeile
- Focus-Rings nicht entfernen (Accessibility)

---

## Projektstruktur

```
mevolut-dashboard/
├── src/
│   ├── index.css          # Tailwind + Design-Tokens (CSS-Variablen)
│   ├── App.tsx            # Layout + Dashboard-Sections
│   └── components/
│       ├── Layout/
│       │   ├── Sidebar.tsx
│       │   └── Header.tsx
│       ├── MetricCard.tsx
│       ├── TransactionTable.tsx
│       ├── ChartCard.tsx
│       ├── Button.tsx
│       └── Badge.tsx
├── new.jsonc              # Design-Token-Referenz (Prismhub-Root)
└── MEVOLUT-DASHBOARD-UI.md
```

---

## Start

```bash
cd mevolut-dashboard
npm install
npm run dev
```

Dark-Mode ist Standard (`<html class="dark">`). Light: `class="dark"` von `html` entfernen.
