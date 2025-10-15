# Project Memory: Standalone Laytime Calculator MVP

**Last Updated:** October 15, 2025
**Project Status:** Initial Setup
**Version:** 0.1.0

---

## Project Overview

### What We're Building
A standalone, browser-based laytime calculator for maritime operations that:
- Works offline after initial load
- Requires no backend infrastructure
- Functions on desktop and mobile devices
- Stores all data locally in the browser
- Exports professional PDF/Excel statements

### Key Design Decision: Standalone First
**Decision:** Build as a 100% client-side Progressive Web App (PWA)

**Rationale:**
- No server costs or maintenance
- Maximum deployment flexibility
- Works offline (critical for maritime users)
- No data privacy concerns (all data stays local)
- Simple deployment (static hosting)
- Can be integrated later if needed

---

## Technical Architecture

### Technology Stack Decisions

#### Frontend Framework: React 18+ with TypeScript
**Why:**
- Strong ecosystem and component libraries
- TypeScript for type safety in calculations
- Great PWA support
- Excellent mobile performance
- Wide developer familiarity

#### UI Framework: Tailwind CSS + shadcn/ui
**Why:**
- Rapid development with utility-first CSS
- shadcn/ui provides accessible, customizable components
- Small bundle size
- Easy responsive design
- Professional appearance out of the box

#### State Management: Zustand
**Why:**
- Lightweight and simple
- No boilerplate compared to Redux
- Excellent TypeScript support
- Easy to integrate with LocalStorage
- Sufficient for single-user app

#### Build Tool: Vite
**Why:**
- Fastest development experience
- Optimized production builds
- Great React + TypeScript support
- Easy PWA plugin integration
- Modern tooling

#### Storage Strategy
**Primary:** LocalStorage for settings and current work
**Secondary:** IndexedDB (via Dexie.js) for multiple saved calculations
**Why:**
- LocalStorage: Simple, fast, good for active calculation
- IndexedDB: Larger capacity for saved calculation history
- Both work offline
- No backend complexity

#### Export Libraries
- **PDF:** jsPDF or @react-pdf/renderer
- **Excel:** SheetJS (xlsx)
**Why:**
- Established, well-maintained libraries
- Client-side generation (no server needed)
- Good format compatibility

---

## Data Model

### Core Entities

```typescript
// Main calculation entity
interface LaytimeCalculation {
  id: string;                    // UUID
  version: string;               // For future migrations
  createdAt: Date;
  updatedAt: Date;

  // Voyage Information
  vesselName: string;
  port: string;
  cargoType: string;
  charterer?: string;
  voyageReference?: string;

  // Laytime Terms
  laytimeTerms: {
    allowedLaytime: number;      // in hours
    laytimeRate: number;         // demurrage/despatch rate per day
    currency: string;            // USD, GBP, EUR, etc.
    countingRule: 'SHINC' | 'SHEX' | 'CUSTOM';
    customRules?: string;
    excludeWeekends: boolean;
    excludeHolidays: boolean;
    holidays?: Date[];
  };

  // Timeline Events
  events: LaytimeEvent[];

  // Time Exclusions
  exclusions: TimeExclusion[];

  // Calculated Summary (cached)
  summary: CalculationSummary;
}

interface LaytimeEvent {
  id: string;
  type: EventType;
  timestamp: Date;
  remarks?: string;
  order: number;                // For sorting
}

type EventType =
  | 'NOR_TENDERED'              // Notice of Readiness
  | 'NOR_ACCEPTED'
  | 'BERTHED'
  | 'HOSES_CONNECTED'
  | 'LOADING_COMMENCED'
  | 'LOADING_COMPLETED'
  | 'DISCHARGING_COMMENCED'
  | 'DISCHARGING_COMPLETED'
  | 'ALL_FAST'
  | 'CAST_OFF'
  | 'SAILED'
  | 'CUSTOM';

interface TimeExclusion {
  id: string;
  startTime: Date;
  endTime: Date;
  reason: string;
  category: 'WEATHER' | 'BREAKDOWN' | 'WEEKEND' | 'HOLIDAY' | 'WAITING_FOR_BERTH' | 'CUSTOM';
  autoCalculated: boolean;      // e.g., weekend exclusions
}

interface CalculationSummary {
  // Time calculations (all in hours)
  totalElapsedTime: number;
  totalExcludedTime: number;
  netUsedTime: number;
  allowedLaytime: number;
  difference: number;            // positive = demurrage, negative = despatch

  // Financial
  resultType: 'DEMURRAGE' | 'DESPATCH' | 'ON_TIME';
  amount: number;
  currency: string;

  // Metadata
  calculatedAt: Date;
  isValid: boolean;
  validationErrors?: string[];
}
```

