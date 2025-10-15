# Laytime Calculator MVP — Standalone Application
## Product Requirements Document (PRD)

**Product:** Standalone Laytime Calculator
**Version:** 1.0 MVP
**Date:** October 2025
**Type:** Desktop Application (Mobile-Compatible)

---

## 1. Overview

### 1.1 Purpose
A standalone, platform-independent laytime calculator that enables maritime professionals to calculate laytime accurately without requiring integration with existing systems. The MVP delivers a simple, auditable, and professional tool that works offline and can be used on desktop and mobile devices.

### 1.2 Product Vision
Provide a trusted, easy-to-use laytime calculator that can be deployed anywhere, requiring no backend infrastructure, databases, or external integrations while maintaining professional calculation standards.

---

## 2. Background

Maritime professionals currently rely on:
- Basic Excel spreadsheets with limited functionality
- Online calculators with connectivity requirements
- Complex integrated systems that require full platform adoption

**The Standalone MVP addresses these by:**
- Running entirely in the browser (no installation required)
- Working offline after initial load
- Storing data locally in the browser
- Providing professional calculation and export capabilities
- Being responsive for both desktop and mobile use

---

## 3. Objectives & Success Criteria

| Objective | Success Criterion |
|-----------|------------------|
| Zero installation deployment | Works immediately via web browser |
| Offline capability | Full functionality without internet |
| Cross-device compatibility | Responsive on desktop, tablet, and mobile |
| Calculation accuracy | ≥99% accuracy vs industry standards |
| User efficiency | Complete calculation in <10 minutes |
| Data persistence | Auto-save to browser storage |
| Professional output | Export to PDF/Excel format |

---

## 4. Scope

### 4.1 In Scope (MVP)

| Category | Description |
|----------|-------------|
| **Platform** | Browser-based PWA (Progressive Web App) |
| **Architecture** | 100% client-side, no backend required |
| **Data Storage** | Browser LocalStorage/IndexedDB |
| **Calculation Types** | Single port laytime calculations |
| **Input Method** | Manual entry of events and parameters |
| **Time Exclusions** | Weekends, weather, custom exclusions |
| **Outputs** | PDF and Excel export |
| **Persistence** | Auto-save drafts, multiple saved calculations |
| **UI/UX** | Responsive design (desktop + mobile) |

### 4.2 Out of Scope (Future)

| Deferred Feature | Rationale |
|-----------------|-----------|
| Cloud sync/backup | MVP is fully local |
| Multi-port calculations | Simplicity first |
| Document upload/OCR | No backend infrastructure |
| Charter party templates | Manual entry sufficient for MVP |
| User accounts/authentication | Standalone, single-user focus |
| Multi-language support | English only for MVP |
| Real-time collaboration | Single-user tool |

---

## 5. Target Users

### Primary Persona: Maritime Operations Professional

**Role:** Post-fixture executive, operations coordinator, or independent charterer

**Needs:**
- Quick, accurate laytime calculations
- No dependency on company systems
- Works on laptop or tablet
- Can use offline (at sea, in port)
- Professional output for claims/invoicing

**Usage Context:**
- Ad-hoc calculations during voyage
- Preliminary calculations before formal statements
- Independent brokers/smaller operators
- Training and education purposes

---

## 6. User Journey

| Step | User Action | System Response |
|------|-------------|----------------|
| 1. Access | Open web URL or installed PWA | App loads from cache if offline |
| 2. Start New | Click "New Calculation" | Blank calculation form opens |
| 3. Enter Voyage Info | Input vessel, port, dates | Auto-saves as user types |
| 4. Define Parameters | Set allowed laytime, rate, terms | Validates input format |
| 5. Add Events | Enter timestamps for NOR, commence, complete | Chronological validation |
| 6. Mark Exclusions | Exclude weekends, weather delays | Auto-recalculates totals |
| 7. Review Summary | View calculated used/remaining time | Real-time calculation display |
| 8. Export | Generate PDF or Excel | Downloads to device |
| 9. Save | Stored calculation for later | Saved in browser storage |

---

## 7. Functional Requirements

### Core Features

