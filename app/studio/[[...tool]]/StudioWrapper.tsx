"use client";
import dynamic from "next/dynamic";

const StudioClient = dynamic(() => import("./StudioClient"), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center min-h-screen bg-white">
      <p className="text-sm" style={{ color: "#737373" }}>
        Loading Studio…
      </p>
    </div>
  ),
});

export function StudioWrapper() {
  return <StudioClient />;
}