### Storage Schema

**LocalStorage Keys:**
- `laytime_current_calculation` - Active working calculation
- `laytime_settings` - User preferences (units, currency, etc.)
- `laytime_app_version` - For migration tracking

**IndexedDB Structure:**
- Database: `LaytimeCalculatorDB`
- Store: `calculations` (saved calculation history)
- Store: `exports` (recent export metadata)

---

## Calculation Logic

### Core Time Calculation Flow

1. **Event Validation**
   - Ensure chronological order
   - Check for required events (NOR, Commenced, Completed)
   - Validate timestamp formats

2. **Time Period Calculation**
   - Calculate elapsed time between key events
   - Typically: NOR Accepted → Loading/Discharge Completed

3. **Apply Exclusions**
   - Subtract explicit exclusions (weather, breakdowns)
   - Auto-calculate and exclude weekends if SHEX
   - Exclude holidays if specified

4. **Calculate Net Used Time**
   - Net = Elapsed - Exclusions

5. **Compare to Allowed Laytime**
   - Difference = Net Used - Allowed
   - If positive → Demurrage
   - If negative → Despatch

6. **Calculate Financial Amount**
   - Daily Rate / 24 = Hourly Rate
   - Amount = |Difference| × Hourly Rate

### Time Handling Standards
- All times stored in ISO 8601 format
- Timezone-aware calculations
- Display in local time with UTC offset shown
- Calculation always in absolute time (no DST issues)

---

## UI/UX Design Patterns

### Responsive Breakpoints
- **Mobile:** <640px (phones)
- **Tablet:** 640px-1024px
- **Desktop:** >1024px

### Layout Strategy
**Mobile:**
- Single column
- Collapsible sections
- Sticky summary footer
- Bottom sheet for event entry

**Desktop:**
- Two-column layout (form + summary)
- Side panel for event timeline
- Inline validation
- Keyboard shortcuts

### Key Components
1. **Calculation Form** - Main data entry
2. **Event Timeline** - Chronological event list with visual timeline
3. **Exclusions Manager** - Add/edit time exclusions
4. **Summary Panel** - Real-time calculation display
5. **Export Dialog** - PDF/Excel options
6. **Saved Calculations List** - Browse/load previous calculations

### Accessibility
- Semantic HTML5
- ARIA labels for screen readers
- Keyboard navigation
- Focus management
- High contrast support
- Touch target sizing (min 44×44px)

---

## Feature Priorities

### MVP Phase 1 (Must Have)
- [x] Single port laytime calculation
- [x] Event timeline entry
- [x] Basic exclusions (weather, custom)
- [x] Weekend/holiday rules
- [x] Real-time calculation
- [x] Summary display
- [x] PDF export
- [x] Local save/load
- [x] Responsive UI (mobile + desktop)

### Phase 2 (Should Have)
- [ ] Excel export
- [ ] Multiple calculation storage and management
- [ ] Auto-save with recovery
- [ ] PWA installation support
- [ ] Print-optimized view

