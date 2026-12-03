import { useEffect } from "react";

export default function Toast({ text, onClose }) {
  useEffect(() => {
    if (!text) return;
    const id = setTimeout(onClose, 8000);
    return () => clearTimeout(id);
  }, [text, onClose]);
  return text ? <div className="toast show" onClick={onClose}>{text}</div> : null;
}
