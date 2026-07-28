"use client";

import Image from "next/image";
import { Icon } from "@iconify/react";
import { useEffect, useRef, useState } from "react";

type ImageLayer = {
  src: string;
  width: number;
  height: number;
  className: string;
  delay?: number;
};

type Solution = {
  title: string;
  subtitle: string;
  bullets: string[];
  image?: string;
  composition?: {
    main: ImageLayer;
    overlays: ImageLayer[];
  };
};

const SOLUTIONS: Solution[] = [
  {
    title: "Strategic Site Selection",
    subtitle:
      "Stop searching for vacant lots. Start finding thriving ecosystems.",
    bullets: [
      "Quantify local demand using custom vibrancy scores and demographic activity.",
      "Replicate top performing locations by isolating the environmental drivers.",
      "Optimize infrastructure or asset placement based on proximity to key amenities.",
    ],
    composition: {
      main: {
        src: "/assets/images/f1.png",
        width: 512,
        height: 512,
        className: "absolute left-[2%] -top-[4%] w-[98%] aspect-square",
      },
      overlays: [
        {
          src: "/assets/images/f1a.png",
          width: 1026,
          height: 479,
          className: "absolute left-[2%] top-[14%] w-[98%] aspect-[1026/479]",
          delay: 300,
        },
      ],
    },
  },
  {
    title: "Market Research & Competitive Benchmarking",
    subtitle:
      "Analyze your total addressable market without ever leaving the office.",
    bullets: [
      "Map competitive density to identify underserved clusters and micro-level demand gaps.",
      'Audit tenant mix to compare the brand "DNA" of your assets against the competition.',
      "Prioritize expansion by ranking locations based on POI service density.",
    ],
    composition: {
      main: {
        src: "/assets/images/frame2.png",
        width: 1040,
        height: 966,
        className: "absolute inset-0 w-[90%]",
      },
      overlays: [
        {
          src: "/assets/images/f2a.png",
          width: 640,
          height: 220,
          className: "absolute left-[33%]  top-[23%] w-[67%] aspect-[640/220]",
          delay: 300,
        },
        {
          src: "/assets/images/f2b.png",
          width: 640,
          height: 220,
          className: "absolute left-[33%] top-[48%] w-[67%] aspect-[640/220]",
          delay: 500,
        },
      ],
    },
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
    title: "Property Valuation & Investment Discovery",
    subtitle:
      "Stop relying on historical pricing. Start uncovering hidden market opportunities.",
    bullets: [
      'Map "value gaps" between actual property values and machine learning predictions to pinpoint undervalued neighborhoods.',
      "Use POI quality signals, like highly rated wellness amenities, to spot early gentrification trends and forecast appreciation.",
      "Quantify the negative impact of aversion factors, like industrial facilities, to accurately price real estate risk.",
    ],
    composition: {
      main: {
        src: "/assets/images/f4.png",
        width: 1120,
        height: 966,
        className: "absolute left-[10%] top-[13%] w-[92%] aspect-[1120/966]",
      },
      overlays: [
        {
          src: "/assets/images/f4b.png",
          width: 719,
          height: 697,
          className: "absolute left-[1%] top-[24%] w-[70%] aspect-[719/697]",
          delay: 300,
        },
      ],
    },
  },
  {
    title: "Geomarketing & Advertising",
    subtitle:
      "Analyze market composition to pinpoint high-conversion zones for every campaign.",
    bullets: [
      "Map high-potential zones by identifying neighborhoods with the dense commercial activity your audience craves.",
      "Inform media allocation by layering Google's POI density over your internal sales data to find untapped markets.",
      'Tailor localized messaging by aligning your creative content with the specific business "DNA" of each district.',
    ],
    composition: {
      main: {
        src: "/assets/images/f5.png",
        width: 1040,
        height: 966,
        className: "absolute left-[4%] top-[8%] w-[81%] aspect-[1040/966]",
      },
      overlays: [
        {
          src: "/assets/images/f5b.png",
          width: 551,
          height: 513,
          className: "absolute left-[33%] top-[19%] w-[70%] aspect-[551/513]",
          delay: 300,
        },
      ],
    },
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
  const sectionSpotRef = useRef<HTMLDivElement>(null);
  const imageSpotRef = useRef<HTMLDivElement>(null);

  const handleSectionMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    if (sectionSpotRef.current) {
      sectionSpotRef.current.style.background = `radial-gradient(700px circle at ${x}% ${y}%, #bdd8f0 0%, #f2f6f8 45%, transparent 70%)`;
    }
  };

  const handleImageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    if (imageSpotRef.current) {
      imageSpotRef.current.style.background = `radial-gradient(420px circle at ${x}% ${y}%, rgba(255,255,255,0.95), rgba(189,216,240,0.5) 40%, transparent 70%)`;
    }
  };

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
      onMouseMove={handleSectionMouseMove}
      className="relative overflow-hidden h-[100vh] bg-gradient-to-br from-slate-50 via-white to-blue-50"
    >
      <div
        className="animate-drift-1 absolute -top-[10%] -left-[10%] w-[42rem] h-[42rem] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, #bdd8f0 0%, #f2f6f8 55%, transparent 70%)",
          filter: "blur(60px)",
          opacity: "60%",
        }}
      />
      <div
        className="animate-drift-2 absolute -bottom-[15%] -right-[5%] w-[38rem] h-[38rem] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, #dbeafe 0%, #f2f6f8 55%, transparent 70%)",
          filter: "blur(60px)",
          opacity: "55%",
        }}
      />
      <div
        ref={sectionSpotRef}
        className="absolute inset-0 pointer-events-none transition-[background] duration-300 ease-out"
        style={{
          background:
            "radial-gradient(700px circle at 28% 50%, #bdd8f0 0%, #f2f6f8 45%, transparent 70%)",
          filter: "blur(50px)",
          opacity: "80%",
        }}
      />

      <div className="relative max-w-7xl mx-auto h-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center px-6">
        {/* Image column — glass panel, stays in place, content crossfades */}
        <div className="group relative w-full max-w-2xl mx-auto">
          <div className="absolute -inset-6 rounded-[2.5rem]    transition-all duration-500 ease-out  pointer-events-none" />
          <div
            ref={imageSpotRef}
            className="absolute -inset-6 rounded-[2.5rem] pointer-events-none opacity-0 transition-opacity duration-500 ease-out "
          />
          <div
            className="relative aspect-[11/10]"
            onMouseMove={handleImageMouseMove}
          >
            {SOLUTIONS.map((s, i) => {
              const active = i === index;

              if (s.composition) {
                const { main, overlays } = s.composition;
                return (
                  <div
                    key={s.title}
                    className={`absolute inset-0 ${i == 3 && "-mt-10"}`}
                  >
                    <div
                      className={main.className}
                      style={{
                        opacity: active ? 1 : 0,
                        transform: active
                          ? "translateY(0) scale(1)"
                          : "translateY(16px) scale(0.97)",
                        transition:
                          "opacity 1.4s ease, transform 1.4s cubic-bezier(0.25,0.1,0.25,1)",
                        transitionDelay: active
                          ? `${main.delay || 0}ms`
                          : "0ms",
                      }}
                    >
                      <Image
                        src={main.src}
                        alt={s.title}
                        width={main.width}
                        height={main.height}
                        data-aos="fade-right"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    {overlays.map((layer) => (
                      <div
                        key={layer.src}
                        className={layer.className}
                        style={{
                          opacity: active ? 1 : 0,
                          transform: active
                            ? "translateY(0) scale(1)"
                            : "translateY(16px) scale(0.97)",
                          transition:
                            "opacity 1.4s ease, transform 1.4s cubic-bezier(0.25,0.1,0.25,1)",
                          transitionDelay: active
                            ? `${layer.delay || 0}ms`
                            : "0ms",
                        }}
                      >
                        <Image
                          src={layer.src}
                          alt=""
                          width={layer.width}
                          height={layer.height}
                          data-aos="fade-right"
                          data-aos-delay={layer.delay || 0}
                          className="w-full h-full object-contain opacity-100 rounded-3xl"
                        />
                      </div>
                    ))}
                  </div>
                );
              }

              return (
                <div
                  key={s.image}
                  className="absolute inset-0"
                  style={{
                    opacity: active ? 1 : 0,
                    transition: "opacity 1s ease",
                  }}
                >
                  <Image
                    src={s.image!}
                    alt={s.title}
                    fill
                    className="object-contain"
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* Text column — crossfades between slides */}
        <div className="relative min-h-[32rem]">
          {SOLUTIONS.map((s, i) => {
            const diff = i - index;
            return (
              <div
                key={s.title}
                className={`absolute inset-0 ${i == 3 && "-mt-12"}`}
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