### Phase 3 (Nice to Have)
- [ ] Calculation templates
- [ ] Dark mode
- [ ] Quick-fill common scenarios
- [ ] Advanced charting/visualization
- [ ] Import from Excel/CSV

### Future (Post-MVP)
- [ ] Multi-port calculations
- [ ] Reversible laytime
- [ ] Charter party clause library
- [ ] Optional cloud backup
- [ ] Collaboration features

---

## Testing Strategy

### Unit Tests
**Coverage Target:** >80% for calculation logic

**Key Test Areas:**
- Time calculations and date math
- Exclusion application
- Financial calculations
- Validation rules
- Data persistence

**Tools:** Vitest + React Testing Library

### Integration Tests
- Complete calculation workflows
- Save/load functionality
- Export generation end-to-end

### E2E Tests
**Tools:** Playwright

**Critical Paths:**
- New calculation → entry → save → export
- Load saved calculation → edit → re-export
- Mobile responsive behavior
- Offline functionality

### Test Data
- Create reference calculations with known results
- Industry standard examples
- Edge cases (zero laytime, exact time, etc.)

---

## Performance Targets

| Metric | Target | Critical? |
|--------|--------|-----------|
| Initial load time | <2s | Yes |
| Time to interactive | <3s | Yes |
| Calculation update | <100ms | Yes |
| PDF generation | <2s | No |
| Excel generation | <1s | No |
| Save operation | <500ms | Yes |
| Offline load | <1s | Yes |
| Bundle size | <500KB (gzipped) | No |

### Optimization Strategies
- Code splitting by route
- Lazy load export libraries
- Optimize React re-renders
- Debounce auto-save
- Virtual scrolling for long event lists
- Service worker caching

---

## Deployment & Release

### Hosting Strategy
**Recommended:** Vercel or Netlify

**Why:**
- Free tier sufficient for MVP
- Automatic deployments from Git
- Global CDN
- HTTPS by default
- Easy custom domain setup

### Environment Setup
```
- Development: Local Vite dev server
- Staging: Preview deployments (Vercel/Netlify)
- Production: Main branch auto-deploy
```

### Version Management
**Versioning:** Semantic versioning (MAJOR.MINOR.PATCH)

**MVP Releases:**
- v0.1.0 - Initial prototype
- v0.5.0 - Feature complete internal testing
- v1.0.0 - Public MVP release

### Release Checklist
- [ ] All unit tests passing
- [ ] E2E tests passing on Chrome, Safari, Firefox
- [ ] Mobile testing on iOS and Android
- [ ] Performance metrics within targets
- [ ] Accessibility audit passed
- [ ] User documentation complete
- [ ] Sample calculations verified

---

## Known Limitations (MVP)

1. **Single Port Only:** Multi-port calculations deferred
2. **No Document Upload:** Manual entry only (no OCR/parsing)
3. **Local Storage Only:** No cloud backup or sync
4. **Basic Terms:** Limited charter party terms library
5. **Single User:** No collaboration or user accounts
6. **English Only:** No internationalization
7. **Simple Exclusions:** Basic time exclusion logic only

---

## Security & Privacy

### Data Security
- All data stored locally in browser
- No transmission to external servers
- No analytics or tracking (unless explicitly opted in)
- No user accounts = no credential concerns

### Data Portability
- Export all data to JSON for backup
- Import from JSON backup
- User owns all their data
- Can clear all data from settings

### Browser Security
- Content Security Policy headers
- No external script loading
- Subresource Integrity for CDN assets
- HTTPS enforced in production

---

## Migration Strategy (LocalStorage Schema)

### Version Management
```typescript
interface StorageMetadata {
  version: string;
  lastMigration: Date;
}
```

### Migration Plan
- Check version on app load
- Run sequential migrations if needed
- Backup data before migration
- Validate migrated data

---

## Dependencies

