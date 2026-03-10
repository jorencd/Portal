import React, { useState, useRef } from "react";
import { Zap } from "lucide-react";
import StarbookBg from "./assets/starbooks.png"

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
      window.location.replace("http://172.16.5.80/starbooks-admin/login")

    }, 4800);
  };

  return (
    <div
      className={`w-full h-screen overflow-hidden bg-gradient-to-b from-indigo-950 via-purple-950 to-slate-950 relative flex items-center justify-center ${showPortal ? "animate-cameraDive" : ""
        }`}
    >

      {/* STAR BACKGROUND */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">

        {Array.from({ length: 120 }).map((_, i) => (
          <div
            key={i}
            className={`star ${isActivated ? "starFall" : ""}`}
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${2 + Math.random() * 2}s`
            }}
          />
        ))}

      </div>

      {/* PORTAL */}
      {showPortal && (
        <div className="absolute flex items-center justify-center">

          {/* OUTER SPIN */}
          <div className="portalRing1"></div>

          {/* INNER SPIN */}
          <div className="portalRing2"></div>

          {/* BLACK HOLE CENTER */}
          <div className="portalCore">
            <img src={StarbookBg} alt="login preview" />
          </div>

          {/* SUCKED PARTICLES */}
          {Array.from({ length: 40 }).map((_, i) => (
            <div
              key={i}
              className="portalParticle"
              style={{
                animationDelay: `${i * 0.05}s`
              }}
            />
          ))}
        </div>
      )}

      {/* MAIN CONTENT */}
      <div
        ref={containerRef}
        className="relative w-full h-full flex flex-col items-center justify-center"
      >

        {/* TITLE + BUTTON */}
        <div
          className={`text-center transition-all duration-700 ${isActivated
            ? "opacity-0 translate-y-40 blur-md"
            : "opacity-100"
            }`}
        >
          <h1
            className="text-8xl font-black mb-4"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              background:
                "linear-gradient(135deg,#60a5fa 0%,#c084fc 50%,#f9a8d4 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            ACTIVATE PORTAL
          </h1>

          <div className="mt-16 flex flex-col items-center gap-6">

            <div className="relative">

              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 animate-pulse blur-xl" />

              <div
                className="relative w-32 h-32 rounded-full bg-slate-900/50 border-2 border-indigo-400 flex items-center justify-center cursor-pointer"
                onClick={handleClick}
              >
                <Zap className="w-12 h-12 text-yellow-300" />
              </div>
            </div>

            <p className="text-lg text-gray-300 tracking-wider">
              CLICK TO LAUNCH THE PORTAL
            </p>

          </div>
        </div>

        {/* ELECTRIC ENERGY WIRE */}
        {isActivated && !showPortal && (
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 pointer-events-none flex justify-center">
            <div className="relative flex flex-col items-center">

              <div className="w-1 bg-gradient-to-t from-blue-500 via-cyan-400 to-transparent h-screen opacity-70" />

              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="absolute w-3 h-3 rounded-full bg-yellow-300 blur-sm"
                  style={{
                    animation: `electricFlow 0.9s linear infinite`,
                    animationDelay: `${i * 0.12}s`,
                  }}
                />
              ))}

              <div className="absolute w-2 h-full bg-cyan-400 blur-lg opacity-50 animate-pulse" />

            </div>
          </div>
        )}

      </div>

      {/* STYLES */}
      <style>{`

        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;700;900&display=swap');

        /* ELECTRIC FLOW */

        @keyframes electricFlow {
          0% {
            transform: translateY(100vh);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          100% {
            transform: translateY(-120vh);
            opacity: 0;
          }
        }

        /* PORTAL RINGS */

        .portalRing1 {
          position:absolute;
          width:420px;
          height:420px;
          border-radius:50%;
          border:3px solid rgba(120,120,255,0.3);
          animation:spinPortal 3s linear infinite;
          box-shadow:0 0 120px #6d7cff;
        }

        .portalRing2 {
          position:absolute;
          width:260px;
          height:260px;
          border-radius:50%;
          border:3px solid rgba(180,120,255,0.4);
          animation:spinPortalReverse 2s linear infinite;
        }

        .portalCore {
          position:absolute;
          width:220px;
          height:220px;
          border-radius:50%;
          overflow:hidden;
          box-shadow:0 0 60px #000 inset, 0 0 120px #4f46e5;
        }

        .portalCore img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        /* PARTICLES */

        .star{
  position:absolute;
  top:-10px;
  width:3px;
  height:3px;
  background:white;
  border-radius:50%;
  opacity:0.8;
}

.starFall{
  animation:starFall linear infinite;
}

@keyframes starFall{
  0%{
    transform:translateY(-20px);
    opacity:0;
  }
  10%{
    opacity:1;
  }
  100%{
    transform:translateY(110vh);
    opacity:0;
  }
}

        /* SPIN */

        @keyframes spinPortal {
          from { transform:rotate(0deg); }
          to { transform:rotate(360deg); }
        }

        @keyframes spinPortalReverse {
          from { transform:rotate(360deg); }
          to { transform:rotate(0deg); }
        }

        /* CAMERA DIVE */

        @keyframes cameraDive {
          0% {
            transform:scale(1);
          }
          100% {
            transform:scale(2.4);
          }
        }

        .animate-cameraDive {
          animation:cameraDive 1.6s ease forwards;
        }

      `}</style>
    </div>
  );
}