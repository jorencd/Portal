import React from "react";

export default function StarBackground({ isActivated }) {
  return (
    <div className="starBackground">
      {Array.from({ length: 120 }).map((_, i) => (
        <div
          key={i}
          className={`star ${
            isActivated ? "starFall" : ""
          }`}
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 2}s`,
            animationDuration: `${2 + Math.random() * 2}s`,
          }}
        />
      ))}
    </div>
  );
}