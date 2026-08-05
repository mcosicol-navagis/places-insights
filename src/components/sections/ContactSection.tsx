"use client";
import { useState } from "react";
import { Icon } from "@iconify/react";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import { useUtmTracker } from "@/hooks/useUtmTracker";

const APPSCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbwiNKFFc4UmszL59UDgWe1N8UPnLWjJ4YFqFDZw3WDKjFO0BdFtqP8ZoIubglX6sxBOaA/exec";
//DEV "https://script.google.com/macros/s/AKfycbz1hfZ1mCI9hvpwOLnCwBZQie0naOm6_yh7zEfyC97XfEP_Qe3nJ6-eqgCL-rguBVap/exec";

const RECAPTCHA_SITE_KEY = "6Le6-W4tAAAAAGWP5OcngWxbvnsi9AIed5dnuQYu";

function getRecaptchaToken(action: string): Promise<string> {
  return new Promise((resolve, reject) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (window as any).grecaptcha.ready(() => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (window as any).grecaptcha
        .execute(RECAPTCHA_SITE_KEY, { action })
        .then(resolve)
        .catch(reject);
    });
  });
}

const CHECKLIST = [
  "End-To-End Solution Development",
  "Complimentary Technical Support",
  "Implementation Advice",
  "Dev Documentation Guidance",
  "API Usage Optimization",
  "Flexible Payment Options",
  "Complimentary Billing Support",
];

const COMPANY_SIZE_OPTIONS = [
  "1–10",
  "11–50",
  "51–200",
  "201–500",
  "501–1,000",
  "1,000+",
];

type Status = "idle" | "loading" | "success" | "error";

type FormState = {
  email: string;
  firstName: string;
  lastName: string;
  companySize: string;
  companyName: string;
  role: string;
  phone: string;
  projectDetails: string;
};

const INITIAL_FORM: FormState = {
  email: "",
  firstName: "",
  lastName: "",
  companySize: "",
  companyName: "",
  role: "",
  phone: "",
  projectDetails: "",
};

function FormField({
  label,
  placeholder,
  type = "text",
  name,
  value,
  onChange,
  required,
}: {
  label: string;
  placeholder: string;
  type?: string;
  name: keyof FormState;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="block text-sm text-slate-700 mb-2">{label}</span>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder:text-slate-400 focus:border-blue-btn focus:ring-1 focus:ring-blue-btn"
      />
    </label>
  );
}

function FormSelect({
  label,
  options,
  name,
  value,
  onChange,
  required,
}: {
  label: string;
  options: string[];
  name: keyof FormState;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="block text-sm text-slate-700 mb-2">{label}</span>
      <div className="relative">
        <select
          name={name}
          value={value}
          onChange={onChange}
          className="w-full appearance-none rounded-lg border border-slate-300 px-4 py-2 pr-10 text-slate-900 focus:border-blue-btn focus:ring-1 focus:ring-blue-btn"
        >
          <option value="" disabled className="text-slate-200">
            Select company size
          </option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <Icon
          icon="mdi:chevron-down"
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xl text-slate-400"
        />
      </div>
    </label>
  );
}

function FormTextarea({
  label,
  placeholder,
  name,
  value,
  onChange,
}: {
  label: string;
  placeholder: string;
  name: keyof FormState;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
}) {
  return (
    <label className="block">
      <span className="block text-sm text-slate-700 mb-2">{label}</span>
      <textarea
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={4}
        className="w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder:text-slate-400 focus:border-blue-btn focus:ring-1 focus:ring-blue-btn resize-none"
      />
    </label>
  );
}

