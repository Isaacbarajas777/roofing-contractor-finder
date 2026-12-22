"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { trackLead } from "../MetaPixel";
import type { ServiceKey } from "@/lib/search-copy";

/**
 * Shared interactive match flow for the /styles showcase pages.
 * A page wraps its content in <StyleFlow theme="..."> and drops <StylePanel> wherever the
 * interactive card should live. Any <PickButton service="..."> or <ZipStart> on the page
 * starts the flow inside that panel, jumping straight to the next unanswered question.
 */

export type FlowTheme = "photo" | "utility" | "editorial" | "split" | "ad";
type Stage = "idle" | "project" | "roof" | "timeline" | "contact" | "done";
type Errors = Partial<Record<"zip" | "name" | "phone" | "email" | "form", string>>;

const MATERIALS = ["shingle", "tile", "metal", "flat"];

const PROJECTS = [
  { key: "replacement", label: "Full roof replacement" },
  { key: "repair", label: "Repair or leak" },
  { key: "storm", label: "Storm or hail damage" },
  { key: "inspection", label: "Free inspection" },
];
const ROOFS = [
  { key: "shingle", label: "Shingle", desc: "Asphalt or architectural shingles" },
  { key: "tile", label: "Tile", desc: "Clay or concrete tile" },
  { key: "metal", label: "Metal", desc: "Standing seam or metal panels" },
  { key: "flat", label: "Flat / Not sure", desc: "Low-slope membrane, or not sure" },
];
const TIMES = [
  { key: "asap", label: "ASAP / active leak" },
  { key: "30days", label: "Within 30 days" },
  { key: "1to3months", label: "1–3 months" },
  { key: "comparing", label: "Just comparing quotes" },
];
const MATERIAL_LABEL: Record<string, string> = {
  shingle: "Asphalt shingle roofs",
  tile: "Tile roofs",
  metal: "Metal roofs",
  flat: "Flat & low-slope roofs",
};
const SERVICE_LABEL: Record<string, string> = {
  ...MATERIAL_LABEL,
  replacement: "Full roof replacement",
  repair: "Leak repair",
  storm: "Storm & hail damage",
  inspection: "Free inspection",
};

function formatPhone(value: string) {
  let d = value.replace(/\D/g, "");
  if (d.length === 11 && d.startsWith("1")) d = d.slice(1);
  d = d.slice(0, 10);
  if (d.length === 0) return "";
  if (d.length < 4) return "(" + d;
  if (d.length < 7) return "(" + d.slice(0, 3) + ") " + d.slice(3);
  return "(" + d.slice(0, 3) + ") " + d.slice(3, 6) + "-" + d.slice(6);
}
const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

interface Ctx {
  theme: FlowTheme;
  stage: Stage;
  pick: (service?: ServiceKey, zip?: string) => void;
  panel: ReactNode;
}
const FlowCtx = createContext<Ctx | null>(null);

export function useStyleFlow() {
  const c = useContext(FlowCtx);
  if (!c) throw new Error("useStyleFlow must be used inside <StyleFlow>");
  return c;
}

