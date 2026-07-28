import { Icon } from "@iconify/react";

const RESOURCES = [
  {
    video: "/assets/images/Austin_Blog.webm",
    category: "Blog",
    title: "Predicting Real Estate Value in Austin",
    description:
      "Combining Places Insights with BigQuery predicts Austin home values with 86% accuracy, showing that the quality of nearby neighborhood amenities are the strongest drivers of property value.",
    cta: "Read the Blog",
  },
  {
    video: "/assets/images/Hero_Section.webm",
    category: "Blog",
    title: "Analyzing Tokyo and Yokkaichi Real Estate",
    description:
      "Integrating Places Insights with BigQuery ML maps hyper-local amenity densities across Tokyo and Yokkaichi, revealing how differing regional micro-environments directly dictate land values.",
    cta: "Read the Blog",
  },
  {
    video: "/assets/images/Dev_Doc.webm",
    category: "Documentation",
    title: "Developer Documentation",
    description:
      "Detailed technical guides and reference architecture to securely join Google's high-density POI data with corporate datasets directly inside BigQuery environments.",
    cta: "Explore",
  },
];

export default function ResourcesSection() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14" data-aos="fade-up">
          <span className="inline-flex items-center gap-2 bg-blue-50 text-blue-btn border border-blue-200 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse-dot" />
            Resources
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900">
            Go further.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {RESOURCES.map((r, i) => (
            <div
              key={r.title}
              className="rounded-3xl border border-slate-200 bg-slate-50 overflow-hidden"
              data-aos="fade-up"
              data-aos-delay={i * 100}
            >
              <video
                src={r.video}
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-56 object-cover bg-slate-900"
              />
              <div className="p-6">
                <span className="text-xs font-bold uppercase tracking-widest text-blue-btn">
                  {r.category}
                </span>
                <h3 className="text-2xl font-bold text-slate-900 mt-2 mb-3">
                  {r.title}
                </h3>
                <p className="text-slate-600 mb-5">{r.description}</p>
                <a
                  href="#"
                  className="inline-flex items-center gap-1 font-bold text-blue-btn hover:underline"
                >
                  {r.cta}
                  <Icon icon="mdi:arrow-right" className="text-lg" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
