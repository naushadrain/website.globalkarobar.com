"use client"

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

type ConfettiPiece = {
  id: number;
  x: number;
  color: string;
  size: number;
  delay: number;
  duration: number;
  rotation: number;
  shape: "rect" | "circle" | "triangle";
};

const COLORS = [
  "#FF6B6B", "#FFD93D", "#6BCB77", "#4D96FF",
  "#FF922B", "#CC5DE8", "#20C997", "#F06595",
];

function generateConfetti(count: number): ConfettiPiece[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    size: 6 + Math.random() * 8,
    delay: Math.random() * 1.5,
    duration: 2.5 + Math.random() * 2,
    rotation: Math.random() * 360,
    shape: (["rect", "circle", "triangle"] as const)[Math.floor(Math.random() * 3)],
  }));
}

export const OrderSuccess = () => {
  const [confetti] = useState<ConfettiPiece[]>(() => generateConfetti(60));
  const [visible, setVisible] = useState(false);
  const {id} = useParams();
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 50);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      {/* Minimal keyframes — only what Tailwind can't do */}
      <style>{`
        @keyframes confetti-fall {
          0%   { transform: translateY(0) rotate(var(--rot)); opacity: 1; }
          80%  { opacity: 1; }
          100% { transform: translateY(110vh) rotate(calc(var(--rot) + 720deg)); opacity: 0; }
        }
        @keyframes draw-check {
          to { stroke-dashoffset: 0; }
        }
        @keyframes pop-in {
          from { transform: scale(0); opacity: 0; }
          to   { transform: scale(1); opacity: 1; }
        }
        .confetti-piece {
          animation: confetti-fall var(--duration) var(--delay) ease-in forwards;
        }
        .check-circle {
          animation: pop-in 0.5s 0.3s cubic-bezier(0.34,1.56,0.64,1) both;
        }
        .check-path {
          stroke-dasharray: 50;
          stroke-dashoffset: 50;
          animation: draw-check 0.4s 0.7s ease forwards;
        }
      `}</style>

      {/* Root */}
      <div className="relative  flex items-center justify-center overflow-hidden bg-gradient-to-br from-green-50 via-blue-50 to-pink-50 p-4">

        {/* ── Confetti ── */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {confetti.map((p) => (
            <div
              key={p.id}
              className="confetti-piece absolute -top-5 opacity-0"
              style={{
                left: `${p.x}%`,
                "--duration": `${p.duration}s`,
                "--delay": `${p.delay}s`,
                "--rot": `${p.rotation}deg`,
              } as React.CSSProperties}
            >
              {p.shape === "circle" ? (
                <div
                  style={{
                    width: p.size,
                    height: p.size,
                    background: p.color,
                    borderRadius: "50%",
                  }}
                />
              ) : p.shape === "triangle" ? (
                <div
                  style={{
                    width: 0,
                    height: 0,
                    borderLeft: `${p.size / 2}px solid transparent`,
                    borderRight: `${p.size / 2}px solid transparent`,
                    borderBottom: `${p.size}px solid ${p.color}`,
                  }}
                />
              ) : (
                <div
                  style={{
                    width: p.size,
                    height: p.size * 0.5,
                    background: p.color,
                    borderRadius: 2,
                  }}
                />
              )}
            </div>
          ))}
        </div>

        {/* ── Card ── */}
        <div
          className={`
            relative z-10 bg-white rounded-3xl shadow-2xl p-8 max-w-sm w-full text-center
            transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)]
            ${visible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-10 scale-95"}
          `}
        >
          {/* Checkmark Circle */}
          <div className="check-circle w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-5">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
              <path
                className="check-path"
                d="M8 20 L17 29 L32 11"
                stroke="#22c55e"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Title */}
          <h1
            className={`
              text-2xl font-extrabold text-gray-900 mb-1
              transition-all duration-500 delay-500
              ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"}
            `}
          >
            Order Confirmed!
          </h1>

          {/* Order ID */}
          <p
            className={`
              text-sm text-gray-500 mb-4
              transition-all duration-500 delay-[600ms]
              ${visible ? "opacity-100" : "opacity-0"}
            `}
          >
            Order ID:{" "}
            <span className="text-orange-500 font-bold text-base">#{id}</span>
          </p>

          {/* Subtitle */}
          <p
            className={`
              text-md text-gray-900 leading-relaxed mb-7
              transition-all duration-500 delay-[800ms]
              ${visible ? "opacity-100" : "opacity-0"}
            `}
          >
            🎉 Thank you! Your order
            <br />
            has been placed successfully.
          </p>

          {/* Buttons */}
          <div
            className={`
              flex gap-3 justify-center flex-wrap
              transition-all duration-500 delay-[900ms]
              ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}
            `}
          >
            <Link
              href="/my-orders"
              className="
                px-5 py-2.5 rounded-xl border-2 border-gray-200
                text-gray-700 font-bold text-sm
                hover:bg-gray-50 hover:border-gray-300
                hover:-translate-y-0.5 hover:shadow-md
                active:scale-95 transition-all duration-150
              "
            >
              Track Order
            </Link>

            <Link
              href="/"
              className="
                px-5 py-2.5 rounded-xl text-white font-bold text-sm
                bg-orange-600 hover:to-orange-700
                hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(255,107,0,0.5)]
                active:scale-95 transition-all duration-150
              "
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};