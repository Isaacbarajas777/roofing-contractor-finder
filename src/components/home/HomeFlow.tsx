"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { paths, type Lang } from "@/lib/i18n";
import { getSearchCopy } from "@/lib/search-copy";
import { getHomeCopy, type ProjectKey, type RoofKey, type ServiceRowKey, type TimeKey } from "@/lib/home-copy";
import { trackLead } from "../MetaPixel";

/**
 * Style 3 homepage estimate flow. The opening screen shows Step 1. Steps 2-4 (and the
 * thank-you screen) replace the same area inline. Service rows lower on the page fill in
 * an answer through <ServiceRow> / <StartEstimate> and jump to the next unanswered step.
 */

type Stage = "project" | "roof" | "timeline" | "contact" | "done";
type Errors = Partial<Record<"zip" | "name" | "phone" | "form", string>>;
const ORDER: Stage[] = ["project", "roof", "timeline", "contact"];

const serif = { fontFamily: "var(--font-fraunces), Georgia, serif" };

interface Answers {
  project: ProjectKey | "";
  roof: RoofKey | "";
  timeline: TimeKey | "";
}

function formatPhone(value: string) {
  let d = value.replace(/\D/g, "");
  if (d.length === 11 && d.startsWith("1")) d = d.slice(1);
  d = d.slice(0, 10);
  if (d.length === 0) return "";
  if (d.length < 4) return "(" + d;
  if (d.length < 7) return "(" + d.slice(0, 3) + ") " + d.slice(3);
  return "(" + d.slice(0, 3) + ") " + d.slice(3, 6) + "-" + d.slice(6);
}

function displayPhone(value: string) {
  const d = value.replace(/\D/g, "");
  if (d.length === 10 || (d.length === 11 && d.startsWith("1"))) return formatPhone(d);
  return value.trim();
}

