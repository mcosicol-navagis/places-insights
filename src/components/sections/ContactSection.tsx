"use client";
import { useEffect, useRef, useState } from "react";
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

const INTEREST_OPTIONS = [
  "Retail & Site Selection",
  "Logistics & Fulfillment",
  "Geospatial Analytics",
  "Brand & Reputation Intelligence",
  "Public Safety & Civic Use",
  "Market Research & Advertising",
];

const DISCUSS_OPTIONS = [
  "Implementation Timeline",
  "Pricing & Licensing",
  "Data Integration",
  "Technical Support",
  "Custom Solutions",
  "Partnership Opportunities",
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

function MultiSelectDropdown({
  placeholder,
  options,
}: {
  placeholder: string;
  options: string[];
}) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const toggleOption = (option: string) => {
    setSelected((prev) =>
      prev.includes(option)
        ? prev.filter((o) => o !== option)
        : [...prev, option],
    );
  };

  const label =
    selected.length === 0 ? placeholder : `${selected.length} selected`;

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={`w-full flex items-center justify-between rounded-xl border-2 px-5 py-4 text-left transition-colors ${
          open ? "border-blue-btn" : "border-slate-200"
        }`}
      >
        <span
          className={
            selected.length === 0 ? "text-slate-400" : "text-slate-900"
          }
        >
          {label}
        </span>
        <Icon
          icon={open ? "mdi:chevron-up" : "mdi:chevron-down"}
          className="text-xl text-slate-400 flex-shrink-0"
        />
      </button>

      {open && (
        <div className="absolute z-20 mt-2 w-full rounded-2xl border border-slate-100 bg-white shadow-xl overflow-hidden">
          {options.map((option) => {
            const checked = selected.includes(option);
            return (
              <label
                key={option}
                className="flex items-center gap-4 px-6 py-4 cursor-pointer hover:bg-slate-50 transition-colors"
              >
                <span
                  className={`flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-md border ${
                    checked
                      ? "border-blue-btn bg-blue-btn"
                      : "border-slate-300 bg-white"
                  }`}
                >
                  {checked && (
                    <Icon
                      icon="mdi:check-bold"
                      className="text-xs text-white"
                    />
                  )}
                </span>
                <input
                  type="checkbox"
                  className="sr-only"
                  checked={checked}
                  onChange={() => toggleOption(option)}
                />
                <span className="text-slate-800">{option}</span>
              </label>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function ContactSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white to-blue-50 py-28">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-16 items-start">
        <div data-aos="fade-right">
          <span className="inline-flex items-center gap-2 bg-blue-50 text-blue-btn border border-blue-200 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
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
              <FormField label="First Name *" placeholder="John" />
              <FormField label="Last Name *" placeholder="Doe" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <FormField
                label="Company size *"
                placeholder="e.g. 11-50 employees"
              />
              <FormField label="Company Name *" placeholder="Acme Inc." />
            </div>
            <FormField label="Role*" placeholder="Operations Manager" />
            <FormField
              label="Phone Number *"
              placeholder="+1 (555) 000-0000"
              type="tel"
            />
            <MultiSelectDropdown
              placeholder="I'm interested in hearing about (Select all that apply)"
              options={INTEREST_OPTIONS}
            />
            <MultiSelectDropdown
              placeholder="What else would you like to discuss"
              options={DISCUSS_OPTIONS}
            />

            <button
              type="submit"
              className="w-full bg-blue-btn text-white font-bold uppercase tracking-wide py-4 rounded-xl hover:bg-navy-dark transition-colors"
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
