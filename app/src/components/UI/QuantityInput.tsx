"use client";

import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";

interface QuantityInputProps {
  value: number;
  min?: number;
  max?: number;
  onChange: (quantity: number) => void;
  disabled?: boolean;
  size?: "sm" | "md";
}

// − [ typed number ] +   — commits typed values on blur / Enter, clamped to min..max
export default function QuantityInput({
  value,
  min = 1,
  max = Infinity,
  onChange,
  disabled = false,
  size = "md",
}: QuantityInputProps) {
  // null = not editing, show the real value
  const [draft, setDraft] = useState<string | null>(null);

  const commit = (next: number) => {
    if (Number.isNaN(next)) next = value;
    if (next < min) {
      toast.error(`Minimum order quantity is ${min}`);
      next = min;
    } else if (next > max) {
      toast.error(`Only ${max} in stock`);
      next = max;
    }
    if (next !== value) onChange(next);
  };

  const finishTyping = () => {
    if (draft === null) return;
    const typed = parseInt(draft, 10);
    setDraft(null);
    commit(typed);
  };

  const btn =
    size === "sm"
      ? "h-7 w-7"
      : "h-10 w-10";
  const input =
    size === "sm"
      ? "h-7 w-12 text-sm"
      : "h-10 w-16 text-base";

  return (
    <div className="inline-flex items-center overflow-hidden rounded-lg border border-gray-300 bg-white">
      <button
        type="button"
        onClick={() => commit(value - 1)}
        disabled={disabled || value <= min}
        className={`${btn} flex cursor-pointer items-center justify-center text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40`}
        aria-label="Decrease quantity"
      >
        <Minus size={size === "sm" ? 14 : 16} />
      </button>

      <input
        type="text"
        inputMode="numeric"
        value={draft ?? String(value)}
        disabled={disabled}
        onChange={(e) => setDraft(e.target.value.replace(/\D/g, ""))}
        onFocus={(e) => e.target.select()}
        onBlur={finishTyping}
        onKeyDown={(e) => {
          if (e.key === "Enter") (e.target as HTMLInputElement).blur();
          if (e.key === "Escape") setDraft(null);
        }}
        className={`${input} border-x border-gray-300 text-center font-medium text-gray-900 outline-none focus:bg-orange-50`}
        aria-label="Quantity"
      />

      <button
        type="button"
        onClick={() => commit(value + 1)}
        disabled={disabled || value >= max}
        className={`${btn} flex cursor-pointer items-center justify-center text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40`}
        aria-label="Increase quantity"
      >
        <Plus size={size === "sm" ? 14 : 16} />
      </button>
    </div>
  );
}
