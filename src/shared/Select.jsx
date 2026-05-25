export function Select({ value }) {
  return (
    <div style={{
      padding: "6px 28px 6px 10px", borderRadius: 7, border: "1px solid #D1D4DA",
      fontSize: 12, color: "#4B5563", background: "#fff", cursor: "pointer",
      whiteSpace: "nowrap", userSelect: "none",
      backgroundImage: `url("data:image/svg+xml,%3Csvg width='10' height='6' viewBox='0 0 10 6' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1l4 4 4-4' stroke='%23999' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`,
      backgroundRepeat: "no-repeat", backgroundPosition: "right 8px center",
    }}>{value}</div>
  );
}
