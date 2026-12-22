"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { paths, type Lang } from "@/lib/i18n";
import { getSearchCopy, serviceToLead, type ServiceKey } from "@/lib/search-copy";
import { SEARCH_EVENT, type SearchRequest } from "@/lib/search-bus";
import { trackLead } from "./MetaPixel";

type Stage = "search" | "project" | "roof" | "timeline" | "contact" | "done";
type Errors = Partial<Record<"zip" | "name" | "phone" | "email" | "form", string>>;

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

export function SearchMatch({ lang }: { lang: Lang }) {
  const c = getSearchCopy(lang);
  const m = c.match;

  const [stage, setStage] = useState<Stage>("search");
  const [service, setService] = useState<ServiceKey | "">("");
  const [zip, setZip] = useState("");
  const [zipError, setZipError] = useState("");
  const [project, setProject] = useState<string>("");
  const [roof, setRoof] = useState<string>("");
  const [timeline, setTimeline] = useState<string>("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [needsProjectStep, setNeedsProjectStep] = useState(false);

  const startedAt = useRef(0);
  const zipRef = useRef<HTMLInputElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const moved = useRef(false);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);


  useEffect(() => {
    if (!moved.current) {
      moved.current = true;
      return;
    }
    headingRef.current?.focus({ preventScroll: true });
    if (stage !== "search") {
      const el = rootRef.current;
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - 88;
        if (window.scrollY > top || el.getBoundingClientRect().top < 64) window.scrollTo({ top, behavior: "auto" });
      }
    }
  }, [stage]);

  const beginFlow = (svc: ServiceKey | "") => {
    const mapped = serviceToLead(svc);
    const proj = mapped.project ?? "";
    setProject(proj);
    if (mapped.roof) setRoof(mapped.roof);
    setNeedsProjectStep(!proj);
    setStage(proj ? "roof" : "project");
  };

  const onSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{5}$/.test(zip)) {
      setZipError(c.search.zipError);
      zipRef.current?.focus();
      return;
    }
    setZipError("");
    beginFlow(service);
  };

  // Start the match flow from a chosen service. A valid ZIP typed in the search bar is kept
  // and carried into the contact step; otherwise ZIP is asked there.
  const launch = (key: ServiceKey) => {
    setService(key);
    setZipError("");
    setErrors({});
    const mapped = serviceToLead(key);
    if (mapped.roof) {
      // Material chosen: roof type is known, ask what they need help with.
      setRoof(mapped.roof);
      setProject("");
      setNeedsProjectStep(true);
      setStage("project");
    } else {
      // Project chosen: ask the roof type next.
      setProject(mapped.project ?? "");
      setNeedsProjectStep(false);
      setStage("roof");
    }
  };

  const onChip = (key: ServiceKey) => launch(key);

  // Browse cards launch the match flow straight at the next question (no ZIP needed yet).
  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<SearchRequest>).detail || {};
      if (detail.service) launch(detail.service);
    };
    window.addEventListener(SEARCH_EVENT, handler);
    return () => window.removeEventListener(SEARCH_EVENT, handler);
  }, []);

  const roofKnown = needsProjectStep && !!roof && ["shingle", "tile", "metal", "flat"].includes(service);
  const flow: Stage[] = needsProjectStep
    ? roofKnown
      ? ["project", "timeline", "contact"]
      : ["project", "roof", "timeline", "contact"]
    : ["roof", "timeline", "contact"];
  const stepIndex = flow.indexOf(stage);

  const goBack = () => {
    if (stepIndex <= 0) setStage("search");
    else setStage(flow[stepIndex - 1]);
  };

  const validate = () => {
    const e: Errors = {};
    if (!/^\d{5}$/.test(zip.trim())) e.zip = m.errors.zip;
    if (name.trim().length < 2) e.name = m.errors.name;
    const digits = phone.replace(/\D/g, "");
    if (!(digits.length === 10 || (digits.length === 11 && digits.startsWith("1")))) e.phone = m.errors.phone;
    if (email.trim() && !isEmail(email.trim())) e.email = m.errors.email;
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
          projectType: project || undefined,
          roofType: roof || undefined,
          timeline: timeline || undefined,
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
        setErrors({ form: m.errors.rate });
        return;
      }
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; errors?: Record<string, string> };
      if (!res.ok || !data.ok) {
        const mapped: Errors = {};
        for (const k of ["zip", "name", "phone", "email"] as const) if (data.errors?.[k]) mapped[k] = m.errors[k];
        setErrors(Object.keys(mapped).length ? mapped : { form: m.errors.submit });
        return;
      }
      trackLead(lang);
      setStage("done");
    } catch {
      setErrors({ form: m.errors.submit });
    } finally {
      setSending(false);
    }
  };

  const restart = () => {
    setService("");
    setZip("");
    setProject("");
    setRoof("");
    setTimeline("");
    setName("");
    setPhone("");
    setEmail("");
    setErrors({});
    startedAt.current = Date.now();
    setStage("search");
  };

  const label = (list: { key: string; label: string }[], key: string) => list.find((o) => o.key === key)?.label ?? m.notSpecified;
  const projectLabel = project ? label(m.projectOptions, project) : service ? c.services[service] : m.notSpecified;

  const inputBase =
    "block h-12 w-full rounded-lg border bg-white px-3.5 text-[16px] text-navy placeholder:text-slate-400 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20";
  const inputCls = (bad?: string) => `${inputBase} ${bad ? "border-red-500" : "border-slate-300"}`;

  const optionBtn = (selected: boolean) =>
    `group flex min-h-[60px] w-full items-center justify-between gap-4 rounded-lg border px-4 py-3 text-left transition-colors ${
      selected ? "border-accent bg-accent-soft" : "border-slate-300 bg-white hover:border-navy"
    }`;

  const Chevron = () => (
    <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-navy" aria-hidden="true">
      <path d="m7.5 4.5 5.5 5.5-5.5 5.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );

  return (
    <div id="search" ref={rootRef} className="scroll-mt-24">
      {stage === "search" && (
        <div>
          <form onSubmit={onSearch} noValidate aria-label={c.search.legend} className="rounded-xl border border-slate-200 bg-white p-4 shadow-[0_1px_2px_rgba(10,22,51,0.05),0_12px_32px_-16px_rgba(10,22,51,0.18)] sm:p-5">
            <div className="grid gap-3 sm:grid-cols-[minmax(0,1.25fr)_minmax(0,0.8fr)]">
              <div>
                <label htmlFor="service" className="mb-1.5 block text-sm font-medium text-navy">{c.search.service}</label>
                <div className="relative">
                  <select
                    id="service"
                    value={service}
                    onChange={(e) => setService(e.target.value as ServiceKey | "")}
                    className={`${inputBase} appearance-none border-slate-300 pr-10 ${service ? "text-navy" : "text-slate-500"}`}
                  >
                    <option value="">{c.search.servicePlaceholder}</option>
                    {(Object.keys(c.services) as ServiceKey[]).map((k) => (
                      <option key={k} value={k}>{c.services[k]}</option>
                    ))}
                  </select>
                  <svg viewBox="0 0 20 20" className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" aria-hidden="true">
                    <path d="m5 7.5 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
              <div>
                <label htmlFor="search-zip" className="mb-1.5 block text-sm font-medium text-navy">{c.search.zip}</label>
                <input
                  ref={zipRef}
                  id="search-zip"
                  inputMode="numeric"
                  autoComplete="postal-code"
                  maxLength={5}
                  placeholder={c.search.zipPlaceholder}
                  value={zip}
                  onChange={(e) => {
                    setZip(e.target.value.replace(/\D/g, "").slice(0, 5));
                    if (zipError) setZipError("");
                  }}
                  aria-invalid={!!zipError}
                  aria-describedby={zipError ? "search-zip-err" : undefined}
                  className={`${inputBase} tabular-nums ${zipError ? "border-red-500" : "border-slate-300"}`}
                />
              </div>
            </div>
            {zipError && <p id="search-zip-err" className="mt-2 text-sm text-red-600">{zipError}</p>}
            <button type="submit" className="mt-3 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-accent text-[16px] font-semibold text-white transition-colors hover:bg-accent-hover">
              <svg viewBox="0 0 20 20" className="h-[18px] w-[18px]" aria-hidden="true">
                <circle cx="8.8" cy="8.8" r="5.6" fill="none" stroke="currentColor" strokeWidth="1.8" />
                <path d="m13 13 4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
              {c.search.submit}
            </button>
          </form>

          <div className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-2">
            <span className="text-sm text-slate-600">{c.search.chipsLabel}:</span>
            <ul className="flex flex-wrap gap-2">
              {c.search.chips.map((chip) => (
                <li key={chip.key}>
                  <button
                    type="button"
                    onClick={() => onChip(chip.key)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-[15px] font-medium text-navy shadow-sm transition hover:border-accent hover:bg-blue-50/40 active:scale-[0.98] active:bg-blue-50"
                  >
                    {chip.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-4 text-sm text-slate-500">{c.search.note}</p>
        </div>
      )}

      {stage !== "search" && (
        <div className="step-in rounded-xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(10,22,51,0.05),0_12px_32px_-16px_rgba(10,22,51,0.18)]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-5 py-3.5 text-sm sm:px-6">
            <p className="text-slate-600">
              <span className="font-medium text-navy">{m.selected}:</span>{" "}
              {service ? c.services[service] : projectLabel}
              {/^\d{5}$/.test(zip) && (
                <>
                  {" "}· <span className="tabular-nums">{zip}</span>
                </>
              )}
            </p>
            {stage !== "done" && (
              <button type="button" onClick={() => setStage("search")} className="font-medium text-accent underline-offset-4 hover:underline">
                {m.change}
              </button>
            )}
          </div>

          {stage !== "done" && (
            <div className="px-5 pt-5 sm:px-6">
              <div className="flex items-center justify-between text-sm text-slate-600">
                <span>{m.stepOf(stepIndex + 1, flow.length)}</span>
              </div>
              <div className="mt-2 flex gap-1.5" role="progressbar" aria-valuemin={1} aria-valuemax={flow.length} aria-valuenow={stepIndex + 1}>
                {flow.map((s, i) => (
                  <span key={s} className={`h-1 flex-1 rounded-full ${i <= stepIndex ? "bg-accent" : "bg-slate-200"}`} />
                ))}
              </div>
            </div>
          )}

          <div className="px-5 pb-6 pt-5 sm:px-6">
            {stage === "project" && (
              <div key="project" className="step-in">
                <h2 ref={headingRef} tabIndex={-1} className="text-xl font-semibold tracking-tight text-navy outline-none">{m.projectQ}</h2>
                <div className="mt-4 grid gap-2.5">
                  {m.projectOptions.map((o) => (
                    <button key={o.key} type="button" onClick={() => { setProject(o.key); setStage(roofKnown ? "timeline" : "roof"); }} className={optionBtn(project === o.key)} aria-pressed={project === o.key}>
                      <span className="text-[16px] font-medium text-navy">{o.label}</span>
                      <Chevron />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {stage === "roof" && (
              <div key="roof" className="step-in">
                <h2 ref={headingRef} tabIndex={-1} className="text-xl font-semibold tracking-tight text-navy outline-none">{m.roofQ}</h2>
                <p className="mt-1 text-sm text-slate-600">{m.roofHint}</p>
                <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {m.roofOptions.map((o) => (
                    <button key={o.key} type="button" onClick={() => { setRoof(o.key); setStage("timeline"); }} className={optionBtn(roof === o.key)} aria-pressed={roof === o.key}>
                      <span>
                        <span className="block text-[16px] font-medium text-navy">{o.label}</span>
                        <span className="mt-0.5 block text-sm text-slate-600">{o.desc}</span>
                      </span>
                      <Chevron />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {stage === "timeline" && (
              <div key="timeline" className="step-in">
                <h2 ref={headingRef} tabIndex={-1} className="text-xl font-semibold tracking-tight text-navy outline-none">{m.timeQ}</h2>
                <div className="mt-4 grid gap-2.5">
                  {m.timeOptions.map((o) => (
                    <button key={o.key} type="button" onClick={() => { setTimeline(o.key); setStage("contact"); }} className={optionBtn(timeline === o.key)} aria-pressed={timeline === o.key}>
                      <span className="text-[16px] font-medium text-navy">{o.label}</span>
                      <Chevron />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {stage === "contact" && (
              <form key="contact" className="step-in" onSubmit={submit} noValidate>
                <h2 ref={headingRef} tabIndex={-1} className="text-xl font-semibold tracking-tight text-navy outline-none">{m.contactQ}</h2>
                <p className="mt-1 text-sm text-slate-600">{m.contactHint}</p>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-navy">{m.name}</label>
                    <input id="name" autoComplete="name" maxLength={80} value={name} onChange={(e) => setName(e.target.value)} aria-invalid={!!errors.name} className={inputCls(errors.name)} />
                    {errors.name && <p className="mt-1.5 text-sm text-red-600">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-navy">{m.phone}</label>
                    <input id="phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={16} placeholder="(555) 123-4567" value={phone} onChange={(e) => setPhone(formatPhone(e.target.value))} aria-invalid={!!errors.phone} className={inputCls(errors.phone)} />
                    {errors.phone && <p className="mt-1.5 text-sm text-red-600">{errors.phone}</p>}
                  </div>
                  <div>
                    <label htmlFor="zip" className="mb-1.5 block text-sm font-medium text-navy">{m.zip}</label>
                    <input id="zip" inputMode="numeric" autoComplete="postal-code" maxLength={5} value={zip} onChange={(e) => setZip(e.target.value.replace(/\D/g, "").slice(0, 5))} aria-invalid={!!errors.zip} className={`${inputCls(errors.zip)} tabular-nums`} />
                    {errors.zip && <p className="mt-1.5 text-sm text-red-600">{errors.zip}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-navy">
                      {m.email} <span className="font-normal text-slate-500">({m.optional})</span>
                    </label>
                    <input id="email" type="email" inputMode="email" autoComplete="email" maxLength={254} value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={!!errors.email} className={inputCls(errors.email)} />
                    {errors.email && <p className="mt-1.5 text-sm text-red-600">{errors.email}</p>}
                  </div>
                  <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                    <label htmlFor="website">Website</label>
                    <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
                  </div>
                </div>

                <p className="mt-4 text-xs leading-relaxed text-slate-600">
                  {m.consent} {m.privacyNote}{" "}
                  <Link href={paths(lang).privacy} className="underline underline-offset-2 hover:text-navy">{m.privacyLink}</Link>.
                </p>
                {errors.form && <p role="alert" className="mt-3 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{errors.form}</p>}
                <button type="submit" disabled={sending} className="mt-4 flex h-12 w-full items-center justify-center rounded-lg bg-accent text-[16px] font-semibold text-white transition-colors hover:bg-accent-hover disabled:opacity-70">
                  {sending ? m.sending : m.submit}
                </button>
              </form>
            )}

            {stage !== "contact" && stage !== "done" && (
              <button type="button" onClick={goBack} className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-navy">
                <span aria-hidden="true">←</span> {m.back}
              </button>
            )}
            {stage === "contact" && (
              <button type="button" onClick={goBack} className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-navy">
                <span aria-hidden="true">←</span> {m.back}
              </button>
            )}

            {stage === "done" && (
              <div key="done" className="step-in">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
                      <path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <div>
                    <h2 ref={headingRef} tabIndex={-1} className="text-xl font-semibold tracking-tight text-navy outline-none">{m.doneTitle}</h2>
                    <p className="mt-1 text-[15px] leading-relaxed text-slate-600">{m.doneBody}</p>
                  </div>
                </div>
                <dl className="mt-5 divide-y divide-slate-200 rounded-lg border border-slate-200 text-sm">
                  <div className="px-4 py-2.5 font-medium text-navy">{m.summaryTitle}</div>
                  {[
                    [m.labels.project, project ? label(m.projectOptions, project) : m.notSpecified],
                    [m.labels.roof, label(m.roofOptions, roof)],
                    [m.labels.timeline, label(m.timeOptions, timeline)],
                    [m.labels.zip, zip],
                    [m.labels.name, name],
                    [m.labels.phone, phone],
                    ...(email.trim() ? [[m.labels.email, email.trim()]] : []),
                  ].map(([k, v]) => (
                    <div key={k} className="flex items-start justify-between gap-4 px-4 py-2.5">
                      <dt className="text-slate-600">{k}</dt>
                      <dd className="text-right font-medium text-navy">{v}</dd>
                    </div>
                  ))}
                </dl>
                <button type="button" onClick={restart} className="mt-5 text-sm font-medium text-accent underline-offset-4 hover:underline">
                  {m.restart}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
