import React from "react";
import { Zap } from "lucide-react";

export default function ActivateButton({ isActivated, onClick }) {
  return (
    <div
      className={`text-center transition-all duration-700 ${
        isActivated
          ? "opacity-0 translate-y-40 blur-md"
          : "opacity-100"
      }`}
    >
      <h1 className="portalTitle">
        ACTIVATE PORTAL
      </h1>

      <div className="mt-16 flex flex-col items-center gap-6">
        <div className="relative">

          <div className="portalGlow" />

          <div
            className="portalButton"
            onClick={onClick}
          >
            <Zap className="w-12 h-12 text-yellow-300" />
          </div>
        </div>

        <p className="portalText">
          CLICK TO LAUNCH THE PORTAL
        </p>
      </div>
    </div>
  );
}