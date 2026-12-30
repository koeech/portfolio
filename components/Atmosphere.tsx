"use client";

export default function Atmosphere() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="grid-fade absolute inset-0 opacity-70" />
      <div className="orb left-[-8%] top-[-10%] h-72 w-72 bg-violet/40" />
      <div className="orb right-[-6%] top-[12%] h-80 w-80 bg-sky/35" style={{ animationDelay: "-6s" }} />
      <div className="orb bottom-[-12%] left-[30%] h-96 w-96 bg-violet/25" style={{ animationDelay: "-11s" }} />
      <div className="grain" />
    </div>
  );
}
