# Fixoria Dashboard UI Guide

You are working on the **Fixoria Hotel Dashboard** — a React + Vite app whose entire UI lives in `src/App.jsx`.

**Before writing a single line of UI code, read `src/App.jsx` in full.** Every reusable component, every color value, every spacing decision is already established there. Your job is to extend it — not reinvent it.

---

## Stack & Constraints

- **React 18** with hooks only (`useState`, `useEffect`, `useRef`, `useCallback`)
- **recharts** for all charts — no other charting library
- **Inline styles only** — no CSS files, no CSS modules, no Tailwind, no styled-components
- The single `<style>` JSX block inside `FixoriaDashboard` is the only place for global/selector-based CSS
- **No external icon libraries** — all icons are inline SVGs with these defaults: `width/height="18"`, `fill="none"`, `stroke="currentColor"`, `strokeWidth="1.5"`, `strokeLinecap="round"`, `strokeLinejoin="round"`
- Font: `'DM Sans'` via Google Fonts `@import` inside the `<style>` block — do not introduce any other font
- **No new npm packages** without explicit user approval

---

## Existing Components — Reuse, Don't Recreate

These are already defined in `src/App.jsx`. Always reuse them:

| Component | What it does |
|---|---|
| `<AnimNum value={n} prefix="$" duration={1200} />` | Animated counting number with cubic ease-out |
| `<Select value="Label" />` | Styled dropdown pill (not a native `<select>`) |
| `<StatCard title pct value subtitle change positive delay />` | KPI card with fade-in and AnimNum |
| `<OccupancyChart isMobile />` | Recharts bar chart panel |
| `<RevenueOverview isMobile />` | Revenue totals + animated platform bars |
| `<RecentArrivals isMobile />` | Guest arrival list |
| `<CalendarPanel isMobile />` | Weekly room/guest calendar |
| `<Sidebar open onClose isMobile />` | Nav sidebar (static desktop, drawer mobile) |
| `useWindowSize()` | Returns `{ w, h }` — use this for breakpoints |
| `iconMap` | Object of named inline SVGs — add new icons here |

**If you need a new reusable sub-element** (e.g. a new tag type, a new list row), define it as a named function inside `src/App.jsx` following the same patterns below.

---

## Color Palette

| Token | Value | Usage |
|---|---|---|
| Background outer | `#E8E5DE` | Page bg (desktop/tablet) |
| Background frame | `#F4F2EE` | App frame + content area |
| Sidebar bg | `#FAFAF8` | Sidebar |
| Card bg | `#fff` | All cards, inputs, buttons |
| Card border | `#EEEDEA` | Card `border` |
| Input/button border | `#DEDBD5` | Selects, icon buttons |
| Divider | `#F0EFEB` | Row separators inside cards |
| Hover bg | `#F8F7F5` | Button/row hover state |
| Subtle bg | `#F0EDE7` | Progress bar track, active nav bg |
| Text primary | `#1A1A1A` | Headings, stat values |
| Text secondary | `#5A5A5A` | Nav labels, body |
| Text muted | `#A0A0A0` / `#8A8A8A` | Subtitles, timestamps |
| Text faint | `#B0B0B0` / `#BBB` / `#CCC` | Placeholders, inactive |
| Brand green | `#4A7C59` | Logo, positive change, today badge |
| Positive | `#4A7C59` | Up arrows, positive % |
| Negative | `#C75050` | Down arrows, negative % |
| Notification red | `#E8453C` | Badge dot |
| Chart available | `#A8C5A8` | Bar — available rooms |
| Chart occupied | `#4A6B4A` | Bar — occupied rooms |
| Chart not-ready | `#C8C8C5` | Bar — not-ready rooms |
| Platform 1–4 | `#4A7C3F` `#D45454` `#8DB83E` `#5B5BC0` | Revenue bars |

**Guest/avatar colors** (muted, distinct): `#5B8C5A` `#C4A67D` `#6BAF6B` `#9B6B9B` `#C49070` `#6B6BC4` `#B07070` `#C4A882` `#C4B882` `#8B7B6B`. Never use brand green for guest avatars.

---

## Typography Scale