const THEMES: Record<FlowTheme, {
  card: string; head: string; headText: string; link: string; title: string; hint: string;
  opt: string; optOn: string; chev: string; input: string; primary: string; track: string; fill: string;
  back: string; radius: string; doneIcon: string;
}> = {
  photo: {
    card: "rounded-xl border border-slate-200 bg-white shadow-[0_20px_50px_-24px_rgba(10,22,51,0.45)]",
    head: "border-b border-slate-200 bg-slate-50", headText: "text-slate-600", link: "text-[#0A58E6]",
    title: "font-sans font-bold tracking-tight text-[#0A1633]", hint: "text-slate-600",
    opt: "rounded-lg border-slate-300 bg-white hover:border-[#0A58E6] hover:bg-blue-50/40", optOn: "border-[#0A58E6] bg-blue-50",
    chev: "text-slate-400", input: "rounded-lg border-slate-300 focus:border-[#0A58E6]",
    primary: "rounded-lg bg-[#0A58E6] hover:bg-[#0847bd] text-white", track: "bg-slate-200", fill: "bg-[#0A58E6]",
    back: "text-slate-600", radius: "", doneIcon: "bg-[#0A58E6]",
  },
  utility: {
    card: "rounded-md border-2 border-[#0A1633] bg-white shadow-[6px_6px_0_#0A58E6]",
    head: "border-b-2 border-[#0A1633] bg-[#0A1633] text-white", headText: "text-slate-200", link: "text-[#9CC0FF]",
    title: "font-sans font-extrabold tracking-tight text-[#0A1633]", hint: "text-slate-600",
    opt: "rounded-md border-2 border-slate-300 bg-white hover:border-[#0A1633]", optOn: "border-[#0A1633] bg-[#EAF1FE]",
    chev: "text-[#0A1633]", input: "rounded-md border-2 border-slate-300 focus:border-[#0A1633]",
    primary: "rounded-md bg-[#0A58E6] hover:bg-[#0847bd] text-white", track: "bg-slate-200", fill: "bg-[#0A58E6]",
    back: "text-slate-700", radius: "", doneIcon: "bg-[#0A1633]",
  },
  editorial: {
    card: "rounded-none border border-[#D9D2C3] bg-[#FBFAF6] shadow-[0_30px_60px_-40px_rgba(28,26,23,0.5)]",
    head: "border-b border-[#D9D2C3] bg-[#F1EDE3]", headText: "text-[#5B564C]", link: "text-[#0A58E6]",
    title: "font-display font-medium tracking-[-0.01em] text-[#1C1A17]", hint: "text-[#5B564C]",
    opt: "rounded-none border-[#CFC7B6] bg-[#FBFAF6] hover:border-[#1C1A17]", optOn: "border-[#1C1A17] bg-[#F1EDE3]",
    chev: "text-[#8A8375]", input: "rounded-none border-[#CFC7B6] focus:border-[#1C1A17]",
    primary: "rounded-none bg-[#1C1A17] hover:bg-[#33302A] text-[#F6F3EC]", track: "bg-[#E3DCCD]", fill: "bg-[#1C1A17]",
    back: "text-[#5B564C]", radius: "", doneIcon: "bg-[#1C1A17]",
  },
  split: {
    card: "rounded-2xl border border-slate-200 bg-white shadow-[0_24px_60px_-28px_rgba(10,22,51,0.35)]",
    head: "border-b border-slate-100 bg-white", headText: "text-slate-500", link: "text-[#0A58E6]",
    title: "font-sans font-bold tracking-[-0.02em] text-[#0A1633]", hint: "text-slate-600",
    opt: "rounded-xl border-slate-200 bg-slate-50 hover:border-[#0A58E6] hover:bg-white", optOn: "border-[#0A58E6] bg-[#EEF3FE]",
    chev: "text-slate-400", input: "rounded-xl border-slate-200 focus:border-[#0A58E6]",
    primary: "rounded-xl bg-[#0A1633] hover:bg-[#14244d] text-white", track: "bg-slate-100", fill: "bg-[#0A58E6]",
    back: "text-slate-600", radius: "", doneIcon: "bg-[#0A58E6]",
  },
  ad: {
    card: "rounded-2xl border border-slate-200 bg-white shadow-[0_18px_40px_-20px_rgba(10,22,51,0.4)]",
    head: "border-b border-slate-200 bg-white", headText: "text-slate-600", link: "text-[#0A58E6]",
    title: "font-sans font-extrabold tracking-tight text-[#0A1633]", hint: "text-slate-600",
    opt: "rounded-xl border-2 border-slate-200 bg-white hover:border-[#0A58E6] hover:bg-blue-50/40", optOn: "border-[#0A58E6] bg-blue-50",
    chev: "text-[#0A58E6]", input: "rounded-xl border-2 border-slate-200 focus:border-[#0A58E6]",
    primary: "rounded-xl bg-[#0A58E6] hover:bg-[#0847bd] text-white", track: "bg-slate-200", fill: "bg-[#16A34A]",
    back: "text-slate-600", radius: "", doneIcon: "bg-[#16A34A]",
  },
};

