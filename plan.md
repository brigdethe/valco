# VALCO ERP Dashboard — Rewrite Plan

**Source:** Fixoria Hotel Dashboard (React/Recharts artifact)
**Target:** VALCO Aluminium Smelter ERP Executive Dashboard (multi-role, full plant overview)

---

## 1. Structural mapping — what stays, what changes

The Fixoria dashboard has six reusable structural elements. Here's what each one becomes:

| Fixoria component | Reuse strategy | VALCO equivalent |
|---|---|---|
| `Sidebar` (nav + hotel selector) | **Reshape** — same shell, new navigation tree | Role-based nav with 9 department modules + cross-cutting Safety |
| `StatCard` (animated number tiles) | **Clone × 6** — same component, new data | Production output, active cells, metal balance, safety score, budget status, inventory health |
| `OccupancyChart` (stacked bar chart) | **Repurpose** — same Recharts pattern, new data shape | Production output chart (daily aluminium MT by potline) |
| `RevenueOverview` (total + breakdown bars) | **Repurpose** — same layout pattern | Financial health panel (budget vs. actual by department) |
| `RecentArrivals` (scrollable table) | **Repurpose** — same table structure | Active alerts feed (safety incidents, Celtrol exceptions, quality flags) |
| `CalendarPanel` (week view + guest cards) | **Replace** — layout reusable but content is completely different | Cell status grid (visual map of 122+ cells) OR shift schedule board |

---

## 2. Design direction

