"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { getDict, paths, type Lang } from "@/lib/i18n";
import { trackLead } from "./MetaPixel";

type Answers = { project?: string; roof?: string; timeline?: string };
type Errors = Partial<Record<"zip" | "name" | "phone" | "email" | "form", string>>;

const TOTAL = 4;

function formatPhone(value: string) {
  let d = value.replace(/\D/g, "");
  if (d.length === 11 && d.startsWith("1")) d = d.slice(1);
  d = d.slice(0, 10);
  if (d.length === 0) return "";
  if (d.length < 4) return `(${d}`;
  if (d.length < 7) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

function OptionIcon({ step, k }: { step: number; k: string }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  let body: React.ReactNode = null;
  if (step === 0) {
    if (k === "replacement") body = (<><path d="M3 11 12 4l9 7" {...common} /><path d="M6 9.5V20h12V9.5" {...common} /><path d="M9 14h6M9 17h6" {...common} /></>);
    if (k === "repair") body = (<><path d="M12 3s6 6.4 6 10.5a6 6 0 0 1-12 0C6 9.4 12 3 12 3Z" {...common} /><path d="M9.5 14a2.5 2.5 0 0 0 2.5 2.5" {...common} /></>);
    if (k === "storm") body = (<><path d="M7 15a4 4 0 0 1-.4-8A5.5 5.5 0 0 1 17.3 8 3.5 3.5 0 0 1 17 15" {...common} /><path d="m12.5 12-2.5 4h3.5L11 20.5" {...common} /></>);
    if (k === "inspection") body = (<><circle cx="10.5" cy="10.5" r="6" {...common} /><path d="m15 15 5 5" {...common} /><path d="m8.3 10.6 1.6 1.6 2.8-3" {...common} /></>);
  } else if (step === 1) {
    if (k === "shingle") body = (<><path d="M3 8h18M3 12.5h18M3 17h18" {...common} /><path d="M8 8v4.5M14 8v4.5M11 12.5V17M17 12.5V17M6 17v0" {...common} /></>);
    if (k === "tile") body = (<><path d="M3 9c2.2-2.5 4.3-2.5 6.5 0s4.3 2.5 6.5 0 4.3-2.5 5 0" {...common} /><path d="M3 15c2.2-2.5 4.3-2.5 6.5 0s4.3 2.5 6.5 0 4.3-2.5 5 0" {...common} /></>);
    if (k === "metal") body = (<><path d="M3 7h18v10H3z" {...common} /><path d="M7.5 7v10M12 7v10M16.5 7v10" {...common} /></>);
    if (k === "flat") body = (<><path d="M3 9h18v3H3z" {...common} /><path d="M6 12v8M18 12v8" {...common} /><path d="M10.6 16.2a1.5 1.5 0 1 1 2 1.4c-.4.2-.6.5-.6.9" {...common} /></>);
  } else {
    if (k === "asap") body = (<><path d="M13 3 5 13.5h6L10.5 21 19 10.5h-6L13 3Z" {...common} /></>);
    if (k === "30days") body = (<><rect x="3.5" y="5" width="17" height="15.5" rx="2" {...common} /><path d="M3.5 9.5h17M8 3v4M16 3v4" {...common} /><path d="m9.5 14.5 1.8 1.8 3.4-3.4" {...common} /></>);
    if (k === "1to3months") body = (<><rect x="3.5" y="5" width="17" height="15.5" rx="2" {...common} /><path d="M3.5 9.5h17M8 3v4M16 3v4" {...common} /><path d="M7.5 13.5h2M12 13.5h2M7.5 17h2" {...common} /></>);
    if (k === "comparing") body = (<><path d="M12 4v16M6 20h12" {...common} /><path d="M4 8h16" {...common} /><path d="m4 8-2 5a2.5 2.5 0 0 0 4 0L4 8ZM20 8l-2 5a2.5 2.5 0 0 0 4 0L20 8Z" {...common} /></>);
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
      {body}
    </svg>
  );
}

export function Quiz({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  const q = t.quiz;
  const [step, setStep] = useState(0); // 0..3 steps, 4 = done
  const [answers, setAnswers] = useState<Answers>({});
  const [zip, setZip] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const startedAt = useRef<number>(0);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus({ preventScroll: true });
  }, [step]);

  const choose = (key: string) => {
    const field = (["project", "roof", "timeline"] as const)[step];
    setAnswers((a) => ({ ...a, [field]: key }));
    setStep((s) => s + 1);
  };

  const validate = () => {
    const e: Errors = {};
    if (!/^\d{5}$/.test(zip.trim())) e.zip = q.errors.zip;
    if (name.trim().length < 2) e.name = q.errors.name;
    const digits = phone.replace(/\D/g, "");
    if (!(digits.length === 10 || (digits.length === 11 && digits.startsWith("1")))) e.phone = q.errors.phone;
    if (email.trim() && !isEmail(email.trim())) e.email = q.errors.email;
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (sending || !validate()) return;
    setSending(true);
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectType: answers.project,
          roofType: answers.roof,
          timeline: answers.timeline,
          zip: zip.trim(),
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          language: lang,
          website,
          startedAt: startedAt.current,
        }),
      });
      if (res.status === 429) {
        setErrors({ form: q.errors.rate });
        return;
      }
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; errors?: Record<string, string> };
      if (!res.ok || !data.ok) {
        if (data.errors) {
          const mapped: Errors = {};
          for (const k of ["zip", "name", "phone", "email"] as const) {
            if (data.errors[k]) mapped[k] = q.errors[k];
          }
          setErrors(Object.keys(mapped).length ? mapped : { form: q.errors.submit });
        } else {
          setErrors({ form: q.errors.submit });
        }
        return;
      }
      trackLead(lang);
      setStep(4);
    } catch {
      setErrors({ form: q.errors.submit });
    } finally {
      setSending(false);
    }
  };

  const restart = () => {
    setAnswers({});
    setZip("");
    setName("");
    setPhone("");
    setEmail("");
    setErrors({});
    startedAt.current = Date.now();
    setStep(0);
  };

  const label = (stepIndex: number, key?: string) =>
    q.steps[stepIndex]?.options.find((o) => o.key === key)?.label ?? "—";

  const progress = step >= 4 ? 100 : ((step + 1) / TOTAL) * 100;

  const inputCls = (bad?: string) =>
    `mt-1.5 block w-full rounded-xl border bg-surface px-4 py-3.5 text-base text-ink placeholder:text-slate-400 transition-colors focus:border-ink focus:outline-none ${
      bad ? "border-red-500" : "border-line-strong"
    }`;

  return (
    <div id="quote" className="scroll-mt-20 overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_18px_50px_-24px_rgba(30,41,59,0.35)]">
      <div className="border-b border-line bg-[#fcfbf9] px-5 py-4 sm:px-7">
        <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-muted">
          <span>{step >= 4 ? q.done.title : q.stepLabel(step + 1, TOTAL)}</span>
          <span aria-hidden="true">{Math.round(progress)}%</span>
        </div>
        <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-line" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)}>
          <div className="h-full rounded-full bg-accent transition-[width] duration-300 ease-out" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="px-5 py-6 sm:px-7 sm:py-7">
        {step < 3 && (
          <div key={step} className="step-in">
            <h2 ref={headingRef} tabIndex={-1} className="text-xl font-semibold tracking-tight text-ink outline-none sm:text-2xl">
              {q.steps[step].q}
            </h2>
            {q.steps[step].sub && <p className="mt-1.5 text-sm text-muted">{q.steps[step].sub}</p>}
            <div className="mt-5 grid gap-3">
              {q.steps[step].options.map((opt) => {
                const field = (["project", "roof", "timeline"] as const)[step];
                const selected = answers[field] === opt.key;
                return (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => choose(opt.key)}
                    aria-pressed={selected}
                    className={`group flex min-h-[60px] w-full items-center gap-4 rounded-xl border px-4 py-3.5 text-left text-base font-medium transition-all active:scale-[0.99] sm:text-[17px] ${
                      selected
                        ? "border-accent bg-accent-soft text-ink"
                        : "border-line-strong bg-surface text-ink hover:border-accent hover:bg-accent-soft/60"
                    }`}
                  >
                    <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors ${selected ? "bg-accent text-white" : "bg-[#f3f0ea] text-slate group-hover:bg-accent group-hover:text-white"}`}>
                      <OptionIcon step={step} k={opt.key} />
                    </span>
                    <span className="flex-1">{opt.label}</span>
                    <svg viewBox="0 0 20 20" className="h-5 w-5 shrink-0 text-line-strong transition-colors group-hover:text-accent" aria-hidden="true">
                      <path d="m7.5 4.5 5.5 5.5-5.5 5.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                );
              })}
            </div>
            {step > 0 && (
              <button type="button" onClick={() => setStep((s) => s - 1)} className="mt-5 inline-flex items-center gap-1.5 rounded-md px-1 py-1 text-sm font-medium text-muted hover:text-ink">
                <span aria-hidden="true">←</span> {q.back}
              </button>
            )}
          </div>
        )}

        {step === 3 && (
          <form key="contact" className="step-in" onSubmit={submit} noValidate>
            <h2 ref={headingRef} tabIndex={-1} className="text-xl font-semibold tracking-tight text-ink outline-none sm:text-2xl">
              {q.contact.q}
            </h2>
            <p className="mt-1.5 text-sm text-muted">{q.contact.sub}</p>

            <div className="mt-5 grid gap-4">
              <div>
                <label htmlFor="zip" className="text-sm font-medium text-ink">{q.contact.zip}</label>
                <input
                  id="zip"
                  name="zip"
                  inputMode="numeric"
                  autoComplete="postal-code"
                  maxLength={5}
                  placeholder={q.contact.zipPlaceholder}
                  value={zip}
                  onChange={(e) => setZip(e.target.value.replace(/\D/g, "").slice(0, 5))}
                  aria-invalid={!!errors.zip}
                  aria-describedby={errors.zip ? "zip-err" : undefined}
                  className={inputCls(errors.zip)}
                />
                {errors.zip && <p id="zip-err" className="mt-1.5 text-sm text-red-600">{errors.zip}</p>}
              </div>
              <div>
                <label htmlFor="name" className="text-sm font-medium text-ink">{q.contact.name}</label>
                <input
                  id="name"
                  name="name"
                  autoComplete="name"
                  maxLength={80}
                  placeholder={q.contact.namePlaceholder}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "name-err" : undefined}
                  className={inputCls(errors.name)}
                />
                {errors.name && <p id="name-err" className="mt-1.5 text-sm text-red-600">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="phone" className="text-sm font-medium text-ink">{q.contact.phone}</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  maxLength={16}
                  placeholder={q.contact.phonePlaceholder}
                  value={phone}
                  onChange={(e) => setPhone(formatPhone(e.target.value))}
                  aria-invalid={!!errors.phone}
                  aria-describedby={errors.phone ? "phone-err" : undefined}
                  className={inputCls(errors.phone)}
                />
                {errors.phone && <p id="phone-err" className="mt-1.5 text-sm text-red-600">{errors.phone}</p>}
              </div>
              <div>
                <label htmlFor="email" className="text-sm font-medium text-ink">
                  {q.contact.email} <span className="font-normal text-muted">({q.contact.optional})</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  maxLength={254}
                  placeholder={q.contact.emailPlaceholder}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "email-err" : undefined}
                  className={inputCls(errors.email)}
                />
                {errors.email && <p id="email-err" className="mt-1.5 text-sm text-red-600">{errors.email}</p>}
              </div>

              {/* Honeypot: hidden from people, tempting for bots. */}
              <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label htmlFor="website">Website</label>
                <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
              </div>
            </div>

            <p className="mt-5 text-xs leading-relaxed text-muted">
              {q.contact.consent}{" "}
              {q.contact.privacyNote}{" "}
              <Link href={paths(lang).privacy} className="underline underline-offset-2 hover:text-ink">
                {q.contact.privacyLink}
              </Link>
              .
            </p>

            {errors.form && (
              <p role="alert" className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
                {errors.form}
              </p>
            )}

            <button
              type="submit"
              disabled={sending}
              className="mt-4 flex min-h-[56px] w-full items-center justify-center rounded-xl bg-accent px-6 text-lg font-semibold text-white shadow-sm transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-70"
            >
              {sending ? q.contact.sending : q.contact.submit}
            </button>

            <button type="button" onClick={() => setStep(2)} className="mt-4 inline-flex items-center gap-1.5 rounded-md px-1 py-1 text-sm font-medium text-muted hover:text-ink">
              <span aria-hidden="true">←</span> {q.back}
            </button>
          </form>
        )}

        {step === 4 && (
          <div key="done" className="step-in text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent-soft">
              <svg viewBox="0 0 24 24" className="h-7 w-7 text-accent" aria-hidden="true">
                <path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h2 ref={headingRef} tabIndex={-1} className="mt-4 font-display text-2xl font-semibold tracking-tight text-ink outline-none">
              {q.done.title}
            </h2>
            <p className="mx-auto mt-2 max-w-sm text-[15px] leading-relaxed text-muted">{q.done.body}</p>

            <dl className="mt-6 divide-y divide-line rounded-xl border border-line bg-[#fcfbf9] text-left text-sm">
              <div className="px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-muted">{q.done.summaryTitle}</div>
              {[
                [q.done.labels.project, label(0, answers.project)],
                [q.done.labels.roof, label(1, answers.roof)],
                [q.done.labels.timeline, label(2, answers.timeline)],
                [q.done.labels.zip, zip],
                [q.done.labels.name, name],
                [q.done.labels.phone, phone],
                ...(email.trim() ? [[q.done.labels.email, email.trim()]] : []),
              ].map(([k, v]) => (
                <div key={k} className="flex items-start justify-between gap-4 px-4 py-2.5">
                  <dt className="text-muted">{k}</dt>
                  <dd className="text-right font-medium text-ink">{v}</dd>
                </div>
              ))}
            </dl>

            <button type="button" onClick={restart} className="mt-5 text-sm font-medium text-muted underline underline-offset-4 hover:text-ink">
              {q.done.restart}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
