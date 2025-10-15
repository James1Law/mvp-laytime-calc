# Laytime Calculator MVP

A standalone, browser-based maritime laytime calculator that works on desktop and mobile devices, requires no backend infrastructure, and stores all data locally.

## Overview

This is a Progressive Web App (PWA) that enables maritime professionals to calculate laytime accurately without requiring integration with existing systems. It works completely offline after the initial load and stores all data in the browser.

## Key Features

- **Standalone & Offline**: Works entirely in the browser, no backend required
- **Cross-Platform**: Responsive design for desktop, tablet, and mobile
- **Local Storage**: All data stored securely in your browser
- **Professional Exports**: Generate PDF and Excel laytime statements
- **Auto-Save**: Never lose your work with automatic saving
- **PWA Support**: Install as a desktop or mobile app

## Technology Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS + shadcn/ui components
- **State Management**: Zustand
- **Build Tool**: Vite
- **Storage**: LocalStorage + IndexedDB (Dexie.js)
- **PDF Export**: jsPDF
- **Excel Export**: SheetJS (xlsx)
- **PWA**: Vite PWA Plugin

## Project Structure

```
laytime-calc-claude/
├── public/                     # Static assets
├── src/
│   ├── components/            # React components
│   │   ├── ui/               # Base UI components
│   │   ├── Calculator/       # Main calculator
│   │   ├── EventTimeline/    # Event management
│   │   ├── ExclusionManager/ # Time exclusions
│   │   └── Export/           # Export functionality
│   ├── lib/
│   │   ├── calculations/     # Core calculation logic
│   │   ├── storage/          # Data persistence
│   │   ├── export/           # PDF/Excel generation
│   │   └── utils/            # Helper functions
│   ├── store/                # Zustand state stores
│   ├── types/                # TypeScript definitions
│   ├── hooks/                # Custom React hooks
│   ├── App.tsx               # Main app component
│   ├── main.tsx              # Entry point
│   └── index.css             # Global styles
├── PRD-STANDALONE.md          # Product Requirements Document
├── PROJECT-MEMORY.md          # Technical decisions & architecture
└── package.json
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm 9+

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:5173 in your browser
```

### Development Commands

```bash
# Development
npm run dev              # Start dev server with hot reload
npm run build            # Build for production
npm run preview          # Preview production build

# Testing
npm run test             # Run unit tests
npm run test:ui          # Run tests with UI
npm run test:e2e         # Run E2E tests

# Code Quality
npm run type-check       # TypeScript type checking
npm run lint             # Lint code
```

## Documentation

- **[PRD-STANDALONE.md](./PRD-STANDALONE.md)**: Complete product requirements and specifications
- **[PROJECT-MEMORY.md](./PROJECT-MEMORY.md)**: Technical architecture, decisions, and development notes

## Features Roadmap

### MVP (Phase 1) - Current
- [x] Project setup and configuration
- [ ] Core calculation engine
- [ ] Event timeline management
- [ ] Time exclusions (weather, weekends)
- [ ] Real-time calculation summary
- [ ] PDF export
- [ ] Local save/load functionality
- [ ] Responsive UI (mobile + desktop)

### Phase 2
- [ ] Excel export
- [ ] Multiple calculation management
- [ ] Auto-save with recovery
- [ ] PWA installation
- [ ] Print-optimized view

### Phase 3
- [ ] Calculation templates
- [ ] Dark mode
- [ ] Advanced charting
- [ ] Import from Excel/CSV

### Future
- [ ] Multi-port calculations
- [ ] Charter party templates
- [ ] Optional cloud backup
- [ ] Collaboration features

## Data Storage

All data is stored locally in your browser:
- **LocalStorage**: Active calculation and settings
- **IndexedDB**: Saved calculation history

No data is sent to any external servers. You have complete control over your data.

## Browser Support

- Chrome/Edge (latest 2 versions)
- Safari (latest 2 versions)
- Firefox (latest 2 versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Deployment

This app can be deployed to any static hosting service:

```bash
# Build for production
npm run build

# Deploy the 'dist' folder to:
# - Vercel
# - Netlify
# - GitHub Pages
# - Any static hosting provider
```

## Contributing

This is an MVP project. See `PROJECT-MEMORY.md` for technical architecture and development guidelines.

## License

[To be determined]

## Version

**Current Version**: 0.1.0 (Initial Setup)

---

**Status**: Project initialized - Ready for development

For detailed technical information, see [PROJECT-MEMORY.md](./PROJECT-MEMORY.md)

For product requirements, see [PRD-STANDALONE.md](./PRD-STANDALONE.md)
