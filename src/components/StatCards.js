import React from "react";
import "./StatsCards.css";

const StatsCards = () => {
  // Dummy data (replace later with API)
  const stats = [
    { title: "Total Members", value: 120, icon: "👥" },
    { title: "Male", value: 65, icon: "👨" },
    { title: "Female", value: 55, icon: "👩" },
    { title: "Aged", value: 20, icon: "🧓" },
    { title: "Children", value: 30, icon: "🧒" },
  ];

  return (
    <div className="stats-container">
      {stats.map((item, index) => (
        <div className="card" key={index}>
          <div className="icon">{item.icon}</div>
          <h3>{item.value}</h3>
          <p>{item.title}</p>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;