const Arrow = ({ className = "h-4 w-4" }: { className?: string }) => (
  <svg viewBox="0 0 20 20" className={className + " shrink-0 text-[#3A3630] transition-transform group-hover:translate-x-0.5"} aria-hidden="true">
    <path d="M4 10h11m-4-4.5 4.5 4.5-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

interface Ctx {
  lang: Lang;
  pickService: (key: ServiceRowKey) => void;
  start: () => void;
  panel: ReactNode;
}
const HomeCtx = createContext<Ctx | null>(null);

function useHome() {
  const c = useContext(HomeCtx);
  if (!c) throw new Error("Must be used inside <HomeFlow>");
  return c;
}

export function HomeFlow({ lang, children }: { lang: Lang; children: ReactNode }) {
  const c = getHomeCopy(lang);
  const m = getSearchCopy(lang).match; // consent text + Privacy Policy link, word for word

  const [stage, setStage] = useState<Stage>("project");
  const [a, setA] = useState<Answers>({ project: "", roof: "", timeline: "" });
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [zip, setZip] = useState("");
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState({ name: "", phone: "" });
  const [interacted, setInteracted] = useState(false);

  const startedAt = useRef(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const pendingScroll = useRef(false);
  const inFlight = useRef(false);

  // Time-trap clock starts when the page loads and restarts when a new request begins.
  const doneOnce = useRef(false);
  useEffect(() => {
    if (stage === "done") doneOnce.current = true;
    else if (stage === "project" && doneOnce.current) doneOnce.current = false;
    if (stage === "project") startedAt.current = Date.now();
  }, [stage]);

  // Smooth-scroll to the top of the step whenever a step opens (after the new step renders).
  useEffect(() => {
    if (!pendingScroll.current) return;
    pendingScroll.current = false;
    const el = rootRef.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const header = 72;
    const top = el.getBoundingClientRect().top + window.scrollY - header - 16;
    window.scrollTo({ top: Math.max(0, top), behavior: reduce ? "auto" : "smooth" });
    headingRef.current?.focus({ preventScroll: true });
  });

  const go = (s: Stage, mark = true) => {
    if (mark) setInteracted(true);
    pendingScroll.current = true;
    setStage(s);
  };

  /** First step (in order) without an answer, else the contact step. */
  const nextUnanswered = (ans: Answers): Stage => {
    if (!ans.project) return "project";
    if (!ans.roof) return "roof";
    if (!ans.timeline) return "timeline";
    return "contact";
  };

  const chooseProject = (key: ProjectKey) => {
    const next = { ...a, project: key };
    setA(next);
    go(nextUnanswered(next) === "project" ? "roof" : nextUnanswered(next));
  };
  const chooseRoof = (key: RoofKey) => {
    const next = { ...a, roof: key };
    setA(next);
    go(nextUnanswered(next));
  };
  const chooseTimeline = (key: TimeKey) => {
    const next = { ...a, timeline: key };
    setA(next);
    go(nextUnanswered(next));
  };

  const pickService = (key: ServiceRowKey) => {
    if (stage === "done") return;
    let next = a;
    if (key === "replacement") next = { ...a, project: "replacement" };
    else if (key === "storm") next = { ...a, project: "storm" };
    else next = { ...a, roof: key };
    setA(next);
    setErrors({});
    go(nextUnanswered(next));
  };

  const start = () => {
    if (stage === "done") {
      restart();
      return;
    }
    go(stage);
  };

  const back = () => {
    const i = ORDER.indexOf(stage);
    if (i > 0) go(ORDER[i - 1]);
  };

  const validate = () => {
    const e: Errors = {};
    if (name.trim().length < 1) e.name = c.errors.firstName;
    const digits = phone.replace(/\D/g, "");
    if (!(digits.length === 10 || (digits.length === 11 && digits.startsWith("1")))) e.phone = c.errors.phone;
    if (!/^\d{5}$/.test(zip.trim())) e.zip = c.errors.zip;
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (inFlight.current || sending) return;
    if (!validate()) return;
    inFlight.current = true;
    setSending(true);
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectType: a.project || undefined,
          roofType: a.roof || undefined,
          timeline: a.timeline || undefined,
          zip: zip.trim(),
          name: name.trim(),
          phone: phone.trim(),
          language: lang,
          website,
          startedAt: startedAt.current,
        }),
      });
      if (res.status === 429) {
        setErrors({ form: c.errors.rate });
        return;
      }
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; errors?: Record<string, string> };
      if (!res.ok || !data.ok) {
        const mapped: Errors = {};
        if (data.errors?.zip) mapped.zip = c.errors.zip;
        if (data.errors?.name) mapped.name = c.errors.firstName;
        if (data.errors?.phone) mapped.phone = c.errors.phone;
        setErrors(Object.keys(mapped).length ? mapped : { form: c.errors.submit });
        return;
      }
      trackLead(lang);
      setSent({ name: name.trim(), phone: displayPhone(phone) });
      go("done");
    } catch {
      setErrors({ form: c.errors.submit });
    } finally {
      inFlight.current = false;
      setSending(false);
    }
  };

  const restart = () => {
    setA({ project: "", roof: "", timeline: "" });
    setName("");
    setPhone("");
    setZip("");
    setErrors({});
    go("project", false);
    setInteracted(false);
  };

  const stepIndex = ORDER.indexOf(stage);
  const projectLabel = c.step1.options.find((o) => o.key === a.project)?.label ?? c.notAnswered;
  const roofLabel =
    a.roof === "unsure" ? c.step2.unsure : c.step2.options.find((o) => o.key === a.roof)?.label ?? c.notAnswered;
  const timeLabel = c.step3.options.find((o) => o.key === a.timeline)?.label ?? c.notAnswered;


  const inputCls = (bad?: string) =>
    "block h-[52px] w-full rounded-none border bg-white px-3.5 text-[16px] text-[#1C1A17] placeholder:text-[#9A9386] transition-colors focus:border-[#0B57E3] focus:outline-none focus:ring-2 focus:ring-[#0B57E3]/20 " +
    (bad ? "border-red-600" : "border-[#B9B1A0]");


  const qTitle = "text-[2rem] leading-[1.08] tracking-[-0.015em] outline-none sm:text-[2.5rem] lg:text-[2.75rem]";
  const showProgress = stage !== "project" || interacted;

  const panel = (
    <div id="estimate" ref={rootRef} className="scroll-mt-24">
      {stage !== "done" && (
        <div>
          {showProgress ? (
            <div className="step-in">
              <div className="flex items-baseline justify-between gap-4">
                <p className="text-[15px] font-semibold text-[#0B57E3]">{c.stepOf(stepIndex + 1, 4)}</p>
                {stepIndex > 0 && (
                  <button type="button" onClick={back} className="text-[14px] font-medium text-[#3A3630] underline-offset-4 hover:text-[#1C1A17] hover:underline">
                    ← {c.back}
                  </button>
                )}
              </div>
              <div
                className="mt-3 flex gap-1.5"
                role="progressbar"
                aria-valuemin={1}
                aria-valuemax={4}
                aria-valuenow={stepIndex + 1}
                aria-valuetext={c.stepOf(stepIndex + 1, 4)}
              >
                {ORDER.map((s, i) => (
                  <span key={s} className={"h-[5px] flex-1 " + (i <= stepIndex ? "bg-[#0B57E3]" : "bg-[#DDD6C8]")} />
                ))}
              </div>
            </div>
          ) : (
            <div className="border-t border-[#1C1A17]/70" aria-hidden="true" />
          )}

          {stage === "project" && (
            <div key="project" className="step-in mt-5">
              <h2 ref={headingRef} tabIndex={-1} className={showProgress ? qTitle : "text-[1.75rem] leading-tight tracking-[-0.01em] outline-none sm:text-[2rem]"} style={serif}>
                {c.step1.q}
              </h2>
              <div className="mt-5 grid grid-cols-2 gap-3">
                {c.step1.options.map((o) => {
                  const on = a.project === o.key;
                  return (
                    <button
                      key={o.key}
                      type="button"
                      onClick={() => chooseProject(o.key)}
                      aria-pressed={on}
                      className={"group block overflow-hidden border text-left transition-colors " + (on ? "border-[#0B57E3] bg-[#0B57E3]/[0.06] ring-1 ring-[#0B57E3]" : "border-[#CFC7B6] bg-[#FBFAF6]/60 hover:border-[#1C1A17] active:bg-[#EFEBE1]")}
                    >
                      {/* Decorative: the visible label below names the option, so alt is empty in both languages. */}
                      <span className="relative block aspect-[16/9] overflow-hidden bg-[#E3DCCD] sm:aspect-[3/2]">
                        <Image src={o.img} alt="" fill sizes="(min-width: 1024px) 290px, (min-width: 640px) 300px, 45vw" className="object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
                      </span>
                      <span className="block px-3 py-2.5 sm:px-4 sm:py-3">
                        <span className="block text-[16px] font-semibold leading-snug text-[#1C1A17] sm:text-[17px]">{o.label}</span>
                        <span className="mt-0.5 block text-[13.5px] leading-snug text-[#5B564C] sm:text-[14px]">{o.desc}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {stage === "roof" && (
            <div key="roof" className="step-in mt-6">
              <h2 ref={headingRef} tabIndex={-1} className={qTitle} style={serif}>
                {c.step2.q}
              </h2>
              <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4">
                {c.step2.options.map((o) => {
                  const on = a.roof === o.key;
                  return (
                    <button
                      key={o.key}
                      type="button"
                      onClick={() => chooseRoof(o.key)}
                      aria-pressed={on}
                      className={"group block border bg-[#FBFAF6]/60 text-left transition-colors " + (on ? "border-[#0B57E3] ring-1 ring-[#0B57E3]" : "border-[#CFC7B6] hover:border-[#1C1A17]")}
                    >
                      <span className="relative block aspect-[3/2] overflow-hidden bg-[#E3DCCD]">
                        <Image src={o.img} alt={o.alt} fill sizes="(min-width: 1024px) 280px, 45vw" className="object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
                      </span>
                      <span className="flex items-center justify-between gap-2 px-3 py-3 sm:px-4">
                        <span className="text-[1.25rem] leading-tight text-[#1C1A17] sm:text-[1.375rem]" style={serif}>{o.label}</span>
                        {on ? (
                          <svg viewBox="0 0 20 20" className="h-4 w-4 text-[#0B57E3]" aria-hidden="true">
                            <path d="m4.5 10.5 3.5 3.5 7.5-8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        ) : (
                          <Arrow />
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={() => chooseRoof("unsure")}
                aria-pressed={a.roof === "unsure"}
                className={"group mt-3 flex min-h-[56px] w-full items-center justify-between border px-4 text-left transition-colors sm:px-5 " +
                  (a.roof === "unsure" ? "border-[#0B57E3] bg-[#0B57E3]/[0.06]" : "border-[#CFC7B6] bg-[#FBFAF6]/60 hover:border-[#1C1A17] active:bg-[#EFEBE1]")}
              >
                <span className="text-[1.25rem] leading-tight text-[#1C1A17]" style={serif}>{c.step2.unsure}</span>
                <Arrow />
              </button>
            </div>
          )}

          {stage === "timeline" && (
            <div key="timeline" className="step-in mt-6">
              <h2 ref={headingRef} tabIndex={-1} className={qTitle} style={serif}>
                {c.step3.q}
              </h2>
              <div className="mt-6 border-t border-[#1C1A17]/70">
                {c.step3.options.map((o) => {
                  const on = a.timeline === o.key;
                  return (
                    <button
                      key={o.key}
                      type="button"
                      onClick={() => chooseTimeline(o.key)}
                      aria-pressed={on}
                      className={"group flex min-h-[64px] w-full items-center justify-between gap-4 border-b px-1 py-3 text-left transition-colors sm:px-2 " +
                        (on ? "border-[#D9D2C3] bg-[#0B57E3]/[0.06]" : "border-[#D9D2C3] hover:bg-[#EFEBE1] active:bg-[#E9E3D6]")}
                    >
                      <span className="text-[1.25rem] leading-tight text-[#1C1A17] sm:text-[1.375rem]" style={serif}>{o.label}</span>
                      <Arrow />
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {stage === "contact" && (
            <form key="contact" className="step-in relative mt-6" onSubmit={submit} noValidate>
              <h2 ref={headingRef} tabIndex={-1} className={qTitle} style={serif}>
                {c.step4.q}
              </h2>
              <p className="mt-3 text-[15.5px] leading-relaxed text-[#4A463E]">{c.step4.text}</p>

              <div className="mt-6 grid gap-5">
                <div>
                  <label htmlFor="lead-first-name" className="mb-2 block text-[15px] font-semibold text-[#1C1A17]">{c.step4.firstName}</label>
                  <input
                    id="lead-first-name"
                    name="given-name"
                    type="text"
                    autoComplete="given-name"
                    maxLength={80}
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((x) => ({ ...x, name: undefined }));
                    }}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "lead-first-name-err" : undefined}
                    className={inputCls(errors.name)}
                  />
                  {errors.name && <p id="lead-first-name-err" className="mt-1.5 text-[14px] text-red-700">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="lead-mobile" className="mb-2 block text-[15px] font-semibold text-[#1C1A17]">{c.step4.mobile}</label>
                  <input
                    id="lead-mobile"
                    name="tel"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    maxLength={30}
                    placeholder="(555) 123-4567"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors((x) => ({ ...x, phone: undefined }));
                    }}
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? "lead-mobile-err" : undefined}
                    className={inputCls(errors.phone)}
                  />
                  {errors.phone && <p id="lead-mobile-err" className="mt-1.5 text-[14px] text-red-700">{errors.phone}</p>}
                </div>
                <div>
                  <label htmlFor="lead-zip" className="mb-2 block text-[15px] font-semibold text-[#1C1A17]">{c.step4.zip}</label>
                  <input
                    id="lead-zip"
                    name="postal-code"
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    autoComplete="postal-code"
                    maxLength={5}
                    value={zip}
                    onChange={(e) => {
                      setZip(e.target.value.replace(/\D/g, "").slice(0, 5));
                      if (errors.zip) setErrors((x) => ({ ...x, zip: undefined }));
                    }}
                    aria-invalid={!!errors.zip}
                    aria-describedby={errors.zip ? "lead-zip-err" : undefined}
                    className={inputCls(errors.zip) + " tabular-nums sm:max-w-[220px]"}
                  />
                  {errors.zip && <p id="lead-zip-err" className="mt-1.5 text-[14px] text-red-700">{errors.zip}</p>}
                </div>
              </div>

              {/* Honeypot: hidden from people, screen readers, keyboard and autofill. */}
              <div aria-hidden="true" className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden">
                <label htmlFor="lead-website">Website</label>
                <input
                  id="lead-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <p className="mt-6 text-[13px] leading-relaxed text-[#5B564C]">
                {m.consent} {m.privacyNote}{" "}
                <Link href={paths(lang).privacy} className="underline underline-offset-2 hover:text-[#1C1A17]">{m.privacyLink}</Link>.
              </p>
              {errors.form && <p role="alert" className="mt-3 border border-red-200 bg-red-50 px-3 py-2 text-[14px] text-red-700">{errors.form}</p>}
              <button
                type="submit"
                disabled={sending}
                aria-busy={sending}
                className="mt-4 flex h-[54px] w-full items-center justify-center rounded-none bg-[#0B57E3] text-[16px] font-semibold text-white transition-colors hover:bg-[#0947bd] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {sending ? c.step4.sending : c.step4.submit}
              </button>
            </form>
          )}
        </div>
      )}

      {stage === "done" && (
        <div key="done" className="step-in">
          <div className="border-t border-[#1C1A17]/70 pt-6">
            <span className="flex h-9 w-9 items-center justify-center bg-[#0B57E3] text-white" aria-hidden="true">
              <svg viewBox="0 0 24 24" className="h-4 w-4">
                <path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <h2 ref={headingRef} tabIndex={-1} className={"mt-4 " + qTitle} style={serif}>
              {c.done.title(sent.name)}
            </h2>
            <p className="mt-3 text-[16.5px] leading-relaxed text-[#4A463E]">{c.done.text(sent.phone)}</p>
          </div>
          <dl className="mt-7 border-t border-[#1C1A17] text-[15px]">
            <div className="border-b border-[#D9D2C3] py-2.5 text-[12px] font-semibold uppercase tracking-[0.2em] text-[#5B564C]">{c.done.answers}</div>
            {[
              [c.labels.project, projectLabel],
              [c.labels.roof, roofLabel],
              [c.labels.timeline, timeLabel],
              [c.labels.name, sent.name],
              [c.labels.phone, sent.phone],
              [c.labels.zip, zip],
            ].map(([k, v]) => (
              <div key={k} className="flex items-start justify-between gap-4 border-b border-[#D9D2C3] py-2.5">
                <dt className="text-[#5B564C]">{k}</dt>
                <dd className="text-right font-semibold text-[#1C1A17]">{v}</dd>
              </div>
            ))}
          </dl>
          <button type="button" onClick={restart} className="mt-5 text-[14px] font-semibold text-[#0B57E3] underline-offset-4 hover:underline">
            {c.done.restart}
          </button>
        </div>
      )}

      {stage === "project" && (
        <p className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-1 text-[14px] text-[#5B564C]">
          {c.trust.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </p>
      )}
    </div>
  );

  return <HomeCtx.Provider value={{ lang, pickService, start, panel }}>{children}</HomeCtx.Provider>;
}

export function HomePanel({ className = "" }: { className?: string }) {
  const { panel } = useHome();
  return <div className={className}>{panel}</div>;
}

export function ServiceRow({ service, className, children }: { service: ServiceRowKey; className?: string; children: ReactNode }) {
  const { pickService } = useHome();
  return (
    <button type="button" className={className} onClick={() => pickService(service)}>
      {children}
    </button>
  );
}

export function StartEstimate({ className, children }: { className?: string; children: ReactNode }) {
  const { start } = useHome();
  return (
    <button type="button" className={className} onClick={start}>
      {children}
    </button>
  );
}
