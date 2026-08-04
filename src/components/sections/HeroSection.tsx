import Image from "next/image";
import { Icon } from "@iconify/react";
import StatNumber from "@/components/StatNumber";

const STATS = [
  { value: "300M+", label: "Global Places" },
  { value: "70+", label: "Rich Attributes" },
  { value: "Monthly", label: "Data Updates" },
];

export default function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden flex flex-col px-6 py-24 md:pb-28 md:pt-14">
      {/* Decorative blue glow blob */}
      <div
        className="absolute -bottom-[150px] -inset-x-100 h-[650px] -z-20 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, #bdd8f0 60%, #f2f6f8 60%, transparent 100%)",
          filter: "blur(40px)",
          opacity: "25%",
        }}
      />

      <div className="relative z-10 w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left column — copy */}
        <div className="flex flex-col">
          {/* Logos */}
          <div
            data-aos="fade-right"
            data-aos-delay="200"
            className="flex flex-col lg:flex-row items-center gap-3 sm:gap-4 mb-4"
          >
            <a href="https://navagis.com/" target="_blank">
              <Image
                src="/assets/images/Navagis_Logo.png"
                alt="Navagis"
                width={1280}
                height={281}
                className="h-6 sm:h-8.5 w-auto object-contain"
                priority
              />
            </a>
            <span className="hidden lg:block w-px h-6 sm:h-7 bg-slate-300" />
            <Image
              src="/assets/images/gmp.png"
              alt="Google Maps Platform"
              width={1020}
              height={104}
              className="h-6 sm:h-8.5 w-auto object-contain"
              priority
            />
          </div>

          {/* Heading */}
          <h1
            data-aos="fade-right"
            data-aos-delay="400"
            className="text-4xl text-center lg:text-left md:text-6xl font-bold text-slate-900 leading-tight mb-6"
          >
            Power Strategic Decisions With Places Insights
          </h1>

          {/* Subheading */}
          <p
            data-aos="fade-right"
            data-aos-delay="600"
            className="text-xl text-center  lg:text-left font-semibold text-[#424753] mb-10 lg:max-w-lg "
          >
            Securely combine your internal data with Google&apos;s
            planetary-scale POI insights.
          </p>

          <div
            data-aos="fade-right"
            data-aos-delay="800"
            className="flex flex-wrap justify-center lg:justify-start items-center gap-4"
          >
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-blue-btn text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 ease-out hover:bg-navy-dark hover:-translate-y-1 hover:shadow-[0_12px_24px_-8px_rgba(0,88,189,0.5)]"
            >
              Get Started
              <Icon icon="mdi:arrow-right" className="text-xl" />
            </a>
            <a
              href="#solutions"
              className="inline-block border-2 border-blue-btn bg-white text-blue-btn font-semibold px-8 py-4 rounded-xl transition-all duration-300 ease-out hover:bg-blue-50 hover:-translate-y-1 hover:shadow-[0_12px_24px_-8px_rgba(0,88,189,0.25)]"
            >
              Explore Use Cases
            </a>
          </div>
        </div>

        {/* Right column — hero image */}
        <div
          className="relative flex justify-center lg:justify-end"
          data-aos="fade-left"
        >
          <video
            style={{ boxShadow: "rgba(100, 100, 111, 0.2) 0px 7px 29px 0px" }}
            src="/assets/images/Hero_Section.mp4"
            autoPlay
            muted
            loop
            playsInline
            className="w-full max-w-lg h-auto rounded-3xl object-contain"
          />
        </div>
      </div>

      {/* Stats row */}
      <div
        data-aos="fade-up"
        className="relative z-10 w-full  max-w-6xl mx-auto mt-14 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 border border-slate-200 rounded-2xl bg-white/60 overflow-hidden"
        style={{ boxShadow: "rgba(149, 157, 165, 0.2) 0px 8px 24px" }}
      >
        {STATS.map((stat, i) => (
          <div
            key={stat.label}
            className="text-center px-8 py-8 transition-colors duration-300 hover:bg-blue-50"
          >
            <div data-aos="fade-up" data-aos-delay={150 + i * 100}>
              <StatNumber
                value={stat.value}
                className="text-3xl md:text-4xl font-bold text-blue-btn mb-2"
              />
              <p className="text-slate-500">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
