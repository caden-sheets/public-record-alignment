# Public Record Alignment

Public Record Alignment is a source-available, non-commercial mobile prototype built with React Native, Expo, and TypeScript.

## License

This project is licensed under the **PolyForm Noncommercial License 1.0.0**. The app is intended for civic research, education, and evaluation only, and it is not for commercial use.

## App overview

This prototype uses mock data only and does not connect to any real APIs.

Screens included:
- **Accountability Feed**
- **Politician Profile**
- **Why This Rating**
- **Evidence & Methodology**
- **Watchlist**
- **Settings / Open Source Info**

Reusable UI components in this repo:
- `PoliticianCard`
- `AlignmentScoreBadge`
- `ContextFlag`
- `SourceCard`
- `TimelineEvent`
- `MetricBreakdownCard`
- `EvidenceDrawer`
- `MethodologySection`

## Project structure

- `app/` — Expo Router screens and navigation layout
- `src/components/` — reusable UI components
- `src/data/` — mock data definitions
- `src/screens/` — screen implementations
- `src/theme/` — shared color and spacing theme
- `src/types/` — TypeScript data models
- `src/utils/` — helper formatting utilities
- `docs/methodology/` — methodology notes
- `docs/licensing/` — licensing notes

## Getting started

Install dependencies and run the app:

```bash
npm install
npx expo start
```

Then open the project in an iOS or Android simulator, Expo Go, or web.

## Notes

- All data is mock data.
- The design uses a dark-mode civic intelligence dashboard style.
- The prototype is non-commercial and source-available.
