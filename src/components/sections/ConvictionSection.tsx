import { Icon } from "@iconify/react";
import SpotlightCard from "@/components/SpotlightCard";

const POINTS = [
  {
    icon: "mdi:trending-up",
    text: "Confidently select sites with the highest ROI potential.",
  },
  {
    icon: "mdi:storefront-outline",
    text: 'Understand "why" some stores thrive while others plateau.',
  },
  {
    icon: "mdi:chart-bar",
    text: "Tailor ad spend to the actual character of the area.",
  },
  {
    icon: "ant-design:field-time-outlined",
    text: 'Shift from "cleaning data" to "finding answers" in minutes.',
  },
];

export default function ConvictionSection() {
  return (
    <section
      className="relative flex justify-center overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #1E5FC7 0%, #0D2B5C 100%)",
      }}
    >
      <div
        className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(255,255,255,0.12) 0%, transparent 70%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 py-24 md:py-28 grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-12 items-center">
        <div>
          <span
            className="inline-flex items-center gap-2 bg-white/10 text-blue-100 border border-white/20 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6"
            data-aos="fade-right"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-blue-200 animate-pulse-dot" />
            From Raw Data To Revenue
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold mb-6"
            data-aos="fade-right"
            data-aos-delay="100"
          >
            <span className="text-white">Data-driven conviction.</span>
            <br />
            <span className="text-blue-200">Zero guesswork.</span>
          </h2>
          <p
            className="text-xl text-blue-100 mb-10 max-w-md"
            data-aos="fade-right"
            data-aos-delay="200"
          >
            Stop guessing where to grow. Places Insights turns global location
            data into instant strategy, bridging the gap between your sales
            figures and real-world market context.
          </p>
          <span
            className="inline-block"
            data-aos="fade-right"
            data-aos-delay="300"
          >
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-white text-blue-btn font-semibold px-8 py-4 rounded-xl transition-all duration-300 ease-out hover:bg-blue-50 hover:-translate-y-1 hover:shadow-[0_12px_24px_-8px_rgba(0,0,0,0.35)]"
            >
              Start Building
              <Icon icon="mdi:arrow-right" className="text-xl" />
            </a>
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {POINTS.map((p, i) => (
            <SpotlightCard
              key={p.text}
              icon={p.icon}
              text={p.text}
              delay={i * 100}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
