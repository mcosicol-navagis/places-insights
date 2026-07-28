"use client";
import { Icon } from "@iconify/react";

const CHECKLIST = [
  "End-To-End Solution Development",
  "Complimentary Technical Support",
  "Implementation Advice",
  "Dev Documentation Guidance",
  "API Usage Optimization",
  "Flexible Payment Options",
  "Complimentary Billing Support",
];

function FormField({
  label,
  placeholder,
  type = "text",
}: {
  label: string;
  placeholder: string;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="block text-sm text-slate-700 mb-2">{label}</span>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder:text-slate-400 focus:border-blue-btn focus:ring-1 focus:ring-blue-btn"
      />
    </label>
  );
}

function FormTextarea({
  label,
  placeholder,
}: {
  label: string;
  placeholder: string;
}) {
  return (
    <label className="block">
      <span className="block text-sm text-slate-700 mb-2">{label}</span>
      <textarea
        placeholder={placeholder}
        rows={4}
        className="w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder:text-slate-400 focus:border-blue-btn focus:ring-1 focus:ring-blue-btn resize-none"
      />
    </label>
  );
}

export default function ContactSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white to-blue-50 py-28">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-16 items-start">
        <div data-aos="fade-right">
          <span className="inline-flex items-center gap-2 bg-blue-50 text-blue-btn border border-blue-200 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse-dot" />
            Enterprise-Grade Solutions
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-slate-900">Ready to build?</span>
            <br />
            <span className="text-blue-btn">Let&apos;s talk strategy.</span>
          </h2>
          <p className="text-lg text-slate-600 mb-10 max-w-lg">
            Navagis bridges the gap between raw data and actionable
            intelligence. As a Google Cloud Premiere Partner, we specialize in
            deploying Places Insights to help you accelerate market analysis and
            leverage predictive models at scale.
          </p>
          <ul className="space-y-5">
            {CHECKLIST.map((item) => (
              <li key={item} className="flex items-center gap-4">
                <Icon
                  icon="mdi:check-circle-outline"
                  className="text-2xl text-slate-900 flex-shrink-0"
                />
                <span className="text-lg text-slate-700">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div
          className="bg-white rounded-3xl shadow-xl p-8 md:p-12"
          data-aos="fade-left"
        >
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <FormField
              label="Email *"
              placeholder="name@company.com"
              type="email"
            />
            <div className="grid grid-cols-2 gap-4">
              <FormField label="First Name *" placeholder="First Name" />
              <FormField label="Last Name *" placeholder="Last Name" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <FormField
                label="Company size *"
                placeholder="e.g. 11-50 employees"
              />
              <FormField label="Company Name *" placeholder="Company" />
            </div>
            <FormField label="Role*" placeholder="Operations Manager" />
            <FormField
              label="Phone Number *"
              placeholder="+1 (555) 000-0000"
              type="tel"
            />
            <FormTextarea
              label="What are you looking to build?"
              placeholder="Tell us about your project..."
            />

            <button
              type="submit"
              className="w-full bg-blue-btn text-white font-bold uppercase tracking-wide py-4 rounded-xl transition-all duration-300 ease-out hover:bg-navy-dark hover:-translate-y-1 hover:shadow-[0_12px_24px_-8px_rgba(0,88,189,0.5)]"
            >
              Register Now
            </button>

            <p className="text-center text-sm text-slate-500">
              Protected by reCAPTCHA —{" "}
              <a href="#" className="underline">
                Privacy Policy
              </a>{" "}
              &{" "}
              <a href="#" className="underline">
                Terms of Service
              </a>
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
