"use client";
import HackathonTimer from "@/components/HackathonTimer";

export default function Home() {
  return (
    <main className="min-h-screen flex items-start justify-end p-8"
      style={{ background: "radial-gradient(ellipse at 80% 20%, #1c1200 0%, #0a0700 60%, #000000 100%)" }}>
      <HackathonTimer />
    </main>
  );
}