**Fixoria aesthetic:** Warm, organic, hospitality-friendly. Earthy greens (#4A7C59), beige/cream backgrounds (#F4F2EE), soft borders, DM Sans typography.

**VALCO shift:** Industrial-utilitarian with precision. The smelter runs 24/7 — the dashboard needs to feel like a control room, not a boutique hotel.

### Color system overhaul

```
/* ── VALCO color tokens ── */
--valco-bg:          #F0F1F3;       /* cool neutral, not warm cream */
--valco-surface:     #FFFFFF;
--valco-surface-alt:  #F7F8FA;
--valco-border:      #E2E4E8;

/* Primary: industrial teal (aluminium / molten metal) */
--valco-primary:     #0F6E56;       /* teal-700 — core brand */
--valco-primary-light: #E1F5EE;     /* teal-50 */

/* Status colors — these carry operational meaning */
--valco-safe:        #1D9E75;       /* green — operational, on-target */
--valco-warn:        #BA7517;       /* amber — attention, off-target */
--valco-danger:      #E24B4A;       /* red — incident, critical */
--valco-info:        #378ADD;       /* blue — informational, neutral */

/* Production stages (used in anode lifecycle + cell grid) */
--valco-carbon:      #534AB7;       /* purple — Carbon Operations */
--valco-celllines:   #0F6E56;       /* teal — Cell Lines */
--valco-casthouse:   #D85A30;       /* coral — Cast House (molten metal) */
--valco-maintenance: #BA7517;       /* amber — DEM / Maintenance */
--valco-logistics:   #378ADD;       /* blue — Logistics */
--valco-finance:     #639922;       /* green — Finance */
--valco-hr:          #D4537E;       /* pink — HR */
--valco-technical:   #185FA5;       /* dark blue — Technical / Lab */
```

### Typography

Replace DM Sans with something sharper for an industrial context:

```
/* Display: JetBrains Mono or IBM Plex Mono for numbers/KPIs */
@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@500;600;700&display=swap');

--font-body:    'IBM Plex Sans', sans-serif;    /* body text, labels */
--font-data:    'IBM Plex Mono', monospace;      /* numbers, KPIs, cell IDs */
```

IBM Plex has an industrial origin (IBM) that fits VALCO's IBM eServer heritage. Monospace numbers ensure KPI digits align vertically in tables.

---

## 3. Sidebar rewrite — component by component

### 3.1 Branding block

**Remove:** Fixoria logo, "Grand Sylhet Hotel" selector, "3 admin added"

**Replace with:**

```
┌──────────────────────┐
│  [VALCO logo mark]   │
│  VALCO               │
│  Tema, Ghana         │
└──────────────────────┘
```

- VALCO wordmark in --valco-primary
- Subtitle: plant location
- No hotel/property selector — VALCO is a single-site operation

### 3.2 Navigation tree

**Remove:** DAILY OPERATION / ACCOUNTING / SYSTEM OPTIONS sections

**Replace with role-adaptive navigation.** The sidebar shows/hides sections based on the user's role level. All users see the top-level nav; items expand based on access.

```
OVERVIEW
  ├── Dashboard              ← landing page (role-specific)

PRODUCTION
  ├── Carbon Operations      ← expand: Green Carbon, Bake, Rodding
  ├── Cell Lines             ← expand: Cell Ops, Cell Repairs
  ├── Cast House             ← expand: Receipt, Casting, Shipping
  └── Metal Accounting

LOGISTICS & SUPPLY
  ├── Procurement            ← expand: Overseas, Local
  ├── Warehouse & Inventory
  └── Docks & Shipping

MAINTENANCE & ENGINEERING
  ├── Work Orders
  ├── Preventive Maintenance
  ├── Equipment Registry
  └── Engineering Projects

FINANCE
  ├── Budget & Planning
  ├── Financial Accounting
  ├── Approvals
  └── Payroll

PEOPLE & SAFETY
  ├── Human Resources        ← expand: Records, Recruitment, Training
  ├── Medical Services
  ├── Safety & Health
  └── Plant Security

TECHNICAL & QUALITY
  ├── Chemical Laboratory
  ├── Quality (ISO 9001)
  ├── Environmental
  └── KPI Reporting

SYSTEM
  ├── Settings
  └── Admin (ICT only)
```

### 3.3 Navigation state

**Keep:** Active item highlighting pattern (border + fill), chevron expand/collapse, section collapsing

**Add:** Role badge next to user profile (e.g., "CEO", "Carbon Dir.", "Shift Supervisor", "Operator")

**Keep:** Profile block at bottom, notification bell with count, support link

**Change:** Profile shows VALCO employee data: name, role, department, shift (if applicable)

### 3.4 Mobile sidebar

**Keep:** The overlay drawer pattern (backdrop + translateX animation) — it works well. Same hamburger button.

---

## 4. Role switcher (new component)

The Fixoria dashboard doesn't have this — we need it because the VALCO dashboard serves four role levels.

**Implementation:** Add a dropdown or segmented control in the header area (not sidebar) that lets the demo switch between:

```
[ CEO / Executive ▾ ]   [ Director ▾ ]   [ Supervisor ]   [ Operator ]
```

When switching roles:
- StatCard data changes (plant-wide → department-specific → shift-specific)
- Chart context changes
- Alerts feed filters differently
- Sidebar navigation shows/hides sections

For the artifact demo, this is a `useState` toggle that swaps data sets. In production, role-based access control handles this server-side.

---

## 5. Header rewrite

**Keep:** Search bar (restyle), action buttons (filter/more)

**Remove:** Current date/hotel name display

**Add:**

```
┌─────────────────────────────────────────────────────────────────┐
│  [☰ mobile]  Dashboard              [Search ⌘F]  [🔔 5]  [⋮]  │
│  ──────────────────────────────────────────────────────────────  │
│  Shift: B  │  24 May 2026, 14:32 GMT  │  122/200 cells active  │
└─────────────────────────────────────────────────────────────────┘
```

- **Shift indicator:** VALCO runs 24/7 in shifts — always show current shift (A, B, C)
- **Live clock:** Smelter operations need timestamp awareness
- **Quick cell count:** Always-visible pulse check — 122 of 200 cells active

---

## 6. Stat cards — six tiles replacing three

### 6.1 Component changes

**Keep the `StatCard` component structure exactly.** It's clean: title, animated number, subtitle, change indicator. We just need to:

- Accept an optional `unit` prop (MT, cells, %, GH₵)
- Accept an optional `icon` prop (replace the up/down arrows with contextual icons)
- Accept a `color` prop for the change indicator that maps to VALCO status colors

### 6.2 The six VALCO stat cards

```
Row 1 (top — always visible):

┌──────────────────┐  ┌──────────────────┐  ┌──────────────────┐
│ Production Output│  │ Active Cells     │  │ Metal Balance    │
│      3,340 MT    │  │    122 / 200     │  │    +12 MT        │
│ Monthly output   │  │ Potline 1: 122   │  │ Tapped vs. cast  │
│         ▲ +8.2%  │  │ Potline 2: —     │  │         ▲ 99.6%  │
└──────────────────┘  └──────────────────┘  └──────────────────┘

Row 2 (below — context-dependent on role):

┌──────────────────┐  ┌──────────────────┐  ┌──────────────────┐
│ Safety Score     │  │ Budget Status    │  │ Inventory Health │
│    47 days       │  │   82% utilized   │  │    94% coverage  │
│ Since last LTI   │  │ GH₵ 245M / 299M │  │ 4 items at reord │
│         ▲ +12    │  │         ▲ On trk │  │         ▼ 3 alert│
└──────────────────┘  └──────────────────┘  └──────────────────┘
```

### 6.3 Data source mapping

| Card | ERP module source | Fixoria equivalent |
|---|---|---|
| Production Output | Cast House → Metal Accounting (finished product MT) | Total Booking |
| Active Cells | Cell Lines → cell register (status counts) | Check In |
| Metal Balance | Metal Accounting (tapped - dispatched delta) | Check Out |
| Safety Score | Safety & Health module (days since LTI) | *new* |
| Budget Status | Finance → budget vs. actual | *new* |
| Inventory Health | Warehouse → reorder alerts count | *new* |

On mobile, these stack in a 2×3 grid instead of the current 1×3 column.

---

## 7. Production chart — replacing OccupancyChart

### 7.1 Data shape change

**Fixoria data:** `{ day, available, occupied, notReady }` — three stacked bars per day

**VALCO data:** `{ day, potline1, potline2, target }` — two bars + reference line per day

```javascript
const productionData = [
  { day: "01", pl1: 108, pl2: 0, target: 110 },
  { day: "02", pl1: 112, pl2: 0, target: 110 },
  // ... 30 days
];
```

### 7.2 Chart changes

- **Remove:** "Not Ready" negative bars (below zero axis)
- **Remove:** ReferenceLine at y=0
- **Add:** ReferenceLine at target production level (dashed, labeled "Daily target")
- **Change bar colors:** Potline 1 = --valco-celllines (teal), Potline 2 = --valco-celllines lighter shade (when re-energized in 2027)
- **Add:** Capacity utilization % label in the chart header (e.g., "38.2% of 200k MTPA nameplate")
- **Keep:** Legend, time period selector ("30 Days" → "This Month"), filter button
- **Keep:** Tooltip, CartesianGrid, animation timing

### 7.3 Legend update

```
[■ Potline 1]  [□ Potline 2]  [--- Daily target]
```

### 7.4 Alternative chart view (toggle)

Add a toggle between:
- **Bar view:** Daily production (current)
- **Cumulative view:** Area chart showing month-to-date cumulative vs. target trajectory

Same Recharts library, just swap between `BarChart` and `AreaChart` based on toggle state.

---

## 8. Financial panel — replacing RevenueOverview

### 8.1 Structure mapping

The RevenueOverview has three layers: (1) total number, (2) two sub-totals with icons, (3) platform breakdown bars. We keep all three layers:

**Layer 1 — Total:**
```
Budget utilization
GH₵ 245,000,000 / GH₵ 299,000,000
```

**Layer 2 — Two sub-totals (replaces Offline/Platform Revenue):**
```
[icon] OpEx spending         [icon] CapEx spending
       GH₵ 198,000,000             GH₵ 47,000,000
```

**Layer 3 — Department breakdown bars (replaces platform bars):**
```
Carbon Operations    ████████████████░░░░  82%
Cell Lines           █████████████████░░░  88%
Cast House           ██████████████░░░░░░  71%
DEM                  ████████████░░░░░░░░  62%
Logistics            █████████████░░░░░░░  67%
HR                   ████████████████░░░░  80%
Finance              █████████████████░░░  85%
Technical            ██████████░░░░░░░░░░  52%
```

**Color coding:** Each department bar uses its assigned color from the VALCO color system.

### 8.2 Component changes

- Replace `AnimNum` prefix from `$` to `GH₵`
- Replace `platformData` array with `departmentBudgetData`
- Change period selector options: "This Quarter", "This Year", "Monthly"
- Add FX exposure indicator (small text below CapEx: "USD/GH₵ exposure: $12.4M")

---

## 9. Alerts feed — replacing RecentArrivals

### 9.1 Concept shift

RecentArrivals shows guest check-ins with avatar, name, time. The VALCO equivalent is an **active alerts and events feed** pulling from multiple modules.

### 9.2 Data shape

```javascript
const alertsData = [
  {
    id: "SAF-042",
    type: "safety",         // safety | quality | maintenance | celtrol | logistics
    severity: "warning",    // critical | warning | info
    message: "Near-miss reported at Potline 1, Cell 47",
    source: "Safety & Health",
    time: "12 min ago",
    color: "#BA7517",       // matches severity
    icon: "alert-triangle"
  },
  {
    id: "CEL-118",
    type: "celtrol",
    severity: "critical",
    message: "Anode effect detected — Cell 83, duration 4.2 min",
    source: "Celtrol → Cell Lines",
    time: "28 min ago",
    color: "#E24B4A",
    icon: "zap"
  },
  {
    id: "QAL-007",
    type: "quality",
    severity: "warning",
    message: "Metal composition out-of-spec — Crucible #214",
    source: "Chemical Laboratory",
    time: "1 hr ago",
    color: "#BA7517",
    icon: "flask"
  },
  {
    id: "MNT-335",
    type: "maintenance",
    severity: "info",
    message: "PM schedule: Compressed air system overdue 3 days",
    source: "CMMS",
    time: "2 hrs ago",
    color: "#378ADD",
    icon: "tool"
  },
  {
    id: "LOG-089",
    type: "logistics",
    severity: "info",
    message: "Alumina vessel ETA Tema docks: 48 hrs",
    source: "Docks & Shipping",
    time: "5 hrs ago",
    color: "#378ADD",
    icon: "ship"
  },
];
```

### 9.3 Component changes

- Replace avatar circle with **severity dot + type icon**
- Replace guest name column with **alert message** (allow 2-line wrap)
- Replace room number with **alert ID** (SAF-042, CEL-118, etc.)
- Replace time column with **relative time** (keep as-is)
- Replace three-dot menu with **action button** (acknowledge / dismiss / escalate)
- Add **filter tabs** at top: All | Critical | Safety | Quality | Maintenance
- Add severity color stripe on left edge of each row
- Keep "View All" link

---

## 10. Cell status grid — replacing CalendarPanel

This is the biggest structural change. The CalendarPanel is a week-view calendar with guest cards. We replace it entirely with a **reduction cell status grid** — the operational heart of an aluminium smelter dashboard.

### 10.1 What it shows

A visual grid of all 200 cell positions (122 active, 78 inactive), color-coded by status:

```
Cell statuses:
  ● Active (normal)     — teal fill
  ● Anode change due    — amber fill
  ● Under repair        — red fill
  ● Anode effect (live) — pulsing red border
  ● Inactive            — gray, dimmed
  ● Scheduled startup   — teal outline, no fill
```

### 10.2 Layout

```
┌─────────────────────────────────────┐
│  Cell status          [Potline ▾]   │
│  122 active · 3 anode change · 1    │
│  repair · 78 inactive              │
│                                     │
│  POTLINE 1                          │
│  ┌──┬──┬──┬──┬──┬──┬──┬──┬──┬──┐   │
│  │01│02│03│04│05│06│07│08│09│10│   │
│  ├──┼──┼──┼──┼──┼──┼──┼──┼──┼──┤   │
│  │11│12│13│14│15│..│..│..│..│..│   │
│  └──┴──┴──┴──┴──┴──┴──┴──┴──┴──┘   │
│                                     │
│  POTLINE 2 (planned 2027)           │
│  ┌──┬──┬──┬──┬──┬──┬──┬──┬──┬──┐   │
│  │ ░│ ░│ ░│ ░│ ░│ ░│ ░│ ░│ ░│ ░│   │
│  └──┴──┴──┴──┴──┴──┴──┴──┴──┴──┘   │
│                                     │
│  [Legend: ● active ● anode chg ...] │
│  ──────────────────────────────────  │
│  Selected: Cell 47                  │
│  Status: Active                     │
│  Last anode change: 18 May 2026     │
│  Next scheduled: 26 May 2026       │
│  Voltage: 4.21V  Amperage: 175kA   │
│  AlF₃ addition: On schedule        │
└─────────────────────────────────────┘
```

### 10.3 Implementation

- Each cell is a small square (24×24px on desktop, 18×18px on mobile)
- Cells arranged in a grid matching the physical potline layout
- Click a cell → detail panel appears below the grid (replaces the guest card area)
- Detail panel shows: cell ID, status, last/next anode change, voltage, amperage, AlF₃ status
- Pulsing animation on cells with active anode effects (CSS keyframe, red border pulse)
- Potline 2 cells shown as disabled/ghosted until 2027 restoration

### 10.4 Structural reuse from CalendarPanel

- **Keep:** The outer card container, header with title + period selector
- **Keep:** The tab-style filters (replace "1 Bed / 2 Beds / 3 Beds" with "All / Potline 1 / Potline 2")
- **Keep:** The "Full View" button at bottom
- **Replace:** Day headers → potline section headers
- **Replace:** Guest cards → cell squares in grid
- **Replace:** Room labels → potline labels
- **Keep:** The detail expansion pattern (clicking a room shows guests → clicking a cell shows details)

### 10.5 Dimensions

- **Desktop:** Fixed width right panel (310px → 340px to accommodate grid)
- **Mobile:** Full-width, stacked below charts (same as CalendarPanel behavior)

---

## 11. New components (not in Fixoria)

### 11.1 Anode lifecycle tracker (small panel)

A horizontal pipeline showing anode flow through production stages:

```
Green Carbon → Carbon Bake → Rodding → Cell Lines → Butt Recovery ↩
   1,240          890          320        In use        410
   blocks        blocks       anodes                   butts
```

**Implementation:** A simple horizontal `<div>` with five stage blocks, each showing count. Animated flow arrows between stages. Uses the production stage colors from the color system.

**Position:** Below the production chart, above the financial/alerts row.

### 11.2 KPI sparklines row

A row of mini sparklines (no axes, just trend lines) for key metrics:

```
┌────────────┐ ┌────────────┐ ┌────────────┐ ┌────────────┐
│ Anode effc │ │ AlF₃ cons  │ │ Butt recov │ │ Energy/MT  │
│    ~~~~~~  │ │   ~~~~~~   │ │   ~~~~~~   │ │   ~~~~~~   │
│  0.8/cell  │ │  12.4 kg   │ │   78.2%    │ │ 14.1 MWh   │
│    ▲ good  │ │   ▲ on tgt │ │   ▼ below  │ │   — stable │
└────────────┘ └────────────┘ └────────────┘ └────────────┘
```

**Implementation:** Tiny SVG paths (no Recharts overhead — just a `<polyline>` per sparkline). Reuse the StatCard outer shell.

**Position:** Between stat cards and production chart.

---

## 12. Layout architecture

### 12.1 Desktop layout (≥1080px) — matches Fixoria pattern

```
┌──────────┬──────────────────────────────────────────┬───────────────┐
│          │  Header (shift, clock, cell count)        │               │
│          ├──────────────────────────────────────────┤               │
│          │  [Stat] [Stat] [Stat] [Stat] [Stat] [St]│  Cell Status  │
│ Sidebar  │  ──────────────────────────────────────  │  Grid         │
│ (220px)  │  KPI Sparklines row                     │               │
│          │  ──────────────────────────────────────  │  (340px)      │
│          │  Production Chart (bar)                  │               │
│          │  ──────────────────────────────────────  │               │
│          │  Anode Lifecycle Tracker                 │               │
│          │  ──────────────────────────────────────  │               │
│          │  [Financial Panel]  [Alerts Feed]        │               │
└──────────┴──────────────────────────────────────────┴───────────────┘
```

This exactly mirrors Fixoria's desktop: sidebar left, main content center (scrollable), calendar panel right.

### 12.2 Tablet layout (768–1079px)

Same as Fixoria: sidebar stays, calendar/cell-grid drops below main content, everything stacks vertically.

### 12.3 Mobile layout (<768px)

Same as Fixoria: sidebar becomes overlay drawer, everything stacks single-column, stat cards go 2×3 grid.

---

## 13. Data layer changes

### 13.1 Constants to replace

| Fixoria constant | VALCO replacement | Notes |
|---|---|---|
| `occupancyData` (30 entries) | `productionData` (30 entries) | `{ day, pl1, pl2, target }` |
| `arrivalsData` (6 entries) | `alertsData` (6–10 entries) | Add `type`, `severity`, `source` fields |
| `platformData` (4 entries) | `departmentBudgetData` (8 entries) | One per VALCO department |
| Calendar days array | `cellStatusData` (200 entries) | `{ id, potline, status, voltage, amperage, lastAnodeChange, nextAnodeChange }` |

### 13.2 AnimNum changes

- Keep the easing function (cubic ease-out) — it works well
- Add `suffix` prop for units: `MT`, `%`, `cells`, `days`
- Add `decimals` prop: production values need 1 decimal, percentages need 1, cell counts need 0
- Add locale formatting for GH₵ (Ghanaian Cedi): `GH₵ 245,000,000`

### 13.3 Role-based data filtering

Add a `useRole` hook (or context) that determines which data subset each role sees:

```javascript
const ROLES = {
  EXECUTIVE: { level: 1, departments: 'all', showPlantWide: true },
  DIRECTOR_CARBON: { level: 2, departments: ['carbon'], showPlantWide: false },
  DIRECTOR_CELLLINES: { level: 2, departments: ['celllines'], showPlantWide: false },
  DIRECTOR_CASTHOUSE: { level: 2, departments: ['casthouse'], showPlantWide: false },
  DIRECTOR_FINANCE: { level: 2, departments: ['finance'], showPlantWide: false },
  DIRECTOR_HR: { level: 2, departments: ['hr'], showPlantWide: false },
  DIRECTOR_DEM: { level: 2, departments: ['dem'], showPlantWide: false },
  DIRECTOR_LOGISTICS: { level: 2, departments: ['logistics'], showPlantWide: false },
  DIRECTOR_TECHNICAL: { level: 2, departments: ['technical'], showPlantWide: false },
  SUPERVISOR: { level: 3, departments: 'assigned', showPlantWide: false },
  OPERATOR: { level: 4, departments: 'assigned', showPlantWide: false },
};
```

---

## 14. Icon system overhaul

### 14.1 Remove Fixoria icons

Delete the entire `iconMap` object (hand-drawn SVG icons for dashboard, calendar, door, users, star, file, tool, box, upload, settings, bell, help).

### 14.2 VALCO icon approach

Use Tabler Icons (already available in the artifact environment via the `ti` class system). Key icons needed:

```
Navigation:
  ti-layout-dashboard     Dashboard
  ti-flame                Carbon Operations
  ti-bolt                 Cell Lines (electricity)
  ti-droplet              Cast House (molten metal)
  ti-ship                 Docks & Shipping
  ti-tool                 Maintenance
  ti-building-factory     Engineering
  ti-chart-bar            Finance
  ti-users                HR
  ti-shield-check         Safety
  ti-flask                Technical / Lab
  ti-package              Warehouse
  ti-shopping-cart         Procurement

Status:
  ti-alert-triangle       Warning
  ti-alert-circle         Critical
  ti-circle-check         Normal / resolved
  ti-clock                Scheduled / pending

Actions:
  ti-search               Search
  ti-bell                 Notifications
  ti-settings             Settings
  ti-help-circle          Support
  ti-logout               Sign out
```

Since Tabler icons are loaded via CSS (`<i class="ti ti-flame"></i>`), we replace the SVG icon map with simple class references. This dramatically reduces code size.

---

## 15. Responsive breakpoints

**Keep the Fixoria breakpoint system** — it's well-designed:

```javascript
const BP = { mobile: 768, tablet: 1080 };
```

No changes needed. The 768/1080 split works for VALCO:
- **<768:** Shift operators on tablets/phones — stacked single-column, large touch targets
- **768–1079:** Supervisors on tablets — sidebar visible, content stacks
- **≥1080:** Directors and executives on desktop — full three-column layout

---

## 16. Animation and interaction changes

### 16.1 Keep from Fixoria
- Staggered card reveal (opacity + translateY with delay)
- AnimNum counter animation (cubic ease-out)
- Chart bar animation (Recharts `animationDuration` + `animationBegin`)
- Sidebar mobile drawer (translateX + backdrop)
- Progress bar width transitions (department budget bars)

### 16.2 Add for VALCO
- **Cell grid pulse:** CSS keyframe for cells with active anode effects (`@keyframes pulse { 0%,100% { box-shadow: 0 0 0 0 rgba(226,75,74,0.4) } 50% { box-shadow: 0 0 0 4px rgba(226,75,74,0) } }`)
- **Alert severity flash:** New critical alerts briefly flash their background color on arrival
- **Shift transition indicator:** Subtle background color shift at shift change boundaries

### 16.3 Remove from Fixoria
- Guest card hover transforms (not applicable)
- Calendar week navigation arrows (replaced by potline selector)

---

## 17. Implementation sequence

### Phase 1: Shell (structural rewrite)
1. Replace Fixoria color system with VALCO tokens
2. Replace typography (DM Sans → IBM Plex Sans/Mono)
3. Rewrite sidebar navigation tree
4. Update header with shift indicator, clock, cell count
5. Add role switcher component

### Phase 2: Stat cards
6. Add `unit`, `suffix`, `color` props to StatCard
7. Replace three hotel cards with six VALCO cards
8. Wire up data constants

### Phase 3: Charts
9. Replace occupancyData with productionData
10. Reconfigure OccupancyChart → ProductionChart (colors, legend, reference line)
11. Replace RevenueOverview → FinancialPanel (GH₵, departments)
12. Add KPI sparklines row (new component)

### Phase 4: Feeds and grids
13. Replace RecentArrivals → AlertsFeed (new data shape, severity indicators)
14. Replace CalendarPanel → CellStatusGrid (biggest single task)
15. Add anode lifecycle tracker

### Phase 5: Polish
16. Responsive testing across all three breakpoints
17. Role-based data switching
18. Animation timing adjustments
19. Final color and spacing audit

---

## 18. Files and dependencies

### Keep
- `react`, `useState`, `useEffect`, `useRef`, `useCallback`
- `recharts` (BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine)
- `useWindowSize` hook (unchanged)

### Add
- `AreaChart`, `Area`, `Line` from recharts (for cumulative view toggle)
- IBM Plex Sans + IBM Plex Mono Google Fonts import

### Remove
- DM Sans font import
- All Fixoria-specific data constants
- Hand-drawn SVG icon map (replaced by Tabler CSS classes)

---

## 19. Naming conventions

| Fixoria name | VALCO name |
|---|---|
| `FixoriaDashboard` | `ValcoDashboard` |
| `OccupancyChart` | `ProductionChart` |
| `RevenueOverview` | `FinancialPanel` |
| `RecentArrivals` | `AlertsFeed` |
| `CalendarPanel` | `CellStatusGrid` |
| `StatCard` | `StatCard` (keep — generic enough) |
| `Select` | `Select` (keep) |
| `AnimNum` | `AnimNum` (keep — add unit/suffix props) |
| `Sidebar` | `Sidebar` (keep — rewrite internals) |

---

## 20. Testing checklist

- [ ] All six stat cards render with correct data and animations
- [ ] Production chart shows 30 days of data with target reference line
- [ ] Financial panel shows 8 department budget bars with correct colors
- [ ] Alerts feed shows 6+ alerts with severity color coding and type icons
- [ ] Cell status grid renders 200 cells, 122 active, correct color coding
- [ ] Cell click shows detail panel with voltage/amperage/anode data
- [ ] Sidebar navigation reflects VALCO department structure
- [ ] Role switcher changes visible data across all components
- [ ] Mobile layout: sidebar drawer works, all components stack correctly
- [ ] Tablet layout: sidebar visible, cell grid drops below main content
- [ ] Desktop layout: three-column layout with cell grid on right
- [ ] All animations fire on load with correct stagger timing
- [ ] IBM Plex fonts load correctly (body + monospace numbers)
- [ ] Color tokens are consistent across all components
- [ ] GH₵ currency formatting works with AnimNum
- [ ] Anode lifecycle tracker shows stage counts
- [ ] KPI sparklines render as SVG polylines

---

*VALCO — Volta Aluminium Company Limited | Tema, Greater Accra Region, Ghana | May 2026*