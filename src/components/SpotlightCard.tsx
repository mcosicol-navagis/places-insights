"use client";

import { useRef } from "react";
import { Icon } from "@iconify/react";

export default function SpotlightCard({
  icon,
  text,
  delay,
}: {
  icon: string;
  text: string;
  delay: number;
}) {
  const spotRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    if (spotRef.current) {
      spotRef.current.style.background = `radial-gradient(280px circle at ${x}% ${y}%, rgba(255,255,255,0.16), transparent 70%)`;
    }
  };

  return (
    <div data-aos="fade-left" data-aos-delay={delay}>
      <div
        className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-7 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-white/20 hover:shadow-xl"
        onMouseMove={handleMouseMove}
      >
        <div
          ref={spotRef}
          className="pointer-events-none absolute inset-0 opacity-0  transition-opacity duration-500 group-hover:opacity-100"
        />
        <div className="relative w-14 h-14 rounded-xl bg-white/10 border border-transparent flex items-center justify-center mb-8 transition-colors duration-500 group-hover:bg-white/20 group-hover:border-white/30">
          <Icon icon={icon} className="text-white text-2xl" />
        </div>
        <p className="relative text-white/90 text-lg">{text}</p>
      </div>
    </div>
  );
}
