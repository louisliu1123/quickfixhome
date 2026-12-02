import { useMemo, useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import {
  CircleAlert,
  Clock,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import Reveal from "../components/Reveal";
import { COMPANY } from "../data/content";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const inputClass =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-navy outline-none transition-colors duration-300 placeholder:text-slate-400 focus:border-sky-500 focus:ring-2 focus:ring-sky-100";

const ZONES = ["Portland Metro", "Beaverton", "Lake Oswego", "Vancouver, WA", "Gresham", "Hillsboro"];

const SUBJECTS = ["General inquiry", "Booking help", "Quote follow-up", "Feedback", "Partnership"];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: SUBJECTS[0],
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [success, setSuccess] = useState(null);

  const openNow = useMemo(() => {
    const now = new Date();
    const day = now.getDay();
    const hour = now.getHours() + now.getMinutes() / 60;
    if (day >= 1 && day <= 5) return hour >= 7 && hour < 20;
    if (day === 6) return hour >= 8 && hour < 18;
    return false;
  }, []);

  const setField = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2) next.name = "Please enter your name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Enter a valid email address";
    if (form.phone && !/^\+?[0-9\s().-]{7,25}$/.test(form.phone))
      next.phone = "Enter a valid phone number";
    if (form.message.trim().length < 10)
      next.message = "Tell us a little more — at least 10 characters";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");
    if (!validate()) return;
    setSubmitting(true);
    try {
      const { data } = await axios.post(`${API}/contact-inquiries`, {
        ...form,
        phone: form.phone || null,
      });
      setSuccess(data);
      toast.success(`Message ${data.inquiryId} received`);
      setForm({ name: "", email: "", phone: "", subject: SUBJECTS[0], message: "" });
    } catch (err) {
      setSubmitError("We couldn't send your message. Please try again or call us directly.");
      toast.error("Message failed to send");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section className="pb-20 pt-28 lg:pb-28 lg:pt-36">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-sky-700">
              Contact & Dispatch
            </p>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              Talk to a human, any hour.
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              Questions about a repair, a quote or a booking? Our dispatch team answers around the
              clock — and yes, a real person picks up.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-8 lg:grid-cols-5">
            {/* Info */}
            <div className="space-y-4 lg:col-span-2">
              <Reveal className="h-full">
                <div className="h-full rounded-[2rem] border border-slate-200/80 bg-white p-7">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-glacier-soft text-glacier">
                    <Phone className="h-5 w-5" />
                  </span>
                  <h2 className="mt-4 text-lg font-bold">Call dispatch</h2>
                  <a
                    href={`tel:${COMPANY.phone.replace(/[^+\d]/g, "")}`}
                    className="mt-1 block text-sm font-semibold text-navy transition-colors hover:text-sky-700"
                  >
                    {COMPANY.phone}
                  </a>
                  <p className="mt-1 text-xs text-slate-500">
                    24/7 emergency line:{" "}
                    <span className="font-semibold text-navy">{COMPANY.emergencyPhone}</span>
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.07} className="h-full">
                <div className="h-full rounded-[2rem] border border-slate-200/80 bg-white p-7">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-glacier-soft text-glacier">
                    <Mail className="h-5 w-5" />
                  </span>
                  <h2 className="mt-4 text-lg font-bold">Email us</h2>
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="mt-1 block text-sm font-semibold text-navy transition-colors hover:text-sky-700"
                  >
                    {COMPANY.email}
                  </a>
                  <p className="mt-1 text-xs text-slate-500">Replies within one business day</p>
                </div>
              </Reveal>

              <Reveal delay={0.14} className="h-full">
                <div className="h-full rounded-[2rem] border border-slate-200/80 bg-white p-7">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-glacier-soft text-glacier">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <h2 className="mt-4 text-lg font-bold">Headquarters</h2>
                  <p className="mt-1 text-sm font-semibold text-navy">{COMPANY.address}</p>
                </div>
              </Reveal>

              <Reveal delay={0.21} className="h-full">
                <div className="h-full rounded-[2rem] border border-slate-200/80 bg-white p-7">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-glacier-soft text-glacier">
                    <Clock className="h-5 w-5" />
                  </span>
                  <div className="mt-4 flex items-center justify-between gap-3">
                    <h2 className="text-lg font-bold">Business hours</h2>
                    <span
                      data-testid="open-now-badge"
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold ${
                        openNow
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          openNow ? "bg-emerald-500" : "bg-slate-400"
                        }`}
                      />
                      {openNow ? "Open now" : "Closed — 24/7 line active"}
                    </span>
                  </div>
                  <ul className="mt-3 space-y-2 text-sm">
                    {COMPANY.hours.map((row) => (
                      <li key={row.days} className="flex justify-between gap-4">
                        <span className="text-slate-500">{row.days}</span>
                        <span className="font-semibold text-navy">{row.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>

            {/* Form */}
            <Reveal delay={0.1} className="lg:col-span-3">
              <form
                data-testid="contact-inquiry-form"
                onSubmit={onSubmit}
                noValidate
                className="h-full rounded-[2rem] border border-slate-200/80 bg-white p-7 shadow-sm sm:p-10"
              >
                <h2 className="text-xl font-bold">Send us a message</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Saved straight to our dispatch desk — we reply within one business day.
                </p>

                <div className="mt-7 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contactName" className="text-sm font-semibold text-navy">
                      Your name
                    </label>
                    <input
                      id="contactName"
                      data-testid="contact-input-name"
                      value={form.name}
                      onChange={setField("name")}
                      placeholder="Jane Holloway"
                      className={`mt-2 ${inputClass}`}
                    />
                    {errors.name && <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="contactEmail" className="text-sm font-semibold text-navy">
                      Email address
                    </label>
                    <input
                      id="contactEmail"
                      type="email"
                      data-testid="contact-input-email"
                      value={form.email}
                      onChange={setField("email")}
                      placeholder="jane@example.com"
                      className={`mt-2 ${inputClass}`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.email}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="contactPhone" className="text-sm font-semibold text-navy">
                      Phone <span className="font-normal text-slate-400">(optional)</span>
                    </label>
                    <input
                      id="contactPhone"
                      type="tel"
                      data-testid="contact-input-phone"
                      value={form.phone}
                      onChange={setField("phone")}
                      placeholder="+1 (555) 010-2030"
                      className={`mt-2 ${inputClass}`}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.phone}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="contactSubject" className="text-sm font-semibold text-navy">
                      Subject
                    </label>
                    <select
                      id="contactSubject"
                      data-testid="contact-input-subject"
                      value={form.subject}
                      onChange={setField("subject")}
                      className={`mt-2 ${inputClass}`}
                    >
                      {SUBJECTS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="contactMessage" className="text-sm font-semibold text-navy">
                      Message
                    </label>
                    <textarea
                      id="contactMessage"
                      rows={5}
                      data-testid="contact-input-message"
                      value={form.message}
                      onChange={setField("message")}
                      placeholder="How can we help?…"
                      className={`mt-2 ${inputClass} resize-y`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.message}</p>
                    )}
                  </div>
                </div>

                {submitError && (
                  <div
                    data-testid="contact-error-banner"
                    className="mt-6 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700"
                  >
                    <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" />
                    {submitError}
                  </div>
                )}

                {success && (
                  <div
                    data-testid="contact-success-banner"
                    className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700"
                  >
                    <span className="font-bold">Message received.</span> Reference{" "}
                    <span className="font-mono font-bold">{success.inquiryId}</span> — our team will
                    contact you shortly.
                  </div>
                )}

                <button
                  type="submit"
                  data-testid="contact-submit-button"
                  disabled={submitting}
                  className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-navy px-8 py-4 font-semibold text-white transition-colors duration-300 hover:bg-glacier disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending…
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Coverage / location */}
      <section className="pb-20 lg:pb-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2.5rem] bg-navy">
              <div className="texture-grid-dark absolute inset-0" aria-hidden="true" />
              <div className="relative grid items-center gap-10 p-10 sm:p-14 lg:grid-cols-2 lg:p-16">
                <div>
                  <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-sky-300">
                    Company Location
                  </p>
                  <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white">
                    Service coverage.
                  </h2>
                  <p className="mt-4 max-w-md leading-relaxed text-slate-300">
                    Headquartered in Portland with a 45-minute emergency response perimeter across
                    the metro area.
                  </p>
                  <div className="mt-7 flex flex-wrap gap-2.5">
                    {ZONES.map((zone) => (
                      <span
                        key={zone}
                        className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm text-white"
                      >
                        {zone}
                      </span>
                    ))}
                  </div>
                  <p className="mt-7 text-sm text-slate-400">
                    {COMPANY.address} · {COMPANY.license}
                  </p>
                </div>

                <div className="relative mx-auto flex h-72 w-full max-w-sm items-center justify-center">
                  <span className="absolute h-full w-full rounded-full border border-white/10" />
                  <span className="absolute h-2/3 w-2/3 rounded-full border border-white/15" />
                  <span className="absolute h-1/3 w-1/3 rounded-full border border-white/20" />
                  <div
                    className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,rgba(56,189,248,0.28),transparent_22%)]"
                    style={{ animation: "spin 7s linear infinite" }}
                  />
                  <span className="relative h-3 w-3 rounded-full bg-sky-400 shadow-[0_0_18px_rgba(56,189,248,0.9)]" />
                  <span className="absolute left-[22%] top-[30%] h-2 w-2 animate-pulse rounded-full bg-sky-300" />
                  <span className="absolute bottom-[24%] right-[26%] h-2 w-2 animate-pulse rounded-full bg-sky-300" />
                  <span className="absolute right-[18%] top-[38%] h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