```js
// Page title
{ fontSize: 26, fontWeight: 700, color: "#1A1A1A", letterSpacing: -0.5 }

// Card / panel title
{ fontSize: 15, fontWeight: 600, color: "#1A1A1A" }

// Large stat value (use AnimNum inside)
{ fontSize: 30, fontWeight: 700, color: "#1A1A1A", letterSpacing: -1, lineHeight: 1 }

// Medium stat value
{ fontSize: 24, fontWeight: 700, color: "#1A1A1A", letterSpacing: -0.5 }

// Sub-stat value (Revenue breakdown)
{ fontSize: 16, fontWeight: 700, color: "#1A1A1A" }

// Body / nav items
{ fontSize: 13, color: "#5A5A5A" }

// Card labels
{ fontSize: 12, color: "#8A8A8A" }

// Small / timestamps
{ fontSize: 11, color: "#A5A5A5" }

// Micro / badges
{ fontSize: 10.5, color: "#A0A0A0" }

// Sidebar section headers
{ fontSize: 10, fontWeight: 600, letterSpacing: 1.2, color: "#A8A8A8", textTransform: "uppercase" }

// Always set fontFamily: "inherit" on every <button>
```

---

## Spacing & Shape

| Element | Value |
|---|---|
| Card border-radius | `12` |
| Button / input border-radius | `7` or `8` |
| Tag / pill border-radius | `8` |
| Avatar border-radius | `"50%"` |
| Pill / tab border-radius | `20` |
| Gap between cards | `14` |
| Gap between inline elements | `8`–`10` |
| Card padding (desktop) | `"18px 20px"` or `"16px 18px"` |
| Card padding (mobile) | `"14px 12px"` or `"14px 14px"` |
| Nav item margin-bottom | `1` |

---

## Responsive Breakpoints

```js
const BP = { mobile: 768, tablet: 1080 };
// isMobile  = w < 768
// isTablet  = w >= 768 && w < 1080
// isDesktop = w >= 1080
```

- Use the **existing** `useWindowSize()` hook — never add a new one
- Derive `isMobile`, `isTablet`, `isDesktop` in `FixoriaDashboard` and pass `isMobile` as a prop
- **Mobile**: cards stack vertically, sidebar is a drawer, padding shrinks, calendar goes full-width at bottom
- **Desktop**: calendar is a fixed `310px` right column, stats are a horizontal row, main+calendar are side-by-side flex

---

## Animation Conventions

**Every new card/panel must fade + slide in on mount:**

```js
const [show, setShow] = useState(false);
useEffect(() => { setTimeout(() => setShow(true), DELAY_MS); }, []);

// On the root div of the component:
style={{
  opacity: show ? 1 : 0,
  transform: show ? "translateY(0)" : "translateY(10px)",
  transition: "all 0.6s cubic-bezier(.16,1,.3,1)",
}}
```

**Stagger delays across sibling panels** (pick the next unused slot):
`0ms → 100ms → 200ms → 300ms → 350ms → 500ms → 600ms`

**Animated numbers**: always use `<AnimNum>` — never render a raw stat number that could count up.

**Stat card fade-in** uses a slightly different pattern (via `delay` prop + `setTimeout`):
```js
const [vis, setVis] = useState(false);
useEffect(() => { const t = setTimeout(() => setVis(true), delay); return () => clearTimeout(t); }, [delay]);
style={{ opacity: vis ? 1 : 0, transform: vis ? "translateY(0)" : "translateY(8px)", transition: "all 0.5s cubic-bezier(.16,1,.3,1)" }}
```

---

## Card / Panel Pattern

```js
<div style={{
  background: "#fff",
  borderRadius: 12,
  border: "1px solid #EEEDEA",
  padding: isMobile ? "14px 12px" : "18px 20px",
  // + opacity/transform animation
}}>
  {/* Header row */}
  <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 14, flexWrap: "wrap", gap: 10 }}>
    <div style={{ fontSize: 15, fontWeight: 600, color: "#1A1A1A" }}>Title</div>
    <div style={{ display: "flex", gap: 6 }}>
      <Select value="Filter" />
      {/* icon button if needed */}
    </div>
  </div>
  {/* content */}
</div>
```

---

## Button Patterns

**Icon-only button:**
```js
<button style={{
  width: 32, height: 32, borderRadius: 7,
  border: "1px solid #DEDBD5", background: "#fff",
  cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
  flexShrink: 0, fontFamily: "inherit",
}}>
  {/* inline SVG */}
</button>
```

