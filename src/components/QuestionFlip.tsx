"use client";

import { Fragment, useState, useEffect, useRef } from "react";
import { AnimatePresence, motion, type Variants } from "motion/react";

const QUESTIONS = [
  " Where are the next commercial hotspots? ",
  " Where are the development gaps? ",
  "  Do nearby POI ratings impact store revenue? ",
  " Where is nightlife foot traffic highest? ",
  " Which delivery markets lack our cuisine? ",
  " Are franchise sites optimized for local operating hours? ",
  " Where will ATMs capture peak commercial traffic? ",
  "  Where are the unbanked commercial corridors? ",
  " Which hotels are closest to top attractions? ",
  " Do local ad campaigns match real-world density? ",
  " What is our exposure in high-risk zones? ",
  " How do we analyze trends without exposing sales data? ",
];

const INTERVAL = 4000;

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.007 },
  },
  exit: {
    transition: { staggerChildren: 0.006, staggerDirection: -1 },
  },
};

const charVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.07, ease: "easeOut" } },
  exit: { opacity: 0, transition: { duration: 0.03 } },
};

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function QuestionFlip() {
  const [questions, setQuestions] = useState(QUESTIONS);

  useEffect(() => {
    setQuestions(shuffle(QUESTIONS));
  }, []);
  const [index, setIndex] = useState(0);
  const [containerWidth, setContainerWidth] = useState<number | undefined>(
    undefined,
  );
  const [isMobile, setIsMobile] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const ghostRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // Re-measure whenever questions array changes (initial load + after shuffle)
  useEffect(() => {
    if (ghostRefs.current[0]) {
      setContainerWidth(ghostRefs.current[0].offsetWidth);
    }
  }, [questions]);

  // Start cycling only when the box is in view
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.3 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    const timer = setInterval(() => {
      setIndex((prev) => {
        const next = (prev + 1) % questions.length;
        if (ghostRefs.current[next]) {
          setContainerWidth(ghostRefs.current[next]!.offsetWidth);
        }
        return next;
      });
    }, INTERVAL);
    return () => clearInterval(timer);
  }, [isVisible, questions.length]);

  return (
    <div ref={sectionRef} className="flex justify-center">
      <div className="bg-gradient-to-r from-blue-50 via-blue-50 to-white rounded-2xl px-6 sm:px-8 py-5 shadow-xl border border-slate-200 flex md:inline-flex items-center justify-center w-full md:w-auto max-w-full overflow-visible md:overflow-hidden">
        {/*
          Wrapping/overflow/width here are plain CSS (mobile-first Tailwind
          classes), never JS-conditioned — that's the whole point: the
          `isMobile` state defaults to false until an effect runs after first
          paint, so gating safety-critical layout on it left an unsafe
          (nowrap + clipped) flash on real mobile devices. A CSS media query
          is correct from the very first paint, no JS timing involved.
          Framer Motion's width animation is purely a desktop nicety layered
          on top via `animate`.
        */}
        <motion.span
          animate={isMobile ? undefined : { width: containerWidth }}
          transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
          className="inline-block w-full md:w-auto whitespace-normal md:whitespace-nowrap overflow-visible md:overflow-hidden text-center"
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={index}
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              style={{ display: "inline-block" }}
              className="text-xl sm:text-2xl text-center font-bold text-slate-900"
            >
              {questions[index]
                .split(" ")
                .filter(Boolean)
                .map((word, wordIdx, words) => (
                  <Fragment key={wordIdx}>
                    <span
                      style={{
                        display: "inline-block",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {word.split("").map((char, ci) => (
                        <motion.span
                          key={`${wordIdx}-${ci}`}
                          variants={charVariants}
                          style={{ display: "inline-block" }}
                        >
                          {char}
                        </motion.span>
                      ))}
                    </span>
                    {wordIdx < words.length - 1 && " "}
                  </Fragment>
                ))}
            </motion.span>
          </AnimatePresence>
        </motion.span>

        {/* Hidden ghost spans for width measurement */}
        <span
          aria-hidden="true"
          className="text-xl sm:text-2xl font-bold"
          style={{
            position: "absolute",
            visibility: "hidden",
            pointerEvents: "none",
            whiteSpace: "nowrap",
          }}
        >
          {questions.map((q, i) => (
            <span
              key={i}
              ref={(el) => {
                ghostRefs.current[i] = el;
              }}
            >
              {q}
            </span>
          ))}
        </span>
      </div>
    </div>
  );
}
