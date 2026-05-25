import { useState, useEffect } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import { T } from "./tokens";
import { useWindowSize } from "./hooks/useWindowSize";
import { AnimNum } from "./shared/AnimNum";
import { Select } from "./shared/Select";
import { Sidebar } from "./components/Sidebar";

const BP = { mobile: 768, tablet: 1080 };

/* ── placeholder data (replaced in phases 2–4) ── */
const occupancyData = [
  { day: "01", av: 45, oc: 30, nr: -10 }, { day: "-", av: 40, oc: 25, nr: -8 },
  { day: "03", av: 55, oc: 35, nr: -15 }, { day: "-", av: 48, oc: 28, nr: -12 },
  { day: "-", av: 42, oc: 32, nr: -10 }, { day: "06", av: 70, oc: 50, nr: -25 },
  { day: "-", av: 60, oc: 40, nr: -20 }, { day: "-", av: 55, oc: 38, nr: -18 },
  { day: "09", av: 90, oc: 60, nr: -35 }, { day: "-", av: 80, oc: 55, nr: -30 },
  { day: "-", av: 75, oc: 50, nr: -28 }, { day: "12", av: 110, oc: 70, nr: -45 },
  { day: "-", av: 100, oc: 65, nr: -40 }, { day: "-", av: 95, oc: 62, nr: -38 },
  { day: "15", av: 160, oc: 100, nr: -70 }, { day: "-", av: 140, oc: 90, nr: -60 },
  { day: "-", av: 130, oc: 85, nr: -55 }, { day: "18", av: 200, oc: 120, nr: -90 },
  { day: "-", av: 180, oc: 110, nr: -80 }, { day: "-", av: 170, oc: 105, nr: -75 },
  { day: "21", av: 140, oc: 85, nr: -50 }, { day: "-", av: 130, oc: 80, nr: -45 },
  { day: "-", av: 125, oc: 78, nr: -42 }, { day: "24", av: 150, oc: 90, nr: -55 },
  { day: "-", av: 140, oc: 85, nr: -50 }, { day: "-", av: 135, oc: 82, nr: -48 },
  { day: "27", av: 100, oc: 65, nr: -35 }, { day: "-", av: 95, oc: 60, nr: -32 },
  { day: "-", av: 90, oc: 58, nr: -30 }, { day: "30", av: 70, oc: 45, nr: -20 },
];
const arrivalsData = [
  { id: "#105", name: "Marvin McKinney", time: "10 minutes ago", color: "#5B8C5A", initial: "M" },
  { id: "#105", name: "Albert Flores", time: "2 minutes ago", color: "#C4A67D", initial: "A" },
  { id: "#107", name: "Guy Hawkins", time: "2 hours ago", color: "#6BAF6B", initial: "G" },
  { id: "#108", name: "Brooklyn Simmons", time: "12 hours ago", color: "#9B6B9B", initial: "B" },
  { id: "#108", name: "Cody Fisher", time: "22 hours ago", color: "#C49070", initial: "C" },
  { id: "#108", name: "Darlene Robertson", time: "3 days ago", color: "#6B6BC4", initial: "D" },
];
const platformData = [
  { name: "Booking.com", pct: 90, color: T.celllines },
  { name: "Airbnb.com",  pct: 70, color: T.danger },
  { name: "Agoda.com",   pct: 50, color: T.safe },
  { name: "Hotels.com",  pct: 40, color: T.info },
];

/* ── Live clock ── */
function LiveClock() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const fmt = now.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })
    + ", " + now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }) + " GMT";
  return <span>{fmt}</span>;
}

/* ── Role switcher ── */
const ROLE_LABELS = ["Executive", "Director", "Supervisor", "Operator"];

function RoleSwitcher({ role, setRole, isMobile }) {
  return (
    <div style={{ display: "flex", gap: 3, background: T.subtleBg, borderRadius: 8, padding: 3, flexShrink: 0 }}>
      {ROLE_LABELS.map((r) => {
        const isA = r === role;
        return (
          <button
            key={r}
            onClick={() => setRole(r)}
            style={{
              padding: isMobile ? "4px 8px" : "5px 12px",
              borderRadius: 6, border: "none",
              background: isA ? T.primary : "transparent",
              color: isA ? "#fff" : T.textMuted,
              fontSize: isMobile ? 10 : 11.5, fontWeight: isA ? 600 : 400,
              cursor: "pointer", fontFamily: "inherit",
              transition: "all 0.15s",
              whiteSpace: "nowrap",
            }}
          >{r}</button>
        );
      })}
    </div>
  );
}

