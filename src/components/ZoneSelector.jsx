import { ZONES } from "../lib/zones.js";

export default function ZoneSelector({ zone, onChange, onDetect, message }) {
  return (
    <>
      <div className="loc">
        <select value={zone} onChange={(e) => onChange(e.target.value)} aria-label="Zon">
          {ZONES.map((z) => (
            <option key={z[0]} value={z[0]}>{z[0]} – {z[1]}</option>
          ))}
        </select>
        <button className="icon-btn" onClick={onDetect}>📍 Kesan lokasi</button>
      </div>
      {message && <div className="msg">{message}</div>}
    </>
  );
}