### Core Dependencies
```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "typescript": "^5.0.0",
  "vite": "^5.0.0",
  "tailwindcss": "^3.4.0",
  "zustand": "^4.5.0",
  "date-fns": "^3.0.0",
  "zod": "^3.22.0",
  "jspdf": "^2.5.1",
  "xlsx": "^0.18.5",
  "dexie": "^3.2.0"
}
```

### Why These?
- **date-fns:** Lightweight, modular date library
- **zod:** Runtime type validation for user input
- **dexie:** Simplifies IndexedDB operations

---

## Project File Structure

```
laytime-calc-claude/
├── public/
│   ├── manifest.json          # PWA manifest
│   ├── icons/                 # App icons (various sizes)
│   └── Laytime Calculator PRD 1.1.docx  # Original PRD
├── src/
│   ├── components/
│   │   ├── ui/                # shadcn/ui components
│   │   ├── Calculator/        # Main calculator components
│   │   ├── EventTimeline/     # Event management
│   │   ├── ExclusionManager/  # Exclusion handling
│   │   └── Export/            # Export dialogs
│   ├── lib/
│   │   ├── calculations/      # Core calculation logic
│   │   ├── storage/           # LocalStorage/IndexedDB
│   │   ├── export/            # PDF/Excel generation
│   │   └── utils/             # Helper functions
│   ├── store/                 # Zustand stores
│   ├── types/                 # TypeScript types
│   ├── hooks/                 # Custom React hooks
│   ├── App.tsx
│   └── main.tsx
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/
├── docs/                      # User documentation
├── PRD-STANDALONE.md          # This document's source
├── PROJECT-MEMORY.md          # This file
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
```

---

## Development Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run tests
npm test

# Run E2E tests
npm run test:e2e

# Build for production
npm run build

# Preview production build
npm run preview

# Type check
npm run type-check

# Lint
npm run lint
```

---

## Decision Log

### Oct 15, 2025: Initial Architecture Decisions

**Decision:** Use React + TypeScript + Vite
**Reason:** Modern, fast, great DX, wide adoption

**Decision:** 100% client-side architecture
**Reason:** Simplicity, offline support, no backend costs, deployment flexibility

**Decision:** Zustand over Redux
**Reason:** Simpler for single-user app, less boilerplate, good TS support

**Decision:** shadcn/ui + Tailwind over Material-UI
**Reason:** More customizable, smaller bundle, modern design patterns

**Decision:** LocalStorage + IndexedDB over external database
**Reason:** Aligns with standalone goal, offline-first, no backend needed

---

## Questions & Future Considerations

### Open Questions
1. Should we support data export/import for backup? (Leaning yes)
2. Maximum number of saved calculations to store? (Suggest 50-100)
3. Include sample/demo calculations for new users? (Good idea)
4. Support multiple currencies in one calculation? (Not MVP)

### Future Enhancement Ideas
- Mobile native apps (React Native conversion)
- Desktop app (Electron wrapper)
- Optional cloud sync service
- API for integration with other systems
- AI assistance for clause interpretation
- Real-time collaboration mode

---

## Success Metrics (Post-Launch)

### Usage Metrics
- Active users per month
- Calculations per user
- Completion rate (start → export)
- Mobile vs desktop usage split

### Quality Metrics
- Error rate
- Export success rate
- Load time (P95)
- Browser compatibility issues

### User Satisfaction
- User feedback/rating
- Feature requests
- Bug reports
- Support inquiries

---

## Contact & Resources

**Project Repository:** TBD (GitHub)
**Documentation:** /docs folder
**Issue Tracking:** GitHub Issues
**Original PRD:** /public/Laytime Calculator PRD 1.1.docx
**Standalone PRD:** /PRD-STANDALONE.md

---

**Next Steps:**
1. Set up initial React + Vite project
2. Install core dependencies
3. Create basic project structure
4. Implement data models and types
5. Build calculation engine
6. Start UI component development

**Status:** Ready to begin development
