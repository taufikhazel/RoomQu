import { useState, useEffect } from "react";
import "./GreetingHeader.css";

interface Props {
  name: string;
}

export const GreetingHeader: React.FC<Props> = ({ name }) => {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const hours = now.getHours();
  const greeting =
    hours < 12 ? "Selamat Pagi" : hours < 18 ? "Selamat Siang" : "Selamat Malam";

  const formattedDate = now.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  const formattedTime = now.toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="greeting-header">
      <div className="date">{formattedDate}</div>
      <h1 className="time">{formattedTime}</h1>
      <div className="greeting">{greeting}</div>
      <h2 className="name">{name}</h2>
    </div>
  );
};