function StatusModal({
  status,
  onClose,
}: {
  status: "success" | "error";
  onClose: () => void;
}) {
  const isSuccess = status === "success";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <div
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative bg-white rounded-2xl shadow-2xl p-10 max-w-sm w-full text-center">
        <div
          className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5 ${
            isSuccess ? "bg-green-100" : "bg-red-100"
          }`}
        >
          <Icon
            icon={isSuccess ? "mdi:check-circle" : "mdi:alert-circle"}
            className={`text-4xl ${isSuccess ? "text-green-500" : "text-red-500"}`}
          />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">
          {isSuccess ? "Message sent!" : "Submission failed"}
        </h2>
        <p className="text-slate-500 text-sm mb-6">
          {isSuccess
            ? "Thanks for reaching out. We'll be in touch shortly to discuss how we can best support you."
            : "Something went wrong while sending your message. Please try again, or email us directly at contact@navagis.com."}
        </p>
        <button
          onClick={onClose}
          className="w-full bg-blue-btn hover:bg-navy-dark text-white text-sm font-semibold tracking-widest uppercase py-3 rounded-lg transition-colors"
        >
          {isSuccess ? "Close" : "Try Again"}
        </button>
      </div>
    </div>
  );
}

export default function ContactSection() {
  const utms = useUtmTracker();
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [status, setStatus] = useState<Status>("idle");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const recaptchaToken = await getRecaptchaToken("contact");

      const response = await fetch(APPSCRIPT_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify({
          type: "contact",
          ...form,
          ...utms,
          recaptchaToken,
        }),
      });

      const result = await response.json();
      if (result.result !== "success") throw new Error(result.error);

      setStatus("success");
      setForm(INITIAL_FORM);
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-gradient-to-br from-white to-blue-50 py-24 md:py-28"
    >
      {(status === "success" || status === "error") && (
        <StatusModal status={status} onClose={() => setStatus("idle")} />
      )}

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
            <a
              href="https://navagis.com/"
              target="_blank"
              className="hover:text-gray-800 hover:underline"
            >
              Navagis
            </a>{" "}
            bridges the gap between raw data and actionable intelligence. As a
            Google Cloud Premier Partner, we specialize in deploying Places
            Insights to help you accelerate market analysis and leverage
            predictive models at scale.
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
          <form className="space-y-6" onSubmit={handleSubmit}>
            <FormField
              label="Email *"
              placeholder="name@company.com"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
            />
            <div className="grid  md:grid-cols-2 gap-4">
              <FormField
                label="First Name *"
                placeholder="First Name"
                name="firstName"
                value={form.firstName}
                onChange={handleChange}
                required
              />
              <FormField
                label="Last Name *"
                placeholder="Last Name"
                name="lastName"
                value={form.lastName}
                onChange={handleChange}
                required
              />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <FormSelect
                label="Company size"
                options={COMPANY_SIZE_OPTIONS}
                name="companySize"
                value={form.companySize}
                onChange={handleChange}
                required
              />
              <FormField
                label="Company Name *"
                placeholder="Company"
                name="companyName"
                value={form.companyName}
                onChange={handleChange}
                required
              />
            </div>
            <FormField
              label="Role*"
              placeholder="Operations Manager"
              name="role"
              value={form.role}
              onChange={handleChange}
              required
            />
            <label className="block">
              <span className="block text-sm text-slate-700 mb-2">
                Phone Number
              </span>
              <PhoneInput
                international
                countryCallingCodeEditable={false}
                defaultCountry="US"
                value={form.phone}
                onChange={(val) =>
                  setForm((prev) => ({ ...prev, phone: val ?? "" }))
                }
                placeholder="(555) 000-0000"
                className="phone-input-wrapper w-full"
              />
            </label>
            <FormTextarea
              label="What are you looking to build?"
              placeholder="I'm looking to analyze competitive POI density around prospective retail locations to pick our next storefront..."
              name="projectDetails"
              value={form.projectDetails}
              onChange={handleChange}
            />

            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full bg-blue-btn text-white font-bold uppercase tracking-wide py-4 rounded-xl transition-all duration-300 ease-out hover:bg-navy-dark hover:-translate-y-1 hover:shadow-[0_12px_24px_-8px_rgba(0,88,189,0.5)] disabled:opacity-60 disabled:hover:translate-y-0 disabled:hover:shadow-none"
            >
              {status === "loading" ? "Submitting…" : "Submit"}
            </button>

            <p className="text-center text-sm text-slate-500">
              Protected by reCAPTCHA —{" "}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                className="underline"
              >
                Privacy Policy
              </a>{" "}
              &{" "}
              <a
                href="https://policies.google.com/terms"
                target="_blank"
                className="underline"
              >
                Terms of Service
              </a>
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
