import { useState } from "react";
import { T } from "../tokens";
import { iconMap } from "../shared/iconMap.jsx";

const sections = [
  { label: "OVERVIEW", items: [
    { name: "Dashboard", icon: "dashboard" },
  ]},
  { label: "PRODUCTION", items: [
    { name: "Carbon Operations", icon: "flame", dd: true },
    { name: "Cell Lines",        icon: "bolt",  dd: true },
    { name: "Cast House",        icon: "droplet", dd: true },
    { name: "Metal Accounting",  icon: "chart" },
  ]},
  { label: "LOGISTICS & SUPPLY", items: [
    { name: "Procurement",         icon: "cart",    dd: true },
    { name: "Warehouse & Inventory", icon: "package" },
    { name: "Docks & Shipping",    icon: "ship" },
  ]},
  { label: "MAINTENANCE", items: [
    { name: "Work Orders",          icon: "tool" },
    { name: "Preventive Maintenance", icon: "tool" },
    { name: "Equipment Registry",   icon: "building" },
    { name: "Engineering Projects", icon: "building" },
  ]},
  { label: "FINANCE", items: [
    { name: "Budget & Planning",    icon: "chart" },
    { name: "Financial Accounting", icon: "file" },
    { name: "Approvals",            icon: "circle-check" },
    { name: "Payroll",              icon: "users" },
  ]},
  { label: "PEOPLE & SAFETY", items: [
    { name: "Human Resources", icon: "users", dd: true },
    { name: "Medical Services", icon: "alert-circle" },
    { name: "Safety & Health",  icon: "shield" },
    { name: "Plant Security",   icon: "shield" },
  ]},
  { label: "TECHNICAL & QUALITY", items: [
    { name: "Chemical Laboratory", icon: "flask" },
    { name: "Quality (ISO 9001)",  icon: "circle-check" },
    { name: "Environmental",       icon: "droplet" },
    { name: "KPI Reporting",       icon: "chart" },
  ]},
  { label: "SYSTEM", items: [
    { name: "Settings", icon: "settings" },
    { name: "Admin",    icon: "tool" },
  ]},
];

