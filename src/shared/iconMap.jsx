const ic = (children) => (
  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);

export const iconMap = {
  /* ── Navigation ── */
  dashboard:    ic(<><rect x="2" y="2" width="5.5" height="5.5" rx="1.2"/><rect x="10.5" y="2" width="5.5" height="5.5" rx="1.2"/><rect x="2" y="10.5" width="5.5" height="5.5" rx="1.2"/><rect x="10.5" y="10.5" width="5.5" height="5.5" rx="1.2"/></>),
  flame:        ic(<><path d="M12 2C9 5 7 7.5 7 10a5 5 0 0010 0c0-2.5-2-5-5-8z"/><path d="M9 12c0-1.5 1-2.5 3-4"/></>),
  bolt:         ic(<><path d="M13 2L4 10h6l-1 6 9-8h-6l1-6z"/></>),
  droplet:      ic(<><path d="M9 3L3 10a6 6 0 0012 0L9 3z"/></>),
  ship:         ic(<><path d="M2 15l2-6h10l2 6H2z"/><path d="M6 9V5h6v4"/><path d="M9 5V3"/><path d="M2 15c2 2 4 2 7 0s5-2 7 0"/></>),
  building:     ic(<><rect x="2" y="3" width="14" height="14" rx="1"/><path d="M6 7h2M10 7h2M6 11h2M10 11h2M7 17v-3h4v3"/></>),
  chart:        ic(<><path d="M3 15l4-6 4 3 4-7"/><path d="M3 17h12"/></>),
  shield:       ic(<><path d="M9 2l6 2.5V9c0 3.5-2.5 6.5-6 7.5C3.5 15.5 1 12.5 1 9V4.5L9 2z"/><path d="M6 9l2 2 4-4"/></>),
  flask:        ic(<><path d="M7 3v6L3 15a1 1 0 001 1h10a1 1 0 001-1L11 9V3"/><path d="M6 3h6"/><circle cx="10" cy="13" r=".8" fill="currentColor"/></>),
  package:      ic(<><rect x="2" y="5" width="14" height="11" rx="1.5"/><path d="M5 5V3.5A1.5 1.5 0 016.5 2h5A1.5 1.5 0 0113 3.5V5"/><path d="M6 9h6"/></>),
  cart:         ic(<><path d="M2 2h2l2 9h8l2-6H6"/><circle cx="8" cy="17" r="1"/><circle cx="14" cy="17" r="1"/></>),
  users:        ic(<><circle cx="6.5" cy="5.5" r="2.5"/><path d="M1.5 16c0-2.8 2.2-5 5-5s5 2.2 5 5"/><circle cx="13" cy="6.5" r="2"/><path d="M13 10.5c2.2 0 4 1.8 4 4"/></>),
  user:         ic(<><circle cx="9" cy="5" r="3"/><path d="M3 16.5c0-3.3 2.7-6 6-6s6 2.7 6 6"/></>),
  file:         ic(<><path d="M10 1.5H5a2 2 0 00-2 2v11a2 2 0 002 2h8a2 2 0 002-2V6.5z"/><path d="M10 1.5v5h5"/></>),
  tool:         ic(<><path d="M12 2.5a4.5 4.5 0 00-5.6 5.6L2 12.5 3.5 14l2 1.5 4.4-4.4A4.5 4.5 0 0012 2.5z"/></>),
  settings:     ic(<><circle cx="9" cy="9" r="2.5"/><path d="M14.5 11a1 1 0 00.2 1.1l.1.1a1.2 1.2 0 01-1.7 1.7l-.1-.1a1 1 0 00-1.1-.2 1 1 0 00-.6.9v.3a1.2 1.2 0 01-2.4 0v-.2a1 1 0 00-.7-.9 1 1 0 00-1.1.2l-.1.1a1.2 1.2 0 01-1.7-1.7l.1-.1A1 1 0 005.5 11a1 1 0 00-.9-.6h-.3a1.2 1.2 0 010-2.4h.2a1 1 0 00.9-.7 1 1 0 00-.2-1.1l-.1-.1a1.2 1.2 0 011.7-1.7l.1.1a1 1 0 001.1.2h0a1 1 0 00.6-.9v-.3a1.2 1.2 0 012.4 0v.2a1 1 0 00.6.9 1 1 0 001.1-.2l.1-.1a1.2 1.2 0 011.7 1.7l-.1.1a1 1 0 00-.2 1.1v0a1 1 0 00.9.6h.3a1.2 1.2 0 010 2.4h-.2a1 1 0 00-.9.6z"/></>),
  bell:         ic(<><path d="M13.5 6.5a4.5 4.5 0 00-9 0c0 5-2.25 6.5-2.25 6.5h13.5s-2.25-1.5-2.25-6.5"/><path d="M10.3 15a1.5 1.5 0 01-2.6 0"/></>),
  help:         ic(<><circle cx="9" cy="9" r="7"/><path d="M6.5 6.5a2.5 2.5 0 015 0c0 1.5-2.5 2-2.5 3.5"/><circle cx="9" cy="13" r=".5" fill="currentColor"/></>),

  /* ── Status / Alerts ── */
  "alert-triangle": ic(<><path d="M9 2L1.5 15h15L9 2z"/><path d="M9 8v4"/><circle cx="9" cy="14" r=".5" fill="currentColor"/></>),
  "alert-circle":   ic(<><circle cx="9" cy="9" r="7"/><path d="M9 6v3"/><circle cx="9" cy="13" r=".5" fill="currentColor"/></>),
  "circle-check":   ic(<><circle cx="9" cy="9" r="7"/><path d="M6 9l2 2 4-4"/></>),
  zap:              ic(<><path d="M13 2L4 10h6l-1 6 9-8h-6l1-6z"/></>),

  /* ── Actions ── */
  search:       ic(<><circle cx="7" cy="7" r="5"/><path d="M13 13l-3-3"/></>),
  upload:       ic(<><path d="M9 14V4M5 8l4-4 4 4M3 14h12"/></>),
  calendar:     ic(<><rect x="2" y="3.5" width="14" height="12" rx="2"/><path d="M2 7.5h14M6 1.5v3M12 1.5v3"/></>),
};
