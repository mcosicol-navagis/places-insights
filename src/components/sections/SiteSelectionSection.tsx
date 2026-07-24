import Image from "next/image";
import { Icon } from "@iconify/react";

const BULLETS = [
  "Quantify local demand using custom vibrancy scores and demographic activity.",
  "Replicate top performing locations by isolating the environmental drivers.",
  "Optimize infrastructure or asset placement based on proximity to key amenities.",
];

export default function SiteSelectionSection() {
  return (
    <section className="px-6 mb-34  ">
      <div
        className="max-w-6xl  mx-auto rounded-[32px] px-8 py-12 md:px-16 md:py-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        style={{
          background: "linear-gradient(135deg, #0058BD 0%, #0D4381 100%)",
        }}
        data-aos="fade-up"
      >
        <div className="relative flex justify-center" data-aos="fade-right">
          <Image
            src="/assets/images/Container1.png"
            alt="Strategic Site Selection dashboard"
            width={700}
            height={692}
            className="w-full max-w-md scale-110 h-auto object-contain"
          />
        </div>

        <div>
          <h2
            className="text-3xl md:text-4xl font-bold text-white mb-4"
            data-aos="fade-left"
            data-aos-delay="0"
          >
            Strategic Site Selection
          </h2>
          <p
            className="text-xl italic text-blue-100 mb-8"
            data-aos="fade-left"
            data-aos-delay="100"
          >
            Stop searching for vacant lots. Start finding thriving ecosystems.
          </p>
          <ul className="space-y-6">
            {BULLETS.map((b, i) => (
              <li
                key={b}
                className="flex items-start gap-4"
                data-aos="fade-left"
                data-aos-delay={200 + i * 100}
              >
                <span className="mt-0.5 w-10 h-10 rounded-full bg-[#173C87]   flex items-center justify-center flex-shrink-0">
                  <Icon
                    icon="simple-line-icons:check"
                    className="text-white text-2xl"
                  />
                </span>
                <span className="text-blue-50 text-lg">{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
