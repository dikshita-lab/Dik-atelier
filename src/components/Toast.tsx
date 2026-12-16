"use client";

import { useStore } from "@/lib/store";

export default function Toast() {
  const { notice } = useStore();
  return (
    <div
      aria-live="polite"
      className={`pointer-events-none fixed bottom-6 left-1/2 z-50 -translate-x-1/2 transition-all duration-500 ${
        notice ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
      }`}
    >
      {notice && (
        <div className="whitespace-nowrap bg-ink px-6 py-3 text-[11px] uppercase tracking-[0.2em] text-ivory shadow-lg">
          {notice}
        </div>
      )}
    </div>
  );
}