export function StyleFlow({ theme, children }: { theme: FlowTheme; children: ReactNode }) {
  const [stage, setStage] = useState<Stage>("idle");
  const [service, setService] = useState<string>("");
  const [project, setProject] = useState("");
  const [roof, setRoof] = useState("");
  const [timeline, setTimeline] = useState("");
  const [zip, setZip] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const startedAt = useRef(0);
  const panelRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const t = THEMES[theme];

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (!moved.current) {
      moved.current = true;
      return;
    }
    if (stage === "idle") return;
    headingRef.current?.focus({ preventScroll: true });
  }, [stage]);

  const scrollToPanel = () => {
    window.setTimeout(() => {
      const el = panelRef.current;
      if (!el) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const top = el.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top: Math.max(0, top), behavior: reduce ? "auto" : "smooth" });
    }, 40);
  };

  const pick = (svc?: ServiceKey, z?: string) => {
    setErrors({});
    setTimeline("");
    if (z !== undefined) setZip(/^\d{5}$/.test(z) ? z : "");
    if (!svc) {
      setService("");
      setProject("");
      setRoof("");
      setStage("project");
    } else if (MATERIALS.includes(svc)) {
      setService(svc);
      setRoof(svc);
      setProject("");
      setStage("project");
    } else {
      setService(svc);
      setProject(svc);
      setRoof("");
      setStage("roof");
    }
    scrollToPanel();
  };

  const roofKnown = MATERIALS.includes(service);
  function needsAskProject() {
    return !service || MATERIALS.includes(service);
  }
  const flow: Stage[] = needsAskProject()
    ? roofKnown
      ? ["project", "timeline", "contact"]
      : ["project", "roof", "timeline", "contact"]
    : ["roof", "timeline", "contact"];
  const stepIndex = flow.indexOf(stage);

  const back = () => {
    if (stepIndex <= 0) setStage("idle");
    else setStage(flow[stepIndex - 1]);
  };

  const validate = () => {
    const e: Errors = {};
    if (!/^\d{5}$/.test(zip.trim())) e.zip = "Enter a 5-digit ZIP code.";
    if (name.trim().length < 2) e.name = "Enter your name.";
    const digits = phone.replace(/\D/g, "");
    if (!(digits.length === 10 || (digits.length === 11 && digits.startsWith("1")))) e.phone = "Enter a 10-digit phone number.";
    if (email.trim() && !isEmail(email.trim())) e.email = "Enter a valid email, or leave it blank.";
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
          language: "en",
          website,
          startedAt: startedAt.current,
        }),
      });
      if (res.status === 429) {
        setErrors({ form: "Too many requests. Please wait a few minutes and try again." });
        return;
      }
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean };
      if (!res.ok || !data.ok) {
        setErrors({ form: "Something went wrong. Please check your details and try again." });
        return;
      }
      trackLead("en");
      setStage("done");
    } catch {
      setErrors({ form: "Something went wrong. Please try again." });
    } finally {
      setSending(false);
    }
  };

  const restart = () => {
    setService(""); setProject(""); setRoof(""); setTimeline(""); setZip("");
    setName(""); setPhone(""); setEmail(""); setErrors({});
    startedAt.current = Date.now();
    setStage("idle");
  };

  const lbl = (list: { key: string; label: string }[], key: string) => list.find((o) => o.key === key)?.label ?? "Not specified";

  const inputBase = "block h-12 w-full border bg-white px-3.5 text-[16px] text-[#0A1633] placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-[#0A58E6]/20 ";
  const optBtn = (on: boolean) =>
    "group flex min-h-[60px] w-full items-center justify-between gap-4 border px-4 py-3 text-left transition active:scale-[0.99] " + (on ? t.optOn : t.opt);
  const Chevron = () => (
    <svg viewBox="0 0 20 20" className={"h-4 w-4 shrink-0 " + t.chev} aria-hidden="true">
      <path d="m7.5 4.5 5.5 5.5-5.5 5.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );

  const total = flow.length;
  const n = stepIndex + 1;

  const panel = (
    <div ref={panelRef} id="match" className="scroll-mt-20" data-stage={stage}>
      {stage !== "idle" && (
        <div className={"step-in overflow-hidden " + t.card}>
          <div className={"flex items-center justify-between gap-4 px-5 py-3.5 text-[14px] " + t.head}>
            <p className={"min-w-0 truncate " + t.headText}>
              {service ? (
                <>
                  <span className="font-semibold">Selected:</span> {SERVICE_LABEL[service]}
                </>
              ) : /^\d{5}$/.test(zip) ? (
                <>
                  <span className="font-semibold">ZIP:</span> {zip}
                </>
              ) : (
                <span className="font-semibold">Free roofing estimate</span>
              )}
            </p>
            {stage !== "done" && (
              <button type="button" onClick={() => setStage("idle")} className={"shrink-0 font-semibold underline-offset-4 hover:underline " + t.link}>
                Change
              </button>
            )}
          </div>

          <div className="p-5 sm:p-6">
            {stage !== "done" && (
              <div className="mb-5">
                <p className={"text-[13px] font-medium " + t.headText}>
                  Step {n} of {total}
                </p>
                <div className={"mt-2 flex gap-1.5 " + ""} aria-hidden="true">
                  {flow.map((s, i) => (
                    <span key={s} className={"h-1.5 flex-1 rounded-full " + (i <= stepIndex ? t.fill : t.track)} />
                  ))}
                </div>
              </div>
            )}

            {stage === "project" && (
              <div>
                <h2 ref={headingRef} tabIndex={-1} className={"text-[1.5rem] leading-tight outline-none " + t.title}>
                  What do you need help with?
                </h2>
                <div className="mt-4 grid gap-2.5">
                  {PROJECTS.map((o) => (
                    <button key={o.key} type="button" aria-pressed={project === o.key} onClick={() => { setProject(o.key); setStage(roofKnown ? "timeline" : "roof"); }} className={optBtn(project === o.key)}>
                      <span className="text-[16px] font-semibold text-[#0A1633]">{o.label}</span>
                      <Chevron />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {stage === "roof" && (
              <div>
                <h2 ref={headingRef} tabIndex={-1} className={"text-[1.5rem] leading-tight outline-none " + t.title}>
                  What kind of roof do you have?
                </h2>
                <div className="mt-4 grid gap-2.5">
                  {ROOFS.map((o) => (
                    <button key={o.key} type="button" aria-pressed={roof === o.key} onClick={() => { setRoof(o.key); setStage("timeline"); }} className={optBtn(roof === o.key)}>
                      <span>
                        <span className="block text-[16px] font-semibold text-[#0A1633]">{o.label}</span>
                        <span className={"block text-[14px] " + t.hint}>{o.desc}</span>
                      </span>
                      <Chevron />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {stage === "timeline" && (
              <div>
                <h2 ref={headingRef} tabIndex={-1} className={"text-[1.5rem] leading-tight outline-none " + t.title}>
                  When do you want the work done?
                </h2>
                <div className="mt-4 grid gap-2.5">
                  {TIMES.map((o) => (
                    <button key={o.key} type="button" aria-pressed={timeline === o.key} onClick={() => { setTimeline(o.key); setStage("contact"); }} className={optBtn(timeline === o.key)}>
                      <span className="text-[16px] font-semibold text-[#0A1633]">{o.label}</span>
                      <Chevron />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {stage === "contact" && (
              <form onSubmit={submit} noValidate>
                <h2 ref={headingRef} tabIndex={-1} className={"text-[1.5rem] leading-tight outline-none " + t.title}>
                  Where should the estimate be sent?
                </h2>
                <p className={"mt-1.5 text-[15px] leading-relaxed " + t.hint}>A roofing contractor serving your ZIP code will use these details to reach you.</p>
                <div className="mt-4 grid gap-3.5">
                  <label className="block">
                    <span className="mb-1.5 block text-[14px] font-semibold text-[#0A1633]">Full name</span>
                    <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className={inputBase + t.input + (errors.name ? " !border-red-500" : "")} />
                    {errors.name && <span className="mt-1 block text-[13px] text-red-600">{errors.name}</span>}
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-[14px] font-semibold text-[#0A1633]">Phone number</span>
                    <input value={phone} onChange={(e) => setPhone(formatPhone(e.target.value))} type="tel" inputMode="tel" autoComplete="tel" className={inputBase + t.input + (errors.phone ? " !border-red-500" : "")} />
                    {errors.phone && <span className="mt-1 block text-[13px] text-red-600">{errors.phone}</span>}
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-[14px] font-semibold text-[#0A1633]">ZIP code</span>
                    <input value={zip} onChange={(e) => setZip(e.target.value.replace(/\D/g, "").slice(0, 5))} inputMode="numeric" autoComplete="postal-code" className={inputBase + t.input + (errors.zip ? " !border-red-500" : "")} />
                    {errors.zip && <span className="mt-1 block text-[13px] text-red-600">{errors.zip}</span>}
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-[14px] font-semibold text-[#0A1633]">
                      Email <span className="font-normal text-slate-500">(optional)</span>
                    </span>
                    <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" autoComplete="email" className={inputBase + t.input + (errors.email ? " !border-red-500" : "")} />
                    {errors.email && <span className="mt-1 block text-[13px] text-red-600">{errors.email}</span>}
                  </label>
                  <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
                    <label>
                      Website
                      <input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
                    </label>
                  </div>
                </div>
                <p className={"mt-4 text-[13px] leading-relaxed " + t.hint}>
                  By submitting, you agree to be contacted about your request. See our{" "}
                  <Link href="/privacy" className="underline underline-offset-2">Privacy Policy</Link>.
                </p>
                {errors.form && <p className="mt-3 text-[14px] text-red-600">{errors.form}</p>}
                <button type="submit" disabled={sending} className={"mt-4 h-13 min-h-[52px] w-full text-[17px] font-semibold transition active:scale-[0.99] disabled:opacity-70 " + t.primary}>
                  {sending ? "Sending…" : "Get my free estimate"}
                </button>
              </form>
            )}

            {stage === "done" && (
              <div>
                <div className="flex items-start gap-3">
                  <span className={"mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white " + t.doneIcon}>
                    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
                      <path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <div>
                    <h2 ref={headingRef} tabIndex={-1} className={"text-[1.4rem] leading-tight outline-none " + t.title}>Request received</h2>
                    <p className={"mt-1 text-[15px] leading-relaxed " + t.hint}>A local roofing contractor will reach out shortly with your free estimate.</p>
                  </div>
                </div>
                <dl className="mt-5 divide-y divide-slate-200 border-y border-slate-200 text-[14px]">
                  {[
                    ["Service", project ? lbl(PROJECTS, project) : "Not specified"],
                    ["Roof type", lbl(ROOFS, roof)],
                    ["Timeline", lbl(TIMES, timeline)],
                    ["ZIP code", zip],
                    ["Name", name],
                    ["Phone", phone],
                  ].map(([k, v]) => (
                    <div key={k} className="flex items-start justify-between gap-4 py-2.5">
                      <dt className="text-slate-600">{k}</dt>
                      <dd className="text-right font-semibold text-[#0A1633]">{v}</dd>
                    </div>
                  ))}
                </dl>
                <button type="button" onClick={restart} className={"mt-5 text-[14px] font-semibold underline-offset-4 hover:underline " + t.link}>
                  Start a new request
                </button>
              </div>
            )}

            {stage !== "done" && (
              <button type="button" onClick={back} className={"mt-5 inline-flex items-center gap-1.5 text-[14px] font-medium " + t.back}>
                <span aria-hidden="true">←</span> Back
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );

  return <FlowCtx.Provider value={{ theme, stage, pick, panel }}>{children}</FlowCtx.Provider>;
}

/** Renders the page's own starting UI while idle, and the match flow once a choice is made. */
export function StylePanel({ idle, className = "" }: { idle: ReactNode; className?: string }) {
  const { stage, panel } = useStyleFlow();
  return (
    <div className={className}>
      {stage === "idle" ? idle : null}
      {panel}
    </div>
  );
}

/** A button anywhere on the page that starts the match flow at the next question. */
export function PickButton({ service, className, children, ...rest }: { service?: ServiceKey; className?: string; children: ReactNode; "aria-label"?: string }) {
  const { pick } = useStyleFlow();
  return (
    <button type="button" className={className} onClick={() => pick(service)} {...rest}>
      {children}
    </button>
  );
}

/** ZIP + button form that starts the flow and carries a valid ZIP to the contact step. */
export function ZipStart({
  service,
  className,
  inputClassName,
  buttonClassName,
  buttonLabel,
  placeholder = "ZIP code",
  select,
}: {
  service?: ServiceKey;
  className?: string;
  inputClassName?: string;
  buttonClassName?: string;
  buttonLabel: ReactNode;
  placeholder?: string;
  select?: { className: string; options: { key: ServiceKey; label: string }[]; placeholder: string };
}) {
  const { pick } = useStyleFlow();
  const [zip, setZip] = useState("");
  const [svc, setSvc] = useState<ServiceKey | "">(service ?? "");
  const [err, setErr] = useState(false);
  return (
    <form
      noValidate
      className={className}
      onSubmit={(e) => {
        e.preventDefault();
        if (zip && !/^\d{5}$/.test(zip)) {
          setErr(true);
          return;
        }
        setErr(false);
        pick(svc || undefined, zip);
      }}
    >
      {select && (
        <select aria-label="Service" value={svc} onChange={(e) => setSvc(e.target.value as ServiceKey | "")} className={select.className}>
          <option value="">{select.placeholder}</option>
          {select.options.map((o) => (
            <option key={o.key} value={o.key}>{o.label}</option>
          ))}
        </select>
      )}
      <input
        aria-label="ZIP code"
        aria-invalid={err || undefined}
        value={zip}
        onChange={(e) => { setZip(e.target.value.replace(/\D/g, "").slice(0, 5)); setErr(false); }}
        inputMode="numeric"
        autoComplete="postal-code"
        placeholder={placeholder}
        className={inputClassName + (err ? " !border-red-500" : "")}
      />
      <button type="submit" className={buttonClassName}>{buttonLabel}</button>
      {err && <p className="basis-full text-[13px] text-red-600">Enter a 5-digit ZIP code, or leave it blank.</p>}
    </form>
  );
}
