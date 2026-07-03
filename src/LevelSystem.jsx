import React from "react";

export default function LevelSystem({ xp }) {
  const level = Math.floor(xp / 50) + 1;
  const currentXP = xp % 50;
  const progress = (currentXP / 50) * 100;

  const getBadge = () => {
    if (level >= 5) return "🔥 Master";
    if (level >= 3) return "⭐ Pro";
    return "🌱 Pemula";
  };

  return (
    <div className="level-box">
      <h3>Level {level}</h3>
      <p>XP: {xp}</p>

      {/* Progress Bar */}
      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      <p className="badge">{getBadge()}</p>
    </div>
  );
}