| ID | Feature | Description | Acceptance Criteria |
|----|---------|-------------|-------------------|
| **F1** | New Calculation | Create new laytime calculation | Opens blank form, assigns unique ID |
| **F2** | Voyage Details | Enter vessel name, port, cargo info | All fields editable and saved |
| **F3** | Laytime Parameters | Define allowed time, rate, counting terms | Supports hours/days, rates, weekend rules |
| **F4** | Event Timeline | Add timestamped events (NOR, berthing, etc.) | Chronological order enforced |
| **F5** | Time Exclusions | Mark excluded periods (weather, breakdown) | Calculates excluded duration automatically |
| **F6** | Auto-Calculate | Real-time calculation of used/remaining time | Updates instantly on any change |
| **F7** | Summary Display | Show clear summary of results | Displays: allowed, used, remaining, demurrage/despatch |
| **F8** | Save/Load | Save calculations and load later | Multiple calculations stored locally |
| **F9** | Export PDF | Generate professional PDF statement | Formatted, printable PDF output |
| **F10** | Export Excel | Export data to Excel format | Structured spreadsheet with formulas |
| **F11** | Auto-Save | Automatic saving while working | Saves every 30 seconds |
| **F12** | Mobile UI | Responsive interface for phone/tablet | Touch-friendly, readable on small screens |

---

## 8. Technical Architecture

### 8.1 Technology Stack

**Frontend Framework:** React 18+ with TypeScript
**UI Library:** Tailwind CSS + shadcn/ui components
**State Management:** Zustand or React Context
**Storage:** Browser LocalStorage + IndexedDB (Dexie.js)
**PDF Generation:** jsPDF or react-pdf
**Excel Export:** SheetJS (xlsx)
**PWA Support:** Workbox for service workers
**Build Tool:** Vite
**Deployment:** Static hosting (Vercel, Netlify, GitHub Pages)

### 8.2 Data Structure

```typescript
interface LaytimeCalculation {
  id: string;
  createdAt: Date;
  updatedAt: Date;

  // Voyage Information
  vesselName: string;
  port: string;
  cargoType: string;
  charterer: string;

  // Laytime Parameters
  allowedLaytime: number; // in hours
  laytimeRate: number; // per day
  countingTerms: 'SHINC' | 'SHEX' | 'CUSTOM';
  excludeWeekends: boolean;

  // Events
  events: Event[];

  // Exclusions
  exclusions: Exclusion[];

  // Calculated Results
  summary: {
    totalUsedTime: number;
    totalExcludedTime: number;
    netUsedTime: number;
    remainingTime: number;
    demurrageOrDespatch: 'DEMURRAGE' | 'DESPATCH' | 'NONE';
    amount: number;
  };
}

interface Event {
  id: string;
  type: 'NOR' | 'BERTHED' | 'COMMENCED' | 'COMPLETED' | 'SAILED';
  timestamp: Date;
  remarks: string;
}

interface Exclusion {
  id: string;
  startTime: Date;
  endTime: Date;
  reason: string;
  type: 'WEATHER' | 'BREAKDOWN' | 'WEEKEND' | 'CUSTOM';
}
```

### 8.3 Calculation Logic

**Key Calculations:**
1. Time between events (accounting for timezone)
2. Exclude specified periods (weekends, weather, etc.)
3. Calculate net used time
4. Compare against allowed laytime
5. Calculate demurrage/despatch based on rate

---

## 9. Non-Functional Requirements

| Category | Requirement |
|----------|-------------|
| **Performance** | App loads in <2s, calculations <100ms |
| **Usability** | Intuitive UI, minimal learning curve |
| **Reliability** | No data loss with auto-save |
| **Accessibility** | WCAG 2.1 AA compliance |
| **Browser Support** | Chrome, Safari, Firefox, Edge (latest 2 versions) |
| **Offline** | Full functionality after first load |
| **Responsiveness** | Works from 320px to 4K screens |
| **Data Security** | All data stored locally, nothing sent to server |

---

## 10. UI/UX Design Principles

1. **Mobile-First:** Design for small screens, enhance for desktop
2. **Progressive Disclosure:** Show essential fields first, advanced options on demand
3. **Instant Feedback:** Real-time validation and calculation updates
4. **Professional Appearance:** Clean, business-appropriate design
5. **Familiar Patterns:** Spreadsheet-like interface where appropriate
6. **Touch-Optimized:** Large tap targets, swipe gestures where useful
7. **Clear Hierarchy:** Logical flow from voyage info → events → results

---

## 11. Export Formats

