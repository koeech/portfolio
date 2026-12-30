"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Fingerprint, ShieldCheck } from "lucide-react";
import HeroFallback from "./HeroFallback";
import SceneErrorBoundary from "./SceneErrorBoundary";

const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => <div className="h-full w-full animate-pulse rounded-[2.4rem] bg-violet/10" />,
});

function webglAvailable() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl") || canvas.getContext("experimental-webgl"));
  } catch {
    return false;
  }
}

export default function HeroVisual() {
  const reduce = useReducedMotion();
  const pointer = useRef({ x: 0, y: 0 });
  const [mode, setMode] = useState<"pending" | "3d" | "fallback">("pending");

  useEffect(() => {
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const narrow = window.innerWidth < 768;
    const saveData = "connection" in navigator && Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData);
    const ok = !reduce && !coarse && !narrow && !saveData && webglAvailable();
    if (!ok) {
      setMode("fallback");
      return;
    }
    const start = () => setMode("3d");
    const idle = window.requestIdleCallback?.(start, { timeout: 900 });
    const timer = idle == null ? window.setTimeout(start, 350) : undefined;
    return () => {
      if (idle != null) window.cancelIdleCallback?.(idle);
      if (timer != null) window.clearTimeout(timer);
    };
  }, [reduce]);

  if (mode !== "3d") return <HeroFallback />;

  return (
    <SceneErrorBoundary fallback={<HeroFallback />} onError={() => setMode("fallback")}>
      <div
        className="relative mx-auto aspect-square w-full max-w-md overflow-hidden sm:overflow-visible"
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          pointer.current.x = ((e.clientX - r.left) / r.width) * 2 - 1;
          pointer.current.y = ((e.clientY - r.top) / r.height) * 2 - 1;
        }}
        onPointerLeave={() => {
          pointer.current.x = 0;
          pointer.current.y = 0;
        }}
      >
        <div className="absolute -inset-8 rounded-full bg-gradient-to-br from-violet/30 to-sky/25 blur-3xl" aria-hidden />
        <div className="glass absolute inset-0 overflow-hidden !rounded-[2.6rem]">
          <HeroScene pointer={pointer} />
        </div>
        <div className="glass absolute left-0 top-10 flex items-center gap-2 px-4 py-3 text-sm font-medium sm:-left-3">
          <ShieldCheck size={18} className="text-violet" aria-hidden /> Evidence integrity verified
        </div>
        <div className="glass absolute right-0 bottom-14 px-5 py-3 sm:-right-2">
          <p className="text-2xl font-semibold">1</p>
          <p className="text-xs text-ink/65">Project built</p>
        </div>
        <div className="glass absolute bottom-3 left-4 flex items-center gap-2 px-4 py-2 text-xs font-medium sm:left-8">
          <Fingerprint size={16} className="text-sky" aria-hidden /> Chain of custody
        </div>
        <p className="sr-only">Interactive 3D security sculpture. Move the pointer to rotate the scene.</p>
      </div>
    </SceneErrorBoundary>
  );
}
