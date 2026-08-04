import QuestionFlip from "@/components/QuestionFlip";

export default function BenefitsSection() {
  return (
    <section className="py-24 md:py-28 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center ">
          <span
            data-aos="fade-up"
            className="inline-flex items-center gap-2 bg-blue-50 text-blue-btn border border-blue-200 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse-dot" />
            Real-World Context At Scale
          </span>
          <h2
            data-aos="fade-up"
            className="text-4xl md:text-5xl font-bold text-slate-900 mb-10"
          >
            Uncover the &quot;Why&quot; Behind
            <br />
            Your Business Performance
          </h2>

          <div className="mb-18 pt-8" data-aos="fade-up">
            <QuestionFlip />
          </div>

          <p
            data-aos="fade-up"
            className="text-black-text text-xl max-w-[950px] mx-auto"
          >
            Access Google{"'"}s comprehensive and regularly updated Places data
            for your analysis. Places Insights in BigQuery brings{" "}
            <strong>real-world context to your analytics</strong>, helping you
            reveal hidden success drivers, forecast revenue, and select sites
            with data-driven conviction.
          </p>
        </div>
      </div>
    </section>
  );
}
