import Image from "next/image";
import { Icon } from "@iconify/react";

const RESOURCES = [
  {
    video: "/assets/images/Austin_Blog.mp4",
    category: "Blog",
    title: "Predicting Real Estate Value in Austin",
    description:
      "Combining Places Insights with BigQuery predicts Austin home values with 86% accuracy, showing that the quality of nearby neighborhood amenities are the strongest drivers of property value.",
    cta: "Read the Blog",
    url: "https://mapsplatform.google.com/resources/blog/predicting-real-estate-value-in-austin-a-geospatial-analysis-with-places-insights-in-bigquery/",
  },
  {
    image: "/assets/images/Tokyo_Blog.png",
    category: "Blog",
    title: "Analyzing Tokyo and Yokkaichi Real Estate",
    description:
      "Integrating Places Insights with BigQuery ML maps hyper-local amenity densities across Tokyo and Yokkaichi, revealing how differing regional micro-environments directly dictate land values.",
    cta: "Read the Blog",
    url: "https://mapsplatform.google.com/resources/blog/from-location-to-valuation-analyzing-real-estate-with-places-insights-in-bigquery/",
  },
  {
    video: "/assets/images/Dev_Doc.mp4",
    category: "Documentation",
    title: "Developer Documentation",
    description:
      "Detailed technical guides and reference architecture to securely join Google's high-density POI data with corporate datasets directly inside BigQuery environments.",
    cta: "Explore",
    url: "https://developers.google.com/maps/documentation/placesinsights",
  },
];

export default function ResourcesSection() {
  return (
    <section className="py-24 md:py-28 px-6">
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

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {RESOURCES.map((r, i) => (
            <div
              key={r.title}
              data-aos="fade-up"
              data-aos-delay={i * 100}
              className="h-full"
            >
              <a
                href={r.url}
                target="_blank"
                className="h-full flex flex-col rounded-3xl border border-slate-200 bg-slate-50 overflow-hidden transition-all duration-300 ease-out hover:-translate-y-1 hover:border-slate-300 hover:shadow-[0_20px_40px_-12px_rgba(0,0,0,0.15)]"
              >
                {r.image ? (
                  <div className="relative w-full h-56 bg-slate-900">
                    <Image
                      src={r.image}
                      alt={r.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <video
                    src={r.video}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-56 object-cover bg-slate-900"
                  />
                )}
                <div className="p-6 flex flex-col flex-1">
                  <span className="text-xs font-bold uppercase tracking-widest text-blue-btn">
                    {r.category}
                  </span>
                  <h3 className="text-2xl font-bold text-slate-900 mt-2 mb-3">
                    {r.title}
                  </h3>
                  <p className="text-slate-600 mb-5">{r.description}</p>
                  <button className="inline-flex items-center gap-1 font-bold text-blue-btn hover:underline mt-auto">
                    {r.cta}
                    <Icon icon="mdi:arrow-right" className="text-lg" />
                  </button>
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
