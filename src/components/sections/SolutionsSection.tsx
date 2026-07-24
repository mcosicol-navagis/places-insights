"use client";

import Image from "next/image";
import { Icon } from "@iconify/react";
import { useEffect, useRef, useState } from "react";

const SOLUTIONS = [
  {
    image: "/assets/images/Container2.png",
    title: "Market Research & Competitive Benchmarking",
    subtitle:
      "Analyze your total addressable market without ever leaving the office.",
    bullets: [
      "Map competitive density to identify underserved clusters and micro-level demand gaps.",
      'Audit tenant mix to compare the brand "DNA" of your assets against the competition.',
      "Prioritize expansion by ranking locations based on POI service density.",
    ],
  },
  {
    image: "/assets/images/Container3.png",
    title: "Advanced Sales & Risk Forecasting",
    subtitle:
      "Predict future revenue by quantifying the world as it exists today.",
    bullets: [
      "Refine revenue projections by correlating historical sales with hyper-local business and amenity counts.",
      "Quantify asset risk by identifying environmental factors, like competitor clusters, that signal market saturation.",
      "Enhance predictive models by feeding Google's POI counts directly into BigQuery ML.",
    ],
  },
  {
    image: "/assets/images/Container4.png",
    title: "Property Valuation & Investment Discovery",
    subtitle:
      "Stop relying on historical pricing. Start uncovering hidden market opportunities.",
    bullets: [
      'Map "value gaps" between actual property values and machine learning predictions to pinpoint undervalued neighborhoods.',
      "Use POI quality signals, like highly rated wellness amenities, to spot early gentrification trends and forecast appreciation.",
      "Quantify the negative impact of aversion factors, like industrial facilities, to accurately price real estate risk.",
    ],
  },
  {
    image: "/assets/images/Container5.png",
    title: "Geomarketing & Advertising",
    subtitle:
      "Analyze market composition to pinpoint high-conversion zones for every campaign.",
    bullets: [
      "Map high-potential zones by identifying neighborhoods with the dense commercial activity your audience craves.",
      "Inform media allocation by layering Google's POI density over your internal sales data to find untapped markets.",
      'Tailor localized messaging by aligning your creative content with the specific business "DNA" of each district.',
    ],
  },
];

const STEP_COOLDOWN = 1100;
const SWIPE_THRESHOLD = 40;
const RELEASE_NUDGE = 3;

export default function SolutionsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const lockedRef = useRef(false);
  const canEngageRef = useRef(true);
  const cooldownRef = useRef(false);
  const touchStartY = useRef(0);
  const lastScrollY = useRef(0);
  const prevScrollY = useRef(0);
  const scrollDirRef = useRef<1 | -1>(1);

  const lockScroll = () => {
    if (lockedRef.current) return;
    lockedRef.current = true;
    const scrollY = window.scrollY;
    lastScrollY.current = scrollY;
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.left = "0";
    document.body.style.right = "0";
    document.body.style.width = "100%";
  };

  const unlockScroll = (nudge: number) => {
    if (!lockedRef.current) return;
    lockedRef.current = false;
    canEngageRef.current = false;
    document.body.style.position = "";
    document.body.style.top = "";
    document.body.style.left = "";
    document.body.style.right = "";
    document.body.style.width = "";
    window.scrollTo({
      top: lastScrollY.current + nudge,
      left: 0,
      behavior: "instant",
    });
  };

  useEffect(() => {
    prevScrollY.current = window.scrollY;

    const onScroll = () => {
      const y = window.scrollY;
      if (y !== prevScrollY.current) {
        scrollDirRef.current = y > prevScrollY.current ? 1 : -1;
        prevScrollY.current = y;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.99 && canEngageRef.current) {
          const enteringFromAbove = scrollDirRef.current === 1;
          setIndex(enteringFromAbove ? 0 : SOLUTIONS.length - 1);
          lastScrollY.current = window.scrollY;
          lockScroll();
        } else if (entry.intersectionRatio < 0.9) {
          canEngageRef.current = true;
        }
      },
      { threshold: [0, 0.9, 0.99, 1] },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const step = (direction: 1 | -1) => {
      if (cooldownRef.current) return;

      if (direction === 1 && index === SOLUTIONS.length - 1) {
        unlockScroll(RELEASE_NUDGE);
        return;
      }
      if (direction === -1 && index === 0) {
        unlockScroll(-RELEASE_NUDGE);
        return;
      }

      cooldownRef.current = true;
      setIndex((i) =>
        Math.min(Math.max(i + direction, 0), SOLUTIONS.length - 1),
      );
      setTimeout(() => {
        cooldownRef.current = false;
      }, STEP_COOLDOWN);
    };

    const onWheel = (e: WheelEvent) => {
      if (!lockedRef.current) return;
      e.preventDefault();
      if (e.deltaY > 0) step(1);
      else if (e.deltaY < 0) step(-1);
    };

    const onTouchStart = (e: TouchEvent) => {
      touchStartY.current = e.touches[0].clientY;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!lockedRef.current) return;
      e.preventDefault();
      const deltaY = touchStartY.current - e.touches[0].clientY;
      if (deltaY > SWIPE_THRESHOLD) {
        step(1);
        touchStartY.current = e.touches[0].clientY;
      } else if (deltaY < -SWIPE_THRESHOLD) {
        step(-1);
        touchStartY.current = e.touches[0].clientY;
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
    };
  }, [index]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden h-[100vh] bg-gradient-to-br from-slate-50 via-white to-blue-50"
    >
      <div
        className="absolute top-1/2 left-[28%] -translate-x-1/2 -translate-y-1/2 w-[46rem] h-[46rem] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, #bdd8f0 0%, #f2f6f8 55%, transparent 70%)",
          filter: "blur(50px)",
          opacity: "80%",
        }}
      />

      <div className="relative max-w-7xl mx-auto h-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center px-6">
        {/* Image column — stays in place, content crossfades */}
        <div className="relative w-full max-w-2xl mx-auto aspect-[6/5]">
          {SOLUTIONS.map((s, i) => (
            <div
              key={s.image}
              className="absolute inset-0"
              style={{
                opacity: i === index ? 1 : 0,
                transition: "opacity 1s ease",
              }}
            >
              <Image
                src={s.image}
                alt={s.title}
                fill
                className="object-contain"
              />
            </div>
          ))}
        </div>

        {/* Text column — crossfades between slides */}
        <div className="relative min-h-[32rem]">
          {SOLUTIONS.map((s, i) => {
            const diff = i - index;
            return (
              <div
                key={s.title}
                className="absolute inset-0"
                style={{
                  opacity: diff === 0 ? 1 : 0,
                  transform: `translateY(${diff * 70}px)`,
                  transition:
                    "opacity 1s cubic-bezier(0.25, 0.1, 0.25, 1), transform 1s cubic-bezier(0.25, 0.1, 0.25, 1)",
                  pointerEvents: diff === 0 ? "auto" : "none",
                }}
              >
                <h3 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6">
                  {s.title}
                </h3>
                <p className="text-2xl italic text-slate-800 mb-8">
                  {s.subtitle}
                </p>
                <ul className="space-y-6">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3">
                      <Icon
                        icon="mdi:check-circle-outline"
                        className="mt-0.5 text-3xl text-blue-btn flex-shrink-0"
                      />
                      <span className="text-lg text-slate-600">{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
