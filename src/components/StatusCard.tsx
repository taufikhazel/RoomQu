import "./StatusCard.css";

interface Props {
  title: string;
  count: number;
  subCount?: { label: string; value: number }[];
  color: string;
  onClick: () => void;
  showButton?: boolean;
  children?: React.ReactNode; // konten tambahan di dalam card
}

export const StatusCard: React.FC<Props> = ({
  title,
  count,
  subCount,
  color,
  onClick,
  showButton = true,
  children,
}) => {
  if (title === "Absensi" && showButton) {
    return (
      <button
        className="custom-status-button absensi-button"
        style={{ backgroundColor: color, color: "white" }}
        onClick={onClick}
      >
        Lihat {title}
      </button>
    );
  }

  return (
    <div className="status-card" style={{ borderColor: color }}>
      <div className="status-title" style={{ color }}>
        {title} : {count}
      </div>

      {subCount && subCount.length > 0 && (
        <div className="status-sub-container">
          {subCount.map((sub) => (
            <div
              key={sub.label}
              className={`status-sub ${
                sub.label === "Used" ? "used" : "available"
              }`}
            >
              {sub.label} : {sub.value}
            </div>
          ))}
        </div>
      )}

      {/* konten tambahan (misalnya IonList) */}
      {children}

      {showButton && (
        <button
          className="custom-status-button"
          style={{ backgroundColor: color, color: "white" }}
          onClick={onClick}
        >
          Lihat {title}
        </button>
      )}
    </div>
  );
};