### 11.1 PDF Statement

**Content:**
- Header: Vessel, Port, Date
- Laytime Parameters section
- Event timeline table
- Exclusions table
- Summary with calculations
- Footer with generation timestamp

**Format:** Professional letterhead-style layout

### 11.2 Excel Export

**Structure:**
- Sheet 1: Summary
- Sheet 2: Event Log
- Sheet 3: Exclusions
- Sheet 4: Calculations (with formulas)

---

## 12. MVP Feature Priorities

### Must Have (P0)
- Basic calculation engine
- Event entry and timeline
- Simple exclusions (weekends, custom periods)
- Summary display
- PDF export
- Local save/load
- Responsive UI

### Should Have (P1)
- Excel export
- Multiple calculation storage
- Auto-save functionality
- PWA installation

### Could Have (P2)
- Calculation templates
- Quick-fill common scenarios
- Print-optimized view
- Dark mode

### Won't Have (MVP)
- Cloud storage
- User accounts
- Document uploads
- Multi-port calculations

---

## 13. Development Phases

### Phase 1: Core Calculator (Week 1-2)
- Project setup and architecture
- Data models and calculation engine
- Basic UI framework

### Phase 2: UI/UX Implementation (Week 3-4)
- Complete responsive interface
- Form components and validation
- Mobile optimization

### Phase 3: Export & Persistence (Week 5)
- PDF generation
- Excel export
- LocalStorage implementation

### Phase 4: PWA & Polish (Week 6)
- Service worker setup
- Offline functionality
- Testing and bug fixes

---

## 14. Success Metrics

| Metric | Target |
|--------|--------|
| Load time | <2 seconds |
| Calculation accuracy | 99%+ vs manual verification |
| Mobile usability score | 4.5/5 or higher |
| User completion rate | >90% complete full calculation |
| Export success rate | 100% (no failed generations) |
| Offline functionality | 100% feature parity |

---

## 15. Risks & Mitigations

| Risk | Impact | Mitigation |
|------|--------|-----------|
| Browser storage limits | Medium | Implement data cleanup, limit saved calculations |
| Complex mobile UI | High | Extensive mobile testing, simplified layouts |
| Calculation edge cases | Medium | Comprehensive test suite with industry examples |
| Browser compatibility | Low | Use standard APIs, polyfills where needed |
| Data loss | High | Robust auto-save, export reminders |

---

## 16. Testing Requirements

### Unit Tests
- All calculation functions
- Date/time utilities
- Exclusion logic

### Integration Tests
- Complete calculation workflows
- Save/load functionality
- Export generation

### E2E Tests
- Full user journeys (desktop & mobile)
- Cross-browser compatibility
- Offline functionality

### Manual Testing
- Real laytime scenarios
- Accuracy verification against known results
- Usability testing with target users

---

## 17. Deployment Strategy

**Hosting:** Static site hosting (Vercel/Netlify recommended)

**Domain:** Custom domain or subdomain

**Updates:** Automatic deployment from main branch

**Versioning:** Semantic versioning (v1.0.0 for MVP)

**Analytics:** Privacy-focused analytics (optional, client-side only)

---

## 18. Documentation Requirements

1. **User Guide:** Quick start guide with examples
2. **Calculation Methodology:** Explanation of laytime rules implemented
3. **FAQ:** Common questions and troubleshooting
4. **Technical Docs:** For future developers
5. **Sample Calculations:** Example scenarios with expected results

---

## 19. Future Enhancements (Post-MVP)

- Multi-port calculations with reversible laytime
- Charter party template library
- Import from Excel/CSV
- Advanced reporting and analytics
- Optional cloud backup (with user control)
- Collaboration features (share calculations)
- Mobile native apps (iOS/Android)
- Integration API for other systems

---

## Appendix A: Laytime Terminology Reference

**NOR (Notice of Readiness):** When vessel notifies charterer it's ready to load/discharge

**Laytime:** Allowed time for loading/discharge operations

**Demurrage:** Payment when laytime exceeded

**Despatch:** Payment when completed under allowed time

**SHINC:** Sundays and Holidays Included

**SHEX:** Sundays and Holidays Excluded

**Commenced:** When cargo operations begin

**Completed:** When cargo operations finish

---

**Document Status:** Draft for Review
**Next Review:** Pre-development kickoff
**Approver:** Project Owner
