"use client";

export function BackgroundScene() {
  return (
    <div className="fixed inset-0 -z-10 bg-[#071426]">
      {/* Base gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#071426] via-[#08111f] to-[#050a13]" />

      {/* Ambient gradient orbs */}
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-blue-600/[0.08] rounded-full blur-[150px]" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-sky-400/[0.05] rounded-full blur-[150px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-blue-500/[0.04] rounded-full blur-[120px]" />
    </div>
  );
}
