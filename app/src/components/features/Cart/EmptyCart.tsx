import Link from "next/link";

export function EmptyCart() {
  return (
    <div className="relative  w-full flex items-center justify-center overflow-hidden bg-linear-to-br from-slate-100 via-blue-50 to-slate-200">
      {/* Bokeh/bubble background blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {[
          { size: 80, top: "10%", left: "8%", opacity: 0.25 },
          { size: 50, top: "20%", left: "80%", opacity: 0.2 },
          { size: 100, top: "55%", left: "5%", opacity: 0.15 },
          { size: 60, top: "70%", left: "75%", opacity: 0.2 },
          { size: 40, top: "85%", left: "40%", opacity: 0.18 },
          { size: 70, top: "40%", left: "90%", opacity: 0.12 },
          { size: 90, top: "30%", left: "20%", opacity: 0.1 },
          { size: 45, top: "65%", left: "55%", opacity: 0.15 },
          { size: 55, top: "5%", left: "50%", opacity: 0.12 },
        ].map((blob, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: blob.size,
              height: blob.size,
              top: blob.top,
              left: blob.left,
              opacity: blob.opacity,
              filter: "blur(2px)",
            }}
          />
        ))}
      </div>

      {/* Card */}
      <div className="relative z-10 flex flex-col items-center px-10 py-16 text-center">
        {/* Cart illustration */}
        <div className="relative mb-6 select-none" style={{ width: 180, height: 160 }}>
          {/* Cart SVG */}
          <svg
            viewBox="0 0 160 140"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="absolute inset-0 w-full h-full drop-shadow-lg"
          >
            {/* Cart body */}
            <rect x="48" y="28" width="88" height="62" rx="6" fill="#d6e4f0" stroke="#b0c8dc" strokeWidth="2.5" />
            {/* Cart grid lines */}
            <line x1="72" y1="28" x2="72" y2="90" stroke="#b0c8dc" strokeWidth="1.5" />
            <line x1="96" y1="28" x2="96" y2="90" stroke="#b0c8dc" strokeWidth="1.5" />
            <line x1="120" y1="28" x2="120" y2="90" stroke="#b0c8dc" strokeWidth="1.5" />
            <line x1="48" y1="52" x2="136" y2="52" stroke="#b0c8dc" strokeWidth="1.5" />
            <line x1="48" y1="70" x2="136" y2="70" stroke="#b0c8dc" strokeWidth="1.5" />
            {/* Cart bottom */}
            <rect x="48" y="84" width="88" height="10" rx="3" fill="#b8cfe0" />
            {/* Cart handle */}
            <path d="M136 34 L150 14" stroke="#b0c8dc" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="150" cy="12" r="5" fill="#e05c3a" />
            {/* Cart stem */}
            <rect x="46" y="90" width="6" height="16" rx="3" fill="#b0c8dc" />
            <rect x="130" y="90" width="6" height="16" rx="3" fill="#b0c8dc" />
            {/* Wheels */}
            <circle cx="52" cy="109" r="9" fill="#8aabb8" />
            <circle cx="52" cy="109" r="5" fill="#c5dce8" />
            <circle cx="134" cy="109" r="9" fill="#8aabb8" />
            <circle cx="134" cy="109" r="5" fill="#c5dce8" />
          </svg>

          {/* Colorful boxes around cart (decorative) */}
          {/* Orange box bottom-left */}
          <div
            className="absolute rounded-md shadow-md"
            style={{
              width: 34,
              height: 26,
              bottom: 24,
              left: 0,
              background: "linear-gradient(135deg, #f5a623 60%, #e8821a 100%)",
              transform: "rotate(-8deg)",
            }}
          />
          {/* Orange box small */}
          <div
            className="absolute rounded-md shadow-sm"
            style={{
              width: 22,
              height: 18,
              bottom: 30,
              left: 28,
              background: "linear-gradient(135deg, #f7b733 60%, #f5a623 100%)",
              transform: "rotate(4deg)",
            }}
          />
          {/* Blue/teal box bottom-right */}
          <div
            className="absolute rounded-md shadow-md"
            style={{
              width: 30,
              height: 22,
              bottom: 22,
              right: 8,
              background: "linear-gradient(135deg, #5bc8e8 60%, #3aa8cc 100%)",
              transform: "rotate(10deg)",
            }}
          />
        </div>

        {/* Title */}
        <h2
          className="text-2xl font-bold text-gray-800 mb-3 tracking-tight"
          style={{ fontFamily: "'Segoe UI', system-ui, sans-serif" }}
        >
          Your cart is empty
        </h2>

        {/* Subtitle */}
        <p className="text-gray-500 text-sm mb-8 max-w-xs leading-relaxed">
          Oops! Your cart is empty. Start shopping to<br />add items to your cart.
        </p>

        {/* CTA Button */}
        <Link
          href="/"
          className="px-10 py-3.5 rounded-full font-semibold text-white text-sm shadow-lg transition-all duration-200 hover:shadow-orange-300/60 hover:scale-105 active:scale-95"
          style={{
            background: "linear-gradient(135deg, #f97316 0%, #ea580c 100%)",
            boxShadow: "0 4px 20px rgba(234, 88, 12, 0.35)",
          }}
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}