**Text / action button (with hover):**
```js
<button
  style={{
    padding: "10px 14px", borderRadius: 8, border: "1px solid #DEDBD5",
    background: "#fff", fontSize: 13, fontWeight: 500, color: "#333",
    cursor: "pointer", fontFamily: "inherit", transition: "background .12s",
  }}
  onMouseEnter={e => e.currentTarget.style.background = "#F8F7F5"}
  onMouseLeave={e => e.currentTarget.style.background = "#fff"}
>Label</button>
```

**Nav item button (sidebar):**
```js
<button style={{
  display: "flex", alignItems: "center", gap: 9, width: "100%",
  padding: "7px 10px", borderRadius: 8,
  border: isActive ? "1px solid #E0DDD6" : "1px solid transparent",
  background: isActive ? "#F0EDE7" : "transparent",
  color: isActive ? "#1A1A1A" : "#5A5A5A",
  fontSize: 13, fontWeight: isActive ? 600 : 400,
  cursor: "pointer", fontFamily: "inherit", textAlign: "left",
  transition: "all 0.15s", marginBottom: 1,
}}>
```

**Dashed "add" placeholder button (PlusBtn):**
```js
<div style={{
  width: "100%", minHeight: 42, borderRadius: 8,
  border: "1.5px dashed #D0CEC8",
  display: "flex", alignItems: "center", justifyContent: "center",
  cursor: "pointer", color: "#B0AEA6",
}}>
  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
    <path d="M7 2v10M2 7h10"/>
  </svg>
</div>
```

---

## Avatar / Initial Badge

```js
// Large (sidebar profile): width/height 34, fontSize 11
// Medium (arrivals list): width/height 26, fontSize 10.5
// Small (calendar guest tag): width/height 22, fontSize 9.5

<div style={{
  width: 26, height: 26, borderRadius: "50%",
  background: GUEST_COLOR, color: "#fff",
  display: "flex", alignItems: "center", justifyContent: "center",
  fontSize: 10.5, fontWeight: 600, flexShrink: 0,
}}>
  {initial}
</div>
```

---

## Notification Badge

```js
// Absolute-positioned red dot over an icon:
<span style={{
  position: "absolute", left: 22, top: 3,
  width: 16, height: 16, borderRadius: "50%",
  background: "#E8453C", color: "#fff",
  fontSize: 9, fontWeight: 700,
  display: "flex", alignItems: "center", justifyContent: "center",
}}>
  5
</span>
// Parent button must have position: "relative"
```

---

## Guest Tag (Calendar)

```js
<div style={{
  display: "flex", alignItems: "center", gap: 6,
  background: `${color}15`,          // 15 = ~8% opacity hex
  border: `1px solid ${color}28`,    // 28 = ~16% opacity hex
  borderRadius: 8, padding: "5px 8px",
  cursor: "pointer", minWidth: 0,
  transition: "transform .12s, box-shadow .12s",
}}>
  {/* avatar */}
  <div style={{ flex: 1, minWidth: 0 }}>
    <div style={{ fontSize: 10.5, fontWeight: 600, color: "#333", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{name}</div>
    <div style={{ fontSize: 8.5, color: "#999", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{info}</div>
  </div>
  {extra && <span style={{ fontSize: 8.5, color: "#AAA", flexShrink: 0, whiteSpace: "nowrap" }}>{extra}</span>}
</div>
```

---

## Section Labels (Calendar)

**Room label** (centered, muted):
```js
<div style={{ fontSize: 10.5, fontWeight: 500, color: "#999", textAlign: "center", margin: "10px 0 5px" }}>Room #100</div>
```

**Group label** (spaced caps, very faint):
```js
<div style={{ textAlign: "center", fontSize: 8.5, letterSpacing: 4, color: "#CCC", fontWeight: 500, marginTop: 4, marginBottom: 2 }}>F A M I L Y</div>
```

---

## Adding Icons to `iconMap`

`iconMap` is a plain object at the top of `src/App.jsx`. Add new icons there — never inline an SVG outside of `iconMap` for nav/UI icons:

```js
const iconMap = {
  // existing keys...
  myNewIcon: <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    {/* paths */}
  </svg>,
};
```

Reference it as `{iconMap.myNewIcon}`.

---

## Chart Conventions (recharts)

