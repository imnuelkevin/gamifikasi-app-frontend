import React from "react";
import "./App.css";

export default function Leaderboard({ scores }) {
  return (
    <div className="leaderboard">

      <h2>🏆 Leaderboard</h2>

      {scores.map((s, i) => (
        <div key={i} className="leaderboard-item">
          <div className="rank">
            {i === 0 && "🥇"}
            {i === 1 && "🥈"}
            {i === 2 && "🥉"}
            {i > 2 && `${i + 1}.`}
          </div>

          <div className="name">{s.name}</div>

          <div className="score">{s.score}</div>

          <div className="xp">XP: {s.xp}</div>

          <div className="time">{s.time}</div>
          
          {/* Badge */}
          <div className="badge">
  {s.xp >= 100 && "🔥 Master"}
  {s.xp >= 50 && s.xp < 100 && "⭐ Pro"}
  {s.xp < 50 && "🌱 Pemula"}
</div>
        </div>
      ))}

    </div>
  );
}