/* ── Placeholder stat card ── */
function StatCard({ title, value, subtitle, change, positive, delay = 0 }) {
  const [vis, setVis] = useState(false);
  useEffect(() => { const t = setTimeout(() => setVis(true), delay); return () => clearTimeout(t); }, [delay]);
  return (
    <div style={{
      flex: "1 1 0", minWidth: 0, background: T.surface, borderRadius: 12,
      border: `1px solid ${T.border}`, padding: "16px 18px",
      opacity: vis ? 1 : 0, transform: vis ? "translateY(0)" : "translateY(8px)",
      transition: "all 0.5s cubic-bezier(.16,1,.3,1)",
    }}>
      <div style={{ fontSize: 12, color: T.textMuted, marginBottom: 8 }}>{title}</div>
      <div style={{ fontSize: 30, fontWeight: 700, color: T.textPrimary, letterSpacing: -1, lineHeight: 1 }}>
        <AnimNum value={value} mono />
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 10, fontSize: 11, color: T.textMuted }}>
        <span>{subtitle}</span>
        <span style={{ color: positive ? T.safe : T.danger, fontWeight: 600, fontSize: 11 }}>
          <span style={{ fontSize: 8 }}>{positive ? "▲" : "▼"}</span>{change}
        </span>
      </div>
    </div>
  );
}

/* ── Placeholder chart ── */
function OccupancyChart({ isMobile }) {
  const [show, setShow] = useState(false);
  useEffect(() => { setTimeout(() => setShow(true), 300); }, []);
  return (
    <div style={{
      background: T.surface, borderRadius: 12, border: `1px solid ${T.border}`,
      padding: isMobile ? "14px 12px" : "18px 20px",
      opacity: show ? 1 : 0, transform: show ? "translateY(0)" : "translateY(10px)",
      transition: "all 0.6s cubic-bezier(.16,1,.3,1)",
    }}>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 14, flexWrap: "wrap", gap: 10 }}>
        <div>
          <div style={{ fontSize: 15, fontWeight: 600, color: T.textPrimary, marginBottom: 2 }}>Production Output</div>
          <div style={{ fontSize: 11, color: T.textMuted }}>Placeholder — replaced in Phase 3</div>
        </div>
        <div style={{ display: "flex", gap: 6 }}>
          <Select value="This Month" />
          <Select value="All Lines" />
        </div>
      </div>
      <div style={{ width: "100%", height: isMobile ? 200 : 250 }}>
        <ResponsiveContainer>
          <BarChart data={occupancyData} barGap={1} barCategoryGap="18%" margin={{ top: 5, right: 5, left: -10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={T.divider} vertical={false} />
            <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 10.5, fill: T.textMuted }} interval={0} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10.5, fill: T.textMuted }} domain={[-100, 200]} ticks={[-100, -50, 0, 50, 100, 200]} />
            <Tooltip cursor={{ fill: "rgba(0,0,0,0.02)" }} contentStyle={{ borderRadius: 8, border: `1px solid ${T.border}`, boxShadow: "0 4px 12px rgba(0,0,0,.06)", fontSize: 11 }} />
            <ReferenceLine y={0} stroke={T.border} />
            <Bar dataKey="av" name="Available" fill={T.celllines} radius={[2, 2, 0, 0]} animationDuration={900} animationBegin={200} />
            <Bar dataKey="oc" name="Occupied"  fill="#A8D5C8"     radius={[2, 2, 0, 0]} animationDuration={900} animationBegin={400} />
            <Bar dataKey="nr" name="Not Ready" fill={T.subtleBg}  radius={[0, 0, 2, 2]} animationDuration={900} animationBegin={600} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

