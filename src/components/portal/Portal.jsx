import React from "react";
import StarbookBg from "../../assets/images/starbooks.png";

export default function Portal() {
  return (
    <div className="portalContainer">

      <div className="portalRing1"></div>

      <div className="portalRing2"></div>

      <div className="portalCore">
        <img src={StarbookBg} alt="login preview" />
      </div>

      {Array.from({ length: 40 }).map((_, i) => (
        <div
          key={i}
          className="portalParticle"
          style={{ animationDelay: `${i * 0.05}s` }}
        />
      ))}
    </div>
  );
}