export function Sidebar({ open, onClose, isMobile }) {
  const [active, setActive] = useState("Dashboard");

  const content = (
    <aside style={{
      width: "100%", height: "100%",
      background: T.bgSidebar,
      display: "flex", flexDirection: "column",
      borderRight: `1px solid ${T.border}`,
      fontFamily: "inherit", fontSize: 13,
    }}>
      {/* Branding */}
      <div style={{ padding: "20px 18px 10px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
          <div style={{
            width: 28, height: 28, borderRadius: 7,
            background: T.primary,
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "#fff", fontSize: 13, fontWeight: 700, letterSpacing: -0.5,
          }}>V</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 15, color: T.textPrimary, letterSpacing: -0.3, lineHeight: 1.2 }}>VALCO</div>
            <div style={{ fontSize: 10, color: T.textMuted, letterSpacing: 0.2 }}>Tema, Ghana</div>
          </div>
        </div>
        {isMobile ? (
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", padding: 4, color: T.textMuted, display: "flex", fontFamily: "inherit" }}>
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 4l10 10M14 4L4 14"/></svg>
          </button>
        ) : (
          <div style={{ width: 24, height: 24, borderRadius: 6, border: `1px solid ${T.border}`, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
            <svg width="12" height="12" fill="none" stroke={T.textMuted} strokeWidth="1.5"><rect x="1" y="1" width="4" height="10" rx="1"/><rect x="7" y="1" width="4" height="10" rx="1"/></svg>
          </div>
        )}
      </div>

      {/* Nav */}
      <div style={{ flex: 1, overflowY: "auto", padding: "0 10px" }} className="hide-scrollbar">
        {sections.map((sec, si) => (
          <div key={si}>
            <div style={{
              padding: "14px 8px 6px",
              fontSize: 10, fontWeight: 600, letterSpacing: 1.2,
              color: T.textMuted, textTransform: "uppercase",
              display: "flex", alignItems: "center", justifyContent: "space-between",
            }}>
              {sec.label}
              <span style={{ color: T.textFaint, fontSize: 14, lineHeight: 1, cursor: "pointer" }}>—</span>
            </div>
            {sec.items.map((item) => {
              const isA = active === item.name;
              return (
                <button
                  key={item.name}
                  onClick={() => { setActive(item.name); if (isMobile) onClose(); }}
                  style={{
                    display: "flex", alignItems: "center", gap: 9, width: "100%",
                    padding: "7px 10px", borderRadius: 8,
                    border: isA ? `1px solid ${T.border}` : "1px solid transparent",
                    background: isA ? T.subtleBg : "transparent",
                    color: isA ? T.textPrimary : T.textSecondary,
                    fontSize: 13, fontWeight: isA ? 600 : 400,
                    cursor: "pointer", fontFamily: "inherit", textAlign: "left",
                    transition: "all 0.15s", marginBottom: 1,
                  }}
                >
                  <span style={{ display: "flex", opacity: 0.55, flexShrink: 0 }}>{iconMap[item.icon]}</span>
                  <span style={{ flex: 1 }}>{item.name}</span>
                  {item.dd && (
                    <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M2 4l4 4 4-4"/></svg>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {/* Bottom links */}
      <div style={{ padding: "0 10px 6px" }}>
        <button style={{ display: "flex", alignItems: "center", gap: 9, width: "100%", padding: "7px 10px", borderRadius: 8, border: "none", background: "transparent", color: T.textSecondary, fontSize: 13, cursor: "pointer", fontFamily: "inherit", textAlign: "left", position: "relative" }}>
          <span style={{ display: "flex", opacity: 0.55 }}>{iconMap.bell}</span>
          Notifications
          <span style={{ position: "absolute", left: 22, top: 3, width: 16, height: 16, borderRadius: "50%", background: T.danger, color: "#fff", fontSize: 9, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>5</span>
        </button>
        <button style={{ display: "flex", alignItems: "center", gap: 9, width: "100%", padding: "7px 10px", borderRadius: 8, border: "none", background: "transparent", color: T.textSecondary, fontSize: 13, cursor: "pointer", fontFamily: "inherit", textAlign: "left" }}>
          <span style={{ display: "flex", opacity: 0.55 }}>{iconMap.help}</span>
          Support
        </button>
      </div>

      {/* Profile */}
      <div style={{ padding: "12px 16px", borderTop: `1px solid ${T.border}`, display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ width: 34, height: 34, borderRadius: "50%", background: `linear-gradient(135deg, ${T.primary}, #0A4F3D)`, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 11, fontWeight: 600 }}>KA</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ fontSize: 12.5, fontWeight: 600, color: T.textPrimary }}>Kwame Asante</span>
            <span style={{ fontSize: 9, background: T.primaryLight, color: T.primary, padding: "2px 6px", borderRadius: 4, fontWeight: 600, flexShrink: 0 }}>CEO</span>
          </div>
          <div style={{ fontSize: 10.5, color: T.textMuted }}>Executive Office</div>
        </div>
      </div>
    </aside>
  );

  if (isMobile) {
    return (
      <>
        <div onClick={onClose} style={{
          position: "fixed", inset: 0, background: "rgba(0,0,0,0.3)", zIndex: 998,
          opacity: open ? 1 : 0, pointerEvents: open ? "auto" : "none",
          transition: "opacity 0.25s ease",
        }} />
        <div style={{
          position: "fixed", top: 0, left: 0, bottom: 0, width: 260, zIndex: 999,
          transform: open ? "translateX(0)" : "translateX(-100%)",
          transition: "transform 0.3s cubic-bezier(.16,1,.3,1)",
        }}>
          {content}
        </div>
      </>
    );
  }

  return content;
}
