import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import axios from "axios";
import { AnimatePresence, motion } from "framer-motion";
import { toast } from "sonner";
import {
  Check,
  ClipboardList,
  CircleAlert,
  Loader2,
  Phone,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import Reveal, { EASE } from "../components/Reveal";
import { COMPANY, SERVICES } from "../data/content";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const TIME_SLOTS = [
  "Morning (8–11 AM)",
  "Midday (11 AM–2 PM)",
  "Afternoon (2–5 PM)",
  "Evening (5–8 PM)",
  "Flexible",
];

const schema = z.object({
  fullName: z.string().min(2, "Please enter your full name"),
  email: z.string().email("Enter a valid email address"),
  phone: z.string().regex(/^\+?[0-9\s().-]{7,25}$/, "Enter a valid phone number"),
  address: z.string().min(8, "Enter your full home address"),
  serviceCategory: z.string().min(1, "Select a service category"),
  preferredDate: z.string().min(1, "Choose a preferred date"),
  preferredTime: z.string().min(1),
  urgency: z.enum(["standard", "emergency"]),
  description: z.string().min(10, "Tell us a little more — at least 10 characters"),
});

const inputClass =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-navy outline-none transition-colors duration-300 placeholder:text-slate-400 focus:border-sky-500 focus:ring-2 focus:ring-sky-100";

function FieldError({ message }) {
  if (!message) return null;
  return <p className="mt-1.5 text-xs font-medium text-rose-600">{message}</p>;
}

const DISPATCH_STEPS = [
  {
    icon: ClipboardList,
    title: "You submit the request",
    text: "Tell us what's wrong and when works for you — it takes under two minutes.",
  },
  {
    icon: UserCheck,
    title: "A master tech is assigned",
    text: "Our dispatcher matches the right licensed specialist to your job and confirms by phone.",
  },
  {
    icon: ShieldCheck,
    title: "Fixed, guaranteed",
    text: "Upfront quote, photo-documented repair, 30-day workmanship warranty.",
  },
];

export default function RequestService() {
  const [searchParams] = useSearchParams();
  const preselected = searchParams.get("service");
  const defaultCategory =
    SERVICES.find((s) => s.id === preselected)?.name || "";

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [result, setResult] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      address: "",
      serviceCategory: defaultCategory,
      preferredDate: "",
      preferredTime: TIME_SLOTS[0],
      urgency: "standard",
      description: "",
    },
  });

  const urgency = watch("urgency");
  const today = new Date().toISOString().split("T")[0];

  const onSubmit = async (values) => {
    setSubmitting(true);
    setSubmitError("");
    try {
      const { data } = await axios.post(`${API}/service-requests`, values);
      setResult({ ...data, ...values });
      window.scrollTo({ top: 0, behavior: "auto" });
      toast.success(`Request ${data.bookingId} confirmed`);
    } catch (err) {
      const detail = err?.response?.status === 422 ? "Please review the highlighted fields." : "";
      setSubmitError(`We couldn't submit your request. ${detail} Please try again.`);
      toast.error("Submission failed — please try again");
    } finally {
      setSubmitting(false);
    }
  };

  const dismissConfirmation = () => {
    setResult(null);
    reset({
      fullName: "",
      email: "",
      phone: "",
      address: "",
      serviceCategory: "",
      preferredDate: "",
      preferredTime: TIME_SLOTS[0],
      urgency: "standard",
      description: "",
    });
  };

  const serviceLabel = (name) => SERVICES.find((s) => s.name === name)?.name || name;

  return (
    <section className="pb-20 pt-28 lg:pb-28 lg:pt-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-sky-700">
            Service Request
          </p>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            Book a technician in under two minutes.
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            Tell us what your home needs — a dispatcher confirms every request by phone before a
            technician is rolled.
          </p>
        </Reveal>

        <AnimatePresence mode="wait">
          {result ? (
            <motion.div
              key="confirmation"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              data-testid="service-request-confirmation-screen"
              className="mx-auto mt-12 max-w-2xl"
            >
              <div className="rounded-[2rem] border border-slate-200/80 bg-white p-8 text-center shadow-xl shadow-sky-950/5 sm:p-12">
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.15 }}
                  className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500 text-white"
                >
                  <Check className="h-8 w-8" strokeWidth={3} />
                </motion.span>
                <h2 className="mt-6 text-2xl font-extrabold tracking-tight sm:text-3xl">
                  Request confirmed.
                </h2>
                <p className="mt-3 text-slate-600">
                  Your service request is in our dispatch queue. A dispatcher will call you shortly
                  to confirm your arrival window.
                </p>
                <p
                  data-testid="confirmation-booking-id"
                  className="mx-auto mt-5 w-fit rounded-full border border-sky-200 bg-glacier-soft px-5 py-2 font-mono text-sm font-bold tracking-widest text-sky-700"
                >
                  BOOKING {result.bookingId}
                </p>

                <div className="mt-8 grid gap-3 rounded-2xl border border-slate-100 bg-[#F8FAFC] p-6 text-left text-sm">
                  {[
                    ["Service", serviceLabel(result.serviceCategory)],
                    [
                      "Preferred date",
                      new Date(`${result.preferredDate}T00:00:00`).toLocaleDateString("en-US", {
                        weekday: "long",
                        month: "long",
                        day: "numeric",
                        year: "numeric",
                      }),
                    ],
                    ["Time slot", result.preferredTime],
                    ["Urgency", result.urgency === "emergency" ? "Emergency (24/7 line)" : "Standard"],
                    ["Service address", result.address],
                  ].map(([label, value]) => (
                    <div key={label} className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-6">
                      <span className="font-medium text-slate-500">{label}</span>
                      <span className="font-semibold text-navy sm:text-right">{value}</span>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  data-testid="confirmation-dismiss-button"
                  onClick={dismissConfirmation}
                  className="mt-8 inline-flex items-center rounded-full bg-navy px-8 py-3.5 font-semibold text-white transition-colors duration-300 hover:bg-glacier"
                >
                  Done
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="mt-12 grid gap-8 lg:grid-cols-12"
            >
              {/* Form */}
              <div className="lg:col-span-8">
                <form
                  data-testid="service-request-form"
                  onSubmit={handleSubmit(onSubmit)}
                  noValidate
                  className="rounded-[2rem] border border-slate-200/80 bg-white p-7 shadow-sm sm:p-10"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="fullName" className="text-sm font-semibold text-navy">
                        Customer full name
                      </label>
                      <input
                        id="fullName"
                        data-testid="service-request-name"
                        {...register("fullName")}
                        placeholder="Jane Holloway"
                        className={`mt-2 ${inputClass}`}
                      />
                      <FieldError message={errors.fullName?.message} />
                    </div>
                    <div>
                      <label htmlFor="email" className="text-sm font-semibold text-navy">
                        Email address
                      </label>
                      <input
                        id="email"
                        type="email"
                        data-testid="service-request-email"
                        {...register("email")}
                        placeholder="jane@example.com"
                        className={`mt-2 ${inputClass}`}
                      />
                      <FieldError message={errors.email?.message} />
                    </div>
                    <div>
                      <label htmlFor="phone" className="text-sm font-semibold text-navy">
                        Phone number
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        data-testid="service-request-phone"
                        {...register("phone")}
                        placeholder="+1 (555) 010-2030"
                        className={`mt-2 ${inputClass}`}
                      />
                      <FieldError message={errors.phone?.message} />
                    </div>
                    <div>
                      <label htmlFor="serviceCategory" className="text-sm font-semibold text-navy">
                        Service category
                      </label>
                      <select
                        id="serviceCategory"
                        data-testid="service-request-category-select"
                        {...register("serviceCategory")}
                        className={`mt-2 ${inputClass}`}
                      >
                        <option value="">Select a service…</option>
                        {SERVICES.map((s) => (
                          <option key={s.id} value={s.name}>
                            {s.name}
                          </option>
                        ))}
                      </select>
                      <FieldError message={errors.serviceCategory?.message} />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="address" className="text-sm font-semibold text-navy">
                        Home address
                      </label>
                      <input
                        id="address"
                        data-testid="service-request-address"
                        {...register("address")}
                        placeholder="1420 Alder Street, Apt 3, Portland, OR 97205"
                        className={`mt-2 ${inputClass}`}
                      />
                      <FieldError message={errors.address?.message} />
                    </div>
                    <div>
                      <label htmlFor="preferredDate" className="text-sm font-semibold text-navy">
                        Preferred appointment date
                      </label>
                      <input
                        id="preferredDate"
                        type="date"
                        min={today}
                        data-testid="service-request-date"
                        {...register("preferredDate")}
                        className={`mt-2 ${inputClass}`}
                      />
                      <FieldError message={errors.preferredDate?.message} />
                    </div>
                    <div>
                      <label htmlFor="preferredTime" className="text-sm font-semibold text-navy">
                        Preferred time slot
                      </label>
                      <select
                        id="preferredTime"
                        data-testid="service-request-time-select"
                        {...register("preferredTime")}
                        className={`mt-2 ${inputClass}`}
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <span className="text-sm font-semibold text-navy">Urgency</span>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {[
                          { value: "standard", label: "Standard booking" },
                          { value: "emergency", label: "Emergency — ASAP" },
                        ].map((option) => (
                          <button
                            key={option.value}
                            type="button"
                            data-testid={`service-request-urgency-${option.value}`}
                            onClick={() => setValue("urgency", option.value, { shouldValidate: true })}
                            className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors duration-300 ${
                              urgency === option.value
                                ? "border-navy bg-navy text-white"
                                : "border-slate-300 bg-white text-slate-600 hover:border-sky-400 hover:text-sky-700"
                            }`}
                          >
                            {option.label}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="description" className="text-sm font-semibold text-navy">
                        Description of the problem
                      </label>
                      <textarea
                        id="description"
                        rows={5}
                        data-testid="service-request-description"
                        {...register("description")}
                        placeholder="The kitchen sink has been draining slowly for a week and there's a damp smell under the cabinet…"
                        className={`mt-2 ${inputClass} resize-y`}
                      />
                      <FieldError message={errors.description?.message} />
                    </div>
                  </div>

                  {submitError && (
                    <div
                      data-testid="service-request-error-banner"
                      className="mt-6 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700"
                    >
                      <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" />
                      {submitError}
                    </div>
                  )}

                  <button
                    type="submit"
                    data-testid="service-request-submit-button"
                    disabled={submitting}
                    className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-navy py-4 font-semibold text-white transition-colors duration-300 hover:bg-glacier disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Submitting…
                      </>
                    ) : (
                      "Submit Request"
                    )}
                  </button>
                  <p className="mt-3 text-center text-xs text-slate-400">
                    No payment is taken online. Your request is saved to our dispatch system and
                    confirmed by phone.
                  </p>
                </form>
              </div>

              {/* Trust sidebar */}
              <aside className="lg:col-span-4">
                <div className="lg:sticky lg:top-28">
                  <div className="rounded-[2rem] border border-slate-200/80 bg-white p-7 shadow-sm">
                    <h2 className="font-jakarta text-lg font-bold">How dispatch works</h2>
                    <ol className="mt-6 space-y-6">
                      {DISPATCH_STEPS.map(({ icon: Icon, title, text }, i) => (
                        <li key={title} className="relative flex gap-4">
                          {i < DISPATCH_STEPS.length - 1 && (
                            <span
                              className="absolute left-[21px] top-11 h-full w-px bg-slate-200"
                              aria-hidden="true"
                            />
                          )}
                          <span className="relative z-10 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-glacier-soft text-glacier">
                            <Icon className="h-5 w-5" />
                          </span>
                          <div>
                            <p className="text-sm font-bold text-navy">
                              <span className="mr-1.5 font-mono text-xs text-sky-600">0{i + 1}</span>
                              {title}
                            </p>
                            <p className="mt-1 text-sm leading-relaxed text-slate-600">{text}</p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="relative mt-6 overflow-hidden rounded-[2rem] bg-navy p-7">
                    <div className="texture-grid-dark absolute inset-0" aria-hidden="true" />
                    <div className="relative">
                      <h2 className="font-jakarta text-lg font-bold text-white">Home emergency?</h2>
                      <p className="mt-2 text-sm text-slate-300">
                        Burst pipe, no heat, power out — reach a live dispatcher any hour, any day.
                      </p>
                      <a
                        href={`tel:${COMPANY.emergencyPhone.replace(/[^+\d]/g, "")}`}
                        className="mt-5 inline-flex items-center gap-2 rounded-full bg-sky-500 px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-sky-400"
                      >
                        <Phone className="h-4 w-4" />
                        {COMPANY.emergencyPhone}
                      </a>
                    </div>
                  </div>
                </div>
              </aside>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
