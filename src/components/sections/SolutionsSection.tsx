import Image from "next/image";
import { Icon } from "@iconify/react";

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
  composition: {
    main: ImageLayer;
    overlays: ImageLayer[];
  };
};

// Every solution's main image starts at this exact same top-left position
// and width — height is left free to follow each image's own aspect
// ratio. Only the overlays are positioned differently per solution.
const MAIN_FRAME_CLASS = "absolute left-0 top-0 w-full";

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
        src: "/assets/images/m1.png",
        width: 1271,
        height: 1213,
        className: MAIN_FRAME_CLASS,
      },
      overlays: [
        {
          src: "/assets/images/f1e.png",
          width: 1026,
          height: 479,
          className:
            "absolute -left-[8.5%] top-[10%]  w-[117%] aspect-[1026/479]",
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
        src: "/assets/images/m2.png",
        width: 1040,
        height: 966,
        className: MAIN_FRAME_CLASS,
      },
      overlays: [
        {
          src: "/assets/images/f2a.png",
          width: 640,
          height: 220,
          className: "absolute left-[36%]  top-[26%] w-[75%] aspect-[640/220]",
          delay: 300,
        },
        {
          src: "/assets/images/f2b.png",
          width: 640,
          height: 220,
          className: "absolute left-[36%] top-[54%] w-[75%] aspect-[640/220]",
          delay: 500,
        },
      ],
    },
  },
  {
    title: "Advanced Sales & Risk Forecasting",
    subtitle:
      "Predict future revenue by quantifying the world as it exists today.",
    bullets: [
      "Refine revenue projections by correlating historical sales with hyper-local business and amenity counts.",
      "Quantify asset risk by identifying environmental factors, like competitor clusters, that signal market saturation.",
      "Enhance predictive models by feeding Google's POI counts directly into BigQuery ML.",
    ],
    composition: {
      main: {
        src: "/assets/images/f3.webp",
        width: 1142,
        height: 958,
        className: MAIN_FRAME_CLASS + " mt-6",
      },
      overlays: [],
    },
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
        src: "/assets/images/m4.png",
        width: 1120,
        height: 966,
        className: MAIN_FRAME_CLASS + " -mt-4",
      },
      overlays: [
        {
          src: "/assets/images/f4b.png",
          width: 719,
          height: 697,
          className: "absolute -left-[15%] top-[18%] w-[73%] aspect-[719/697]",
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
        src: "/assets/images/m5.png",
        width: 1040,
        height: 966,
        className: MAIN_FRAME_CLASS,
      },
      overlays: [
        {
          src: "/assets/images/f5b.png",
          width: 551,
          height: 513,
          className: "absolute left-[40%] top-[21%] w-[75%] aspect-[551/513]",
          delay: 300,
        },
      ],
    },
  },
];

export default function SolutionsSection() {
  return (
    <section id="solutions" className="relative overflow-hidden  bg-white">
      {/* <div
        className="animate-drift-1 absolute -top-[10%] -left-[10%] w-[42rem] h-[42rem] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, #bdd8f0 0%, #f2f6f8 55%, transparent 70%)",
          filter: "blur(60px)",
          opacity: "30%",
        }}
      /> */}

      <div className="relative max-w-7xl mx-auto pb-12 flex flex-col gap-28 md:gap-32 px-6">
        {SOLUTIONS.map((s, i) => {
          const { main, overlays } = s.composition;
          const imageLeft = i % 2 === 0;

          return (
            <div
              key={s.title}
              className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-22 justify-center items-center"
            >
              <div
                className={imageLeft ? "md:order-1" : "md:order-2"}
                data-aos={imageLeft ? "fade-right" : "fade-left"}
              >
                <div className="relative w-full max-w-sm  xl:max-w-2xl mx-auto transition-all duration-500 ease-out hover:-translate-y-2 hover:scale-[1.03] hover:drop-shadow-lg">
                  <div className="relative aspect-[11/10]">
                    <div className={main.className}>
                      <Image
                        src={main.src}
                        alt={s.title}
                        width={main.width}
                        height={main.height}
                        className="w-full h-auto block object-contain"
                      />
                    </div>
                    {overlays.map((layer) => (
                      <div key={layer.src} className={layer.className}>
                        <Image
                          src={layer.src}
                          alt=""
                          width={layer.width}
                          height={layer.height}
                          data-aos={imageLeft ? "fade-right" : "fade-left"}
                          data-aos-delay="300"
                          className="w-full h-full object-contain rounded-3xl"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div
                className={imageLeft ? "md:order-2" : "md:order-1"}
                data-aos={imageLeft ? "fade-left" : "fade-right"}
              >
                <h3 className="text-3xl md:text-5xl max-w-lg font-bold  mb-6 text-slate-900 ">
                  {s.title}
                </h3>
                <p className="text-lg md:text-xl italic text-slate-700 mb-6">
                  {s.subtitle}
                </p>
                <ul className="space-y-4">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3">
                      <Icon
                        icon="mdi:check-circle-outline"
                        className="mt-0.5 text-xl text-blue-btn flex-shrink-0"
                      />
                      <span className="text-base md:text-lg text-slate-600">
                        {b}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
