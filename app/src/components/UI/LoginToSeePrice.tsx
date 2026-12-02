"use client";

import { Lock } from "lucide-react";
import { useRouter } from "next/navigation";

// Shown in place of prices for logged-out visitors.
// A span (not <a>) because product cards are already links.
export default function LoginToSeePrice({ className = "" }: { className?: string }) {
  const router = useRouter();

  const goToLogin = (e: React.SyntheticEvent) => {
    e.preventDefault();
    e.stopPropagation();
    router.push("/login");
  };

  return (
    <span
      role="link"
      tabIndex={0}
      onClick={goToLogin}
      onKeyDown={(e) => e.key === "Enter" && goToLogin(e)}
      className={`inline-flex cursor-pointer items-center gap-1 text-sm font-semibold text-[#1B57A7] hover:underline ${className}`}
    >
      <Lock size={14} />
      Login to see price
    </span>
  );
}