```js
<div style={{ width: "100%", height: isMobile ? 200 : 250 }}>
  <ResponsiveContainer>
    <BarChart data={data} barGap={1} barCategoryGap="18%" margin={{ top: 5, right: 5, left: -10, bottom: 0 }}>
      <CartesianGrid strokeDasharray="3 3" stroke="#F0F0EE" vertical={false} />
      <XAxis dataKey="key" axisLine={false} tickLine={false} tick={{ fontSize: 10.5, fill: "#AAA" }} />
      <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10.5, fill: "#AAA" }} />
      <Tooltip
        cursor={{ fill: "rgba(0,0,0,0.02)" }}
        contentStyle={{ borderRadius: 8, border: "1px solid #eee", boxShadow: "0 4px 12px rgba(0,0,0,.06)", fontSize: 11 }}
      />
      <ReferenceLine y={0} stroke="#E0E0DD" />
      <Bar dataKey="val" fill="#A8C5A8" radius={[2, 2, 0, 0]} animationDuration={900} animationBegin={200} />
    </BarChart>
  </ResponsiveContainer>
</div>
```

- Negative bars: `radius={[0, 0, 2, 2]}`
- Stagger `animationBegin`: +200ms per series (200, 400, 600…)

---

## Progress Bar (animated)

```js
<div style={{ display: "flex", alignItems: "center", gap: 8 }}>
  <span style={{ fontSize: 12, color: "#666", width: 85, flexShrink: 0 }}>{label}</span>
  <div style={{ flex: 1, height: 7, borderRadius: 4, background: "#F0EDE7", overflow: "hidden" }}>
    <div style={{
      width: show ? `${pct}%` : "0%", height: "100%",
      borderRadius: 4, background: color,
      transition: `width 1s cubic-bezier(.16,1,.3,1) ${index * 0.12 + 0.3}s`,
    }} />
  </div>
  <span style={{ fontSize: 12, color: "#666", width: 30, textAlign: "right" }}>{pct}%</span>
</div>
```

Always animate `0% → pct` on mount via `show` state.

---

## State Management

- **Local state only** (`useState`) — no Context, no Redux, no Zustand
- Each component manages its own `show` / `vis` animation state
- Data arrays (`occupancyData`, `arrivalsData`, `platformData`) are module-level constants
- If new data is needed, add it as a module-level constant in the same style

---

## Hover & Interaction Patterns

- **Button hover**: use `onMouseEnter` / `onMouseLeave` to toggle `background` inline — `#F8F7F5` on hover, `#fff` on leave
- **Row hover** (list items): `transition: "background .12s"` on the row div; apply `#FAFAF8` on hover via `onMouseEnter`
- **Cursor**: always `cursor: "pointer"` on interactive elements
- **Text overflow** in constrained widths: always set `whiteSpace: "nowrap"`, `overflow: "hidden"`, `textOverflow: "ellipsis"` together
- **`userSelect: "none"`** on any div styled to look like a button/select but isn't a `<button>`
- **`flexShrink: 0`** on icons and avatars inside flex rows

---

## Scrollbar

The global `<style>` block hides all scrollbars site-wide. Only `.main-scroll` has a visible thin scrollbar (5px, thumb `#D8D5CE`). Never add `overflow: auto/scroll` to a container without also adding `className="hide-scrollbar"` (or accepting the global hidden behavior). Never create a new scroll container.

---

## Allowed `className` Values

Only these class names exist in the global `<style>` block — use no others:

| Class | Purpose |
|---|---|
| `main-scroll` | Main content scroll area |
| `sidebar-aside` | Sidebar `<aside>` element |
| `hide-scrollbar` | Sidebar nav inner scroll |
| `hamburger-btn` | Mobile hamburger trigger |
| `stat-card` | KPI card (for potential CSS targeting) |
| `calendar-panel` | Calendar container |

---

## Do Not

- Do not use any CSS framework, utility library, or CSS-in-JS solution
- Do not add npm packages without user approval
- Do not use `className` for anything not in the table above
- Do not introduce new fonts or Google Font imports
- Do not use `position: absolute` for layout — only for overlapping badges
- Do not create separate `.css` or `.module.css` files
- Do not split into multiple files unless the user explicitly asks
- Do not recreate components that already exist — reuse them
- Do not render raw stat numbers — always use `<AnimNum>`
- Do not forget `fontFamily: "inherit"` on every `<button>`
- Do not add scrollbars to new containers
