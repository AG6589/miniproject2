import { useState } from "react";
import GaneshCard from "./components/GaneshCard";

export default function App() {
  const [open, setOpen] = useState(false);

  return (
    <div className="app-container">
      {!open && (
        <button className="circle-btn" onClick={() => setOpen(true)}>
          <span>🕉️</span>
        </button>
      )}

      {open && <GaneshCard onClose={() => setOpen(false)} />}
    </div>
  );
}
