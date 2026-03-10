import React from "react";

export default function ElectricWire() {
  return (
    <div className="electricContainer">
      <div className="relative flex flex-col items-center">

        <div className="electricLine" />

        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="electricParticle"
            style={{
              animationDelay: `${i * 0.12}s`,
            }}
          />
        ))}

        <div className="electricGlow" />

      </div>
    </div>
  );
}