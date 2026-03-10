import React, { useState, useRef } from "react";

import StarBackground from "../components/portal/StarBackground";
import ActivateButton from "../components/portal/ActivateButton";
import ElectricWire from "../components/portal/ElectricWire";
import Portal from "../components/portal/Portal";

import "../styles/portalAnimations.css";

export default function MayorLaunch() {
  const [isActivated, setIsActivated] = useState(false);
  const [showPortal, setShowPortal] = useState(false);

  const containerRef = useRef(null);

  const handleClick = () => {
    if (isActivated) return;

    setIsActivated(true);

    setTimeout(() => {
      setShowPortal(true);
    }, 3000);

    setTimeout(() => {
      window.location.replace(
        "http://172.16.5.80/starbooks-admin/login"
      );
    }, 4800);
  };

  return (
    <div
      className={`portalPage ${
        showPortal ? "animate-cameraDive" : ""
      }`}
    >
      <StarBackground isActivated={isActivated} />

      {showPortal && <Portal />}

      <div
        ref={containerRef}
        className="portalContent"
      >
        <ActivateButton
          isActivated={isActivated}
          onClick={handleClick}
        />

        {isActivated && !showPortal && <ElectricWire />}
      </div>
    </div>
  );
}