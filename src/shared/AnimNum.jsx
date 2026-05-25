import { useState, useEffect, useRef } from "react";

export function AnimNum({ value, prefix = "", suffix = "", decimals = 0, duration = 1200, mono = false }) {
  const [d, setD] = useState(0);
  const raf = useRef(null);
  useEffect(() => {
    const t0 = performance.now();
    const tick = (now) => {
      const p = Math.min((now - t0) / duration, 1);
      setD((1 - Math.pow(1 - p, 3)) * value);
      if (p < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [value, duration]);

  const formatted = decimals > 0
    ? d.toFixed(decimals)
    : Math.round(d).toLocaleString();

  const content = <>{prefix}{formatted}{suffix}</>;
  return mono
    ? <span style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{content}</span>
    : content;
}
