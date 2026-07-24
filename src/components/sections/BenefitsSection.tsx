import QuestionFlip from "@/components/QuestionFlip";

export default function BenefitsSection() {
  return (
    <section className="py-6 mt-20 mb-10 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <span
            data-aos="fade-up"
            className="inline-flex items-center gap-2 bg-blue-50 text-blue-btn border border-blue-200 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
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
            className="text-black-text text-lg max-w-4xl mx-auto"
          >
            <span className="font-bold text-black-text">
              Access Google&apos;s updated Places data for analysis. <br />
            </span>{" "}
            Places Insights in BigQuery adds context to analytics, revealing
            success drivers, forecasting revenue, and selecting sites with
            conviction.
          </p>
        </div>
      </div>
    </section>
  );
}