/* ── Placeholder revenue ── */
function RevenueOverview({ isMobile }) {
  const [show, setShow] = useState(false);
  useEffect(() => { setTimeout(() => setShow(true), 500); }, []);
  return (
    <div style={{
      flex: "1 1 280px", minWidth: 0, background: T.surface, borderRadius: 12,
      border: `1px solid ${T.border}`, padding: isMobile ? "14px" : "18px 20px",
      opacity: show ? 1 : 0, transform: show ? "translateY(0)" : "translateY(10px)",
      transition: "all 0.6s cubic-bezier(.16,1,.3,1)",
    }}>
      <div style={{ fontSize: 15, fontWeight: 600, color: T.textPrimary, marginBottom: 2 }}>Financial Overview</div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16, flexWrap: "wrap", gap: 8 }}>
        <div>
          <div style={{ fontSize: 10.5, color: T.textMuted, marginBottom: 2 }}>Budget Utilized</div>
          <div style={{ fontSize: 24, fontWeight: 700, color: T.textPrimary, letterSpacing: -0.5, fontFamily: "'IBM Plex Mono', monospace" }}>
            <AnimNum value={245000000} prefix="GH₵ " duration={1400} mono />
          </div>
        </div>
        <Select value="This Quarter" />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {platformData.map((p, i) => (
          <div key={p.name} style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 12, color: T.textSecondary, width: 100, flexShrink: 0 }}>{p.name}</span>
            <div style={{ flex: 1, height: 7, borderRadius: 4, background: T.subtleBg, overflow: "hidden" }}>
              <div style={{ width: show ? `${p.pct}%` : "0%", height: "100%", borderRadius: 4, background: p.color, transition: `width 1s cubic-bezier(.16,1,.3,1) ${i * 0.12 + 0.3}s` }} />
            </div>
            <span style={{ fontSize: 12, color: T.textSecondary, width: 30, textAlign: "right" }}>{p.pct}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Placeholder arrivals ── */
function RecentArrivals({ isMobile }) {
  const [show, setShow] = useState(false);
  useEffect(() => { setTimeout(() => setShow(true), 600); }, []);
  return (
    <div style={{
      flex: "1 1 310px", minWidth: 0, background: T.surface, borderRadius: 12,
      border: `1px solid ${T.border}`, padding: isMobile ? "14px 12px" : "18px 20px",
      opacity: show ? 1 : 0, transform: show ? "translateY(0)" : "translateY(10px)",
      transition: "all 0.6s cubic-bezier(.16,1,.3,1)", overflow: "hidden",
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <div style={{ fontSize: 15, fontWeight: 600, color: T.textPrimary }}>Recent Activity</div>
        <span style={{ fontSize: 12, color: T.primary, cursor: "pointer", fontWeight: 500 }}>View All</span>
      </div>
      <div style={{ fontSize: 11, color: T.textMuted, marginBottom: 10 }}>Placeholder — replaced by AlertsFeed in Phase 3</div>
      {arrivalsData.map((r, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: i < arrivalsData.length - 1 ? `1px solid ${T.divider}` : "none" }}>
          <div style={{ width: 26, height: 26, borderRadius: "50%", background: r.color, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10.5, fontWeight: 600, flexShrink: 0 }}>{r.initial}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 12.5, color: T.textPrimary, fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{r.name}</div>
            <div style={{ fontSize: 11, color: T.textMuted }}>{r.time}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ── Placeholder calendar ── */
function CalendarPlaceholder({ isMobile }) {
  const [show, setShow] = useState(false);
  useEffect(() => { setTimeout(() => setShow(true), 350); }, []);
  return (
    <div style={{
      background: T.surface, borderRadius: 12, border: `1px solid ${T.border}`,
      padding: "16px",
      width: isMobile ? "100%" : 340, minWidth: isMobile ? "unset" : 340,
      opacity: show ? 1 : 0, transform: show ? "translateY(0)" : "translateY(10px)",
      transition: "all 0.6s cubic-bezier(.16,1,.3,1)",
    }}>
      <div style={{ fontSize: 15, fontWeight: 600, color: T.textPrimary, marginBottom: 6 }}>Cell Status Grid</div>
      <div style={{ fontSize: 11, color: T.textMuted, marginBottom: 16 }}>Placeholder — replaced by CellStatusGrid in Phase 4</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(10, 1fr)", gap: 4 }}>
        {Array.from({ length: 122 }, (_, i) => (
          <div key={i} style={{ width: "100%", aspectRatio: "1", borderRadius: 3, background: T.celllines, opacity: 0.6 + Math.random() * 0.4 }} />
        ))}
        {Array.from({ length: 78 }, (_, i) => (
          <div key={i + 122} style={{ width: "100%", aspectRatio: "1", borderRadius: 3, background: T.subtleBg }} />
        ))}
      </div>
      <div style={{ marginTop: 12, fontSize: 11, color: T.textMuted, display: "flex", gap: 12 }}>
        <span><span style={{ display: "inline-block", width: 8, height: 8, borderRadius: 2, background: T.celllines, marginRight: 4 }} />122 active</span>
        <span><span style={{ display: "inline-block", width: 8, height: 8, borderRadius: 2, background: T.subtleBg, border: `1px solid ${T.border}`, marginRight: 4 }} />78 inactive</span>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   MAIN: ValcoDashboard
   ══════════════════════════════════════════ */
export default function ValcoDashboard() {
  const { w } = useWindowSize();
  const isMobile  = w < BP.mobile;
  const isTablet  = w >= BP.mobile && w < BP.tablet;
  const isDesktop = w >= BP.tablet;
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [role, setRole] = useState("Executive");

  const statLayout = isMobile
    ? { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }
    : { display: "flex", gap: 12 };

  const bottomRowStyle = isMobile
    ? { display: "flex", flexDirection: "column", gap: 12 }
    : { display: "flex", gap: 14, flexWrap: "wrap" };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@500;600;700&display=swap');
        *, *::before, *::after { margin:0; padding:0; box-sizing:border-box; }
        html, body, #root { height:100%; width:100%; }
        * { scrollbar-width: none !important; -ms-overflow-style: none !important; }
        *::-webkit-scrollbar { display: none !important; width: 0 !important; height: 0 !important; }
        .main-scroll { scrollbar-width: thin !important; scrollbar-color: #D1D4DA transparent !important; }
        .main-scroll::-webkit-scrollbar { display: block !important; width: 5px !important; }
        .main-scroll::-webkit-scrollbar-track { background: transparent !important; }
        .main-scroll::-webkit-scrollbar-thumb { background: #D1D4DA !important; border-radius: 4px !important; }
        .main-scroll::-webkit-scrollbar-thumb:hover { background: #9CA3AF !important; }
        .hide-scrollbar { overflow-y: auto; }
        .hamburger-btn {
          width: 36px; height: 36px; border-radius: 8px;
          border: 1px solid #D1D4DA; background: #fff;
          cursor: pointer; display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
      `}</style>

      <div style={{
        fontFamily: "'IBM Plex Sans', -apple-system, BlinkMacSystemFont, sans-serif",
        width: "100%", height: "100vh",
        display: "flex", alignItems: "center", justifyContent: "center",
        background: isMobile ? T.bgFrame : T.bgOuter,
        padding: isMobile ? 0 : isTablet ? 10 : 18,
      }}>
        <div style={{
          width: "100%", maxWidth: 1440,
          height: isMobile ? "100vh" : `calc(100vh - ${isTablet ? 20 : 36}px)`,
          background: T.bgFrame,
          borderRadius: isMobile ? 0 : 20,
          overflow: "hidden", display: "flex", flexDirection: "row",
          boxShadow: isMobile ? "none" : "0 8px 40px rgba(0,0,0,0.08), 0 1px 3px rgba(0,0,0,0.04)",
        }}>

          {/* Sidebar */}
          {isMobile ? (
            <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} isMobile={true} />
          ) : (
            <div style={{ width: 220, minWidth: 220, height: "100%", flexShrink: 0 }}>
              <Sidebar open={true} onClose={() => {}} isMobile={false} />
            </div>
          )}

          {/* Main scroll area */}
          <div className="main-scroll" style={{ flex: 1, overflowY: "auto", overflowX: "hidden" }}>
            <div style={{
              padding: isMobile ? "16px 14px 24px" : isTablet ? "20px 18px 28px" : "22px 22px 28px 26px",
              display: "flex", flexDirection: "column", gap: 14, minHeight: "100%",
            }}>

              {/* Header */}
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {/* Title row */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    {isMobile && (
                      <button className="hamburger-btn" onClick={() => setSidebarOpen(true)}>
                        <svg width="18" height="18" fill="none" stroke={T.textSecondary} strokeWidth="1.8" strokeLinecap="round"><path d="M3 5h12M3 9h12M3 13h12"/></svg>
                      </button>
                    )}
                    <h1 style={{ fontSize: isMobile ? 22 : 26, fontWeight: 700, color: T.textPrimary, letterSpacing: -0.5 }}>Dashboard</h1>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                    {/* Search */}
                    <div style={{
                      display: "flex", alignItems: "center", gap: 8,
                      padding: "7px 12px", borderRadius: 8,
                      border: `1px solid ${T.borderInput}`, background: T.surface,
                      fontSize: 12.5, color: T.textMuted, cursor: "pointer",
                      minWidth: isMobile ? "unset" : 160,
                    }}>
                      <svg width="14" height="14" fill="none" stroke={T.textMuted} strokeWidth="1.5" strokeLinecap="round"><circle cx="6" cy="6" r="4.5"/><path d="M13 13l-3-3"/></svg>
                      {!isMobile && <>Search...</>}
                      {!isMobile && <span style={{ marginLeft: "auto", fontSize: 10.5, padding: "1px 5px", borderRadius: 4, border: `1px solid ${T.border}`, color: T.textFaint, fontWeight: 500 }}>⌘F</span>}
                    </div>
                    {/* Role switcher */}
                    <RoleSwitcher role={role} setRole={setRole} isMobile={isMobile} />
                  </div>
                </div>

                {/* Sub-row: shift / clock / cell count */}
                <div style={{
                  display: "flex", gap: 14, alignItems: "center",
                  fontSize: 12, color: T.textMuted,
                  paddingBottom: 8, borderBottom: `1px solid ${T.divider}`,
                  flexWrap: "wrap",
                }}>
                  <span>Shift: <b style={{ color: T.textPrimary, fontFamily: "'IBM Plex Mono', monospace" }}>B</b></span>
                  <span style={{ color: T.borderInput }}>│</span>
                  <LiveClock />
                  <span style={{ color: T.borderInput }}>│</span>
                  <span><b style={{ color: T.primary, fontFamily: "'IBM Plex Mono', monospace" }}>122</b> / 200 cells active</span>
                </div>
              </div>

              {/* Content layout */}
              {isDesktop ? (
                <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                  <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14, minWidth: 0 }}>
                    <div style={{ display: "flex", gap: 12 }}>
                      <StatCard title="Total Booking" value={12120} subtitle="Last 365 days" change="+10%" positive delay={0} />
                      <StatCard title="Check In"      value={6190}  subtitle="Last 365 days" change="+16%" positive delay={100} />
                      <StatCard title="Check Out"     value={4896}  subtitle="Last 365 days" change="-15%" positive={false} delay={200} />
                    </div>
                    <OccupancyChart isMobile={false} />
                    <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
                      <RevenueOverview isMobile={false} />
                      <RecentArrivals isMobile={false} />
                    </div>
                  </div>
                  <CalendarPlaceholder isMobile={false} />
                </div>
              ) : (
                <>
                  <div style={statLayout}>
                    <StatCard title="Total Booking" value={12120} subtitle="Last 365 days" change="+10%" positive delay={0} />
                    <StatCard title="Check In"      value={6190}  subtitle="Last 365 days" change="+16%" positive delay={100} />
                    <StatCard title="Check Out"     value={4896}  subtitle="Last 365 days" change="-15%" positive={false} delay={200} />
                  </div>
                  <OccupancyChart isMobile={isMobile} />
                  <div style={bottomRowStyle}>
                    <RevenueOverview isMobile={isMobile} />
                    <RecentArrivals isMobile={isMobile} />
                  </div>
                  <CalendarPlaceholder isMobile={true} />
                </>
              )}
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
