import "./GaneshCard.css";

export default function GaneshCard({ onClose }) {
  return (
    <div className="card-wrapper">
      <div className="ganesh-card">

        {}
        <button className="close-btn" onClick={onClose}>×</button>

        {}
        <div className="top-circle">🕉️</div>

        <h2 className="happy">Happy</h2>
        <h1 className="ganesh">Ganesh</h1>
        <h3 className="chaturthi">CHATURTHI</h3>

        <p className="from">from</p>
        <h2 className="tap">TAP<br/>ACADEMY</h2>

        <p className="bappa">✨ Ganpati Bappa Morya ✨</p>
        <p className="wish">May Lord Ganesha bless you with wisdom and prosperity</p>

      </div>
    </div>
  );
}
