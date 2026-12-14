import { Link } from "react-router-dom";
import {
  ArrowRight, ArrowUpRight, Calculator, Check, Code2, Cpu, FileText, Mail, MessageSquareText, Mic2, Building2,
  ShieldCheck, Sparkles, Users, BarChart3, CreditCard, KeyRound, Lock,
} from "lucide-react";
import { useReveal, useSeo } from "../lib/hooks";
import { SectionHeading, CTASection } from "../components/ui";
import { SplitText } from "../lib/motion";
import { HirexMark, HirexWordmark } from "../components/HirexMark";
import { site } from "../config/site";

const APP_URL = "https://hirex-navy.vercel.app";
const IMG = "/images/hirex";

const stats = [
  { v: "6", l: "assessment sections, from aptitude to a spoken interview" },
  { v: "1,000", l: "concurrent students in our load test, with 0 errors" },
  { v: "~3 s", l: "for the AI to turn a question paper into an exam" },
  { v: "<2 s", l: "to mark a submitted paper, written answers included" },
];

const sections = [
  { icon: Calculator, t: "Hard Aptitude", d: "30 advanced questions on quantitative reasoning and problem solving." },
  { icon: MessageSquareText, t: "English Communication", d: "Listening, reading, speaking, grammar and sentence formation." },
  { icon: Cpu, t: "AI Literacy & Technical", d: "GenAI, agents, RAG and LLMs, with DBMS, OOP, networking and web development." },
  { icon: Code2, t: "Coding I", d: "Two real-time DSA problems with sample tests and hidden test cases." },
  { icon: Sparkles, t: "Coding II", d: "An AI-assisted case study and a debugging task, with a set AI-help budget." },
  { icon: Mic2, t: "Technical Interview", d: "A spoken AI interview built from the student's own CV and projects." },
];

const features = [
  {
    kicker: "Proctored tests & live coding",
    title: <>Camera on, screen shared, <em>answers saved as they type.</em></>,
    text: "Every section runs in the browser with consent-first proctoring. Coding rounds have a real editor, run code against sample tests, and mark against hidden cases.",
    points: ["Face, gaze, tab and screen events logged for every attempt", "Answers autosaved, so a dropped connection loses nothing", "Python, C, C++ and Java in the coding rounds"],
    img: "coding", alt: "Hirex Coding I round with the problem statement, a code editor and test cases",
  },
  {
    kicker: "Exam builder",
    title: <>Upload your own paper. <em>Get an exam.</em></>,
    text: "Faculty upload the question paper they already have. The AI separates questions, options, marks and the answer key, works out any missing answers and flags them for checking.",
    points: ["PDF, Word or plain-text papers", "Review and edit every question before publishing", "Schedule for all students or a chosen group"],
    img: "exam-builder", alt: "Hirex exam builder reviewing questions the AI extracted from an uploaded paper",
  },
  {
    kicker: "Mail agent",
    title: <>Nobody misses an exam <em>because of a lost message.</em></>,
    text: "When an exam is scheduled, every assigned student gets an email, then a reminder 30 minutes before it starts. Delivery is tracked and retried automatically.",
    points: ["Schedule notices and 30-minute reminders", "Delivery status for every email", "Exams appear in each student's portal automatically"],
    img: "mail-reminder", alt: "Hirex reminder email that a campus placement test starts in 30 minutes",
  },
  {
    kicker: "Results & reports",
    title: <>Marked by AI <em>the minute they submit.</em></>,
    text: "Multiple-choice and written answers are marked instantly. Each student gets a report with section scores, AI feedback and every integrity event, and faculty can review all of it.",
    points: ["Per-question marks and AI feedback", "Integrity score with the evidence behind each flag", "Results ready for the shortlist the same day"],
    img: "results", alt: "Hirex exam results with scores per student and per question",
  },
  {
    kicker: "Recruiter console",
    title: <>See who is ready, <em>section by section.</em></>,
    text: "The placement cell sees every student live: who is online, who finished, average scores per section, score distribution and integrity flags, with a CSV export for each recruiter.",
    points: ["Live view of registered, active and completed students", "Section performance and score distribution", "Export a shortlist to CSV in one click"],
    img: "console", alt: "Hirex recruiter console with candidate counts, section performance and recent activity",
  },
];

const steps = [
  { n: "01", t: "Sign up free", d: "Students create an account and try every section once, free." },
  { n: "02", t: "Practise for real", d: "Proctored tests, live coding and a spoken AI interview, marked by AI." },
  { n: "03", t: "Run your drives", d: "The placement cell uploads papers, schedules exams and lets the mail agent remind everyone." },
  { n: "04", t: "Shortlist with evidence", d: "Reports and integrity flags per student, exported for each visiting company." },
];

const proPlans = [
  { name: "1 month", price: "₹199", note: "a focused month before a drive" },
  { name: "Placement season", price: "₹599", note: "6 months, the whole season", best: true },
  { name: "1 year", price: "₹999", note: "internships to final placements" },
];

const faqs = [
  { q: "Is there a free plan?", a: "Yes. Every new student gets a one-time free trial: one attempt at each of the six sections, with the same proctoring, AI marking and report as paying students. No card is needed." },
  { q: "What does Hirex Pro add?", a: "Unlimited retakes of all six sections, unlimited AI voice interviews from the student's CV, and every report and piece of AI feedback kept in their history. Buying again adds time on top." },
  { q: "How does Enterprise work for a college?", a: "The college buys online from the Hirex recruiter sign-in page and is signed straight into its console. It gets 2 recruiter logins and up to 500 students. Students join with the college's institution code and get Pro included." },
  { q: "How are payments handled?", a: "Through Razorpay, using UPI, cards, net banking or wallets. Hirex never sees card or bank details, and access is switched on only after the server has confirmed the payment with Razorpay." },
  { q: "Is each college's data kept separate?", a: "Yes. A college's recruiters see only their own students, reports, exams and emails, and its scheduled exams reach only its own students." },
  { q: "Do students need to install anything?", a: "No. Hirex runs in the browser on any laptop. Camera and screen sharing start only after the student allows them, and only during proctored sections." },
];

function Shot({ name, alt, className = "" }: { name: string; alt: string; className?: string }) {
  return (
    <figure className={`overflow-hidden rounded-2xl border border-black/10 bg-[#0c0c0e] shadow-[0_40px_80px_-40px_rgba(23,23,23,.55)] ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-[#FF5F57]" /><span className="h-2 w-2 rounded-full bg-[#FEBC2E]" /><span className="h-2 w-2 rounded-full bg-[#28C840]" />
        <span className="ml-3 truncate text-[11px] text-white/35">hirex-navy.vercel.app</span>
      </div>
      <img src={`${IMG}/${name}.webp`} alt={alt} loading="lazy" className="w-full" />
    </figure>
  );
}

export default function Hirex() {
  useSeo(
    "Hirex — AI Placement Preparation Platform",
    "Hirex by AIZenera: proctored aptitude, English, AI and coding tests plus a spoken AI interview, an exam builder, mail agent and recruiter console. Free trial for every student, Pro from ₹199, Enterprise for colleges from ₹20,000.",
  );
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref}>
      {/* ---------------------------------------------------------------- hero */}
      <section className="relative isolate overflow-hidden bg-night text-ivory">
        <div className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[38rem] w-[38rem] rounded-full bg-[#c8ff2e]/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-48 -left-32 -z-10 h-[30rem] w-[30rem] rounded-full bg-accent/20 blur-3xl" />
        <div className="container-site grid items-center gap-12 pb-20 pt-16 sm:pb-24 sm:pt-20 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="flex animate-rise items-center gap-4">
              <HirexMark className="h-14 w-14" />
              <div>
                <HirexWordmark className="block text-3xl leading-none" />
                <span className="mt-1 block text-sm text-white/50">by {site.name} · placement preparation & assessment</span>
              </div>
            </div>
            <h1 className="reveal mt-10 font-serif text-[2.6rem] leading-[1.04] sm:text-6xl lg:text-[4.2rem]">
              <SplitText delay={100} step={70}>{<>Make every student <em className="text-[#c8ff2e]">placement-ready.</em></>}</SplitText>
            </h1>
            <p className="mt-7 max-w-xl animate-rise text-lg leading-relaxed text-white/65 [animation-delay:.16s] sm:text-xl">
              Practice tests, live coding and a spoken AI interview built from each student's CV, all proctored and marked by AI. Placement cells run mock drives and real campus drives for 1,000+ students at a time.
            </p>
            <div className="mt-9 flex animate-rise flex-wrap gap-3 [animation-delay:.24s]">
              <a href={APP_URL} target="_blank" rel="noopener noreferrer" className="btn bg-[#c8ff2e] text-ink hover:bg-[#d8ff6a]">
                Try Hirex free <ArrowUpRight size={16} />
              </a>
              <a href="#plans" className="btn-ghost-light">See plans</a>
            </div>
            <p className="mt-5 animate-rise text-sm text-white/45 [animation-delay:.3s]">Free trial: one attempt at every section, no card needed.</p>
          </div>
          <div className="reveal lg:col-span-6">
            <Shot name="console" alt="Hirex recruiter console showing candidates, section performance and recent activity" />
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="container-site grid grid-cols-2 lg:grid-cols-4">
            {stats.map((s, i) => (
              <div key={s.l} className={`reveal py-8 pr-4 sm:px-6 ${i > 0 ? "lg:border-l lg:border-white/10" : ""} ${i % 2 ? "border-l border-white/10 pl-4 lg:pl-6" : ""} ${i < 2 ? "border-b border-white/10 lg:border-b-0" : ""}`}>
                <p className="font-serif text-4xl text-[#c8ff2e] sm:text-5xl">{s.v}</p>
                <p className="mt-2 text-sm leading-snug text-white/55">{s.l}</p>
              </div>
            ))}
          </div>
          <p className="container-site pb-6 text-xs text-white/35">Figures from {site.name}'s own tests on the production code, December 2026.</p>
        </div>
      </section>

      {/* ------------------------------------------------------------ sections */}
      <section className="section">
        <div className="container-site">
          <SectionHeading eyebrow="The platform" title={<>Six sections that mirror <em>real campus hiring.</em></>} intro="Each section has its own questions, timer and proctoring. Students take them in any order, and the placement cell sees results the moment they submit." />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {sections.map(({ icon: I, t, d }, i) => (
              <article key={t} className="reveal group rounded-2xl border border-line bg-white/70 p-7 transition-all duration-500 hover:-translate-y-1 hover:border-ink hover:bg-ink" style={{ transitionDelay: `${(i % 3) * 60}ms` }}>
                <div className="flex items-start justify-between">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-ink text-[#c8ff2e] transition-colors duration-500 group-hover:bg-[#c8ff2e] group-hover:text-ink"><I size={22} strokeWidth={1.75} /></span>
                  <span className="font-serif text-sm italic text-muted group-hover:text-white/40">0{i + 1}</span>
                </div>
                <h3 className="mt-7 text-2xl transition-colors group-hover:text-ivory">{t}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted transition-colors group-hover:text-white/60">{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------- AI interview */}
      <section className="section bg-night text-ivory">
        <div className="container-site grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading light eyebrow="AI voice interview" title={<>Every student gets <em>a real interview.</em></>} intro="Students upload their CV and talk to an AI interviewer. It asks about their own projects and skills, follows up on what they say, and gives feedback after every answer." />
          </div>
          <ul className="reveal grid gap-4 lg:col-span-5 lg:col-start-8">
            {["Questions built from the student's own CV and projects", "Spoken answers, with a live transcript", "Follow-up questions that react to each answer", "A scored report with feedback the student can act on"].map((t) => (
              <li key={t} className="flex gap-3 border-b border-white/10 pb-4 text-lg text-white/80"><Check size={20} className="mt-1 shrink-0 text-[#c8ff2e]" />{t}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* ----------------------------------------------------------- features */}
      <section className="section">
        <div className="container-site space-y-24 lg:space-y-32">
          {features.map((f, i) => (
            <div key={f.kicker} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <div className={`lg:col-span-5 ${i % 2 ? "lg:order-2 lg:col-start-8" : ""}`}>
                <SectionHeading eyebrow={f.kicker} title={f.title} intro={f.text} />
                <ul className="reveal mt-7 space-y-3">
                  {f.points.map((p) => <li key={p} className="flex gap-2.5 text-[15px]"><Check size={17} className="mt-0.5 shrink-0 text-accent" />{p}</li>)}
                </ul>
              </div>
              <div className={`reveal lg:col-span-7 ${i % 2 ? "lg:order-1 lg:col-start-1" : ""}`}>
                <Shot name={f.img} alt={f.alt} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* -------------------------------------------------------- how it works */}
      <section className="section bg-sand">
        <div className="container-site">
          <SectionHeading eyebrow="How it works" title={<>From sign-up to shortlist, <em>with no manual steps.</em></>} />
          <div className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <div key={s.n} className="reveal border-t border-ink/15 pt-8">
                <span className="font-serif text-4xl italic text-accent">{s.n}</span>
                <h3 className="mt-4 text-2xl">{s.t}</h3>
                <p className="mt-2 text-muted">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------- plans */}
      <section id="plans" className="section scroll-mt-20">
        <div className="container-site">
          <SectionHeading eyebrow="Plans & pricing" title={<>Free to try. <em>Simple to scale.</em></>} intro="Students try every section free once. Then they buy Pro themselves, or get it through their college's Enterprise licence." />

          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {/* free */}
            <article className="reveal flex flex-col rounded-2xl border border-line bg-white/70 p-7 sm:p-8">
              <span className="self-start rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">Every new student</span>
              <h3 className="mt-6 text-2xl">Free trial</h3>
              <p className="mt-3 font-serif text-5xl">₹0</p>
              <p className="mt-1 text-sm text-muted">one time per student</p>
              <ul className="mt-6 flex-1 space-y-2.5 border-t border-line pt-6">
                {["One attempt at each of the 6 sections", "Proctoring, AI marking and the full report", "No card needed, just sign up"].map((t) => <li key={t} className="flex gap-2.5 text-[15px]"><Check size={16} className="mt-1 shrink-0 text-accent" />{t}</li>)}
              </ul>
              <a href={APP_URL} target="_blank" rel="noopener noreferrer" className="btn-outline mt-8">Start free <ArrowUpRight size={16} /></a>
            </article>

            {/* pro */}
            <article className="reveal flex flex-col rounded-2xl border border-line bg-white/70 p-7 sm:p-8 [transition-delay:60ms]">
              <span className="self-start rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-dark">For individual students</span>
              <h3 className="mt-6 text-2xl">Hirex Pro</h3>
              <div className="mt-4 grid gap-2.5">
                {proPlans.map((p) => (
                  <div key={p.name} className={`flex items-center justify-between rounded-xl border px-4 py-3 ${p.best ? "border-accent bg-accent-soft/60" : "border-line"}`}>
                    <div><p className="text-[15px] font-medium">{p.name}{p.best && <span className="ml-2 rounded-full bg-accent px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">Best value</span>}</p><p className="text-xs text-muted">{p.note}</p></div>
                    <p className="font-serif text-2xl">{p.price}</p>
                  </div>
                ))}
              </div>
              <ul className="mt-6 flex-1 space-y-2.5 border-t border-line pt-6">
                {["Unlimited retakes of all six sections", "Unlimited AI voice interviews from the CV", "Every report and AI feedback kept"].map((t) => <li key={t} className="flex gap-2.5 text-[15px]"><Check size={16} className="mt-1 shrink-0 text-accent" />{t}</li>)}
              </ul>
              <a href={APP_URL} target="_blank" rel="noopener noreferrer" className="btn-primary mt-8">Go Pro <ArrowUpRight size={16} /></a>
            </article>

            {/* enterprise */}
            <article className="reveal relative flex flex-col overflow-hidden rounded-2xl bg-night p-7 text-ivory sm:p-8 [transition-delay:120ms]">
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#c8ff2e]/15 blur-2xl" />
              <span className="self-start rounded-full bg-[#c8ff2e] px-3 py-1 text-xs font-semibold text-ink">For colleges</span>
              <h3 className="mt-6 text-2xl">Hirex Enterprise</h3>
              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <div className="rounded-xl border border-white/15 px-4 py-3"><p className="font-serif text-3xl">₹20,000</p><p className="text-xs text-white/55">3 months</p></div>
                <div className="rounded-xl border border-[#c8ff2e]/60 bg-[#c8ff2e]/10 px-4 py-3"><p className="font-serif text-3xl">₹60,000</p><p className="text-xs text-white/55">1 year · save ₹20,000</p></div>
              </div>
              <ul className="mt-6 flex-1 space-y-2.5 border-t border-white/10 pt-6">
                {["2 recruiter logins for the placement cell", "Up to 500 students, each with Pro included", "Exam builder, mail agent and recruiter console", "About ₹10 per student per month on the yearly plan"].map((t) => <li key={t} className="flex gap-2.5 text-[15px] text-white/80"><Check size={16} className="mt-1 shrink-0 text-[#c8ff2e]" />{t}</li>)}
              </ul>
              <a href={APP_URL} target="_blank" rel="noopener noreferrer" className="btn mt-8 bg-[#c8ff2e] text-ink hover:bg-[#d8ff6a]">Get Enterprise <ArrowUpRight size={16} /></a>
            </article>
          </div>
          <p className="reveal mt-6 text-sm text-muted">Prices in Indian rupees, as charged at Razorpay checkout. The per-student figure assumes all 500 seats are used.</p>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            <figure className="reveal"><Shot name="free-trial" alt="Student dashboard with the free trial banner: one attempt at each of the 6 sections, 4 of 6 left" /><figcaption className="mt-3 text-sm text-muted">The free trial on a new student's dashboard</figcaption></figure>
            <figure className="reveal [transition-delay:60ms]"><Shot name="pro-plans" alt="The Hirex Pro dialog with plans at ₹199, ₹599 and ₹999 and an institution code field" /><figcaption className="mt-3 text-sm text-muted">Go Pro: three passes, or a college code</figcaption></figure>
            <figure className="reveal [transition-delay:120ms]"><Shot name="enterprise" alt="The Hirex Enterprise checkout with the 3-month and 1-year plans and the institution form" /><figcaption className="mt-3 text-sm text-muted">Enterprise checkout for colleges</figcaption></figure>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------ for colleges */}
      <section className="section bg-night text-ivory">
        <div className="container-site grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading light eyebrow="For colleges" title={<>One code joins the batch. <em>The college stays in control.</em></>} intro="After buying Enterprise, the placement officer gets an institution code to share. Students enter it at sign-up and get Pro included until the licence ends." />
            <div className="reveal mt-8 grid gap-4">
              {[
                { i: KeyRound, t: "Join by code", d: "An 8-character code or a sign-up link, with the 500-seat limit checked each time." },
                { i: Users, t: "Team & renewal", d: "Add or remove the second recruiter, issue a new code and renew online." },
                { i: Lock, t: "Separate data", d: "Each college sees only its own students, reports, exams and emails." },
              ].map(({ i: I, t, d }) => (
                <div key={t} className="flex gap-4"><I size={22} className="mt-1 shrink-0 text-[#c8ff2e]" strokeWidth={1.6} /><div><h3 className="font-sans text-lg font-semibold">{t}</h3><p className="text-white/60">{d}</p></div></div>
              ))}
            </div>
          </div>
          <div className="reveal lg:col-span-7">
            <Shot name="institution" alt="Hirex institution page with the licence, 12 of 500 students, 2 of 2 recruiters, the institution code and the recruiter team" />
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------- payments + trust */}
      <section className="section">
        <div className="container-site">
          <SectionHeading eyebrow="Payments & trust" title={<>Paid in a minute, <em>checked by the server.</em></>} />
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              { i: CreditCard, t: "Razorpay checkout", d: "UPI, cards, net banking or wallets. Hirex never sees card or bank details." },
              { i: ShieldCheck, t: "Verified before access", d: "The server checks Razorpay's signature and confirms the payment before switching anything on." },
              { i: Building2, t: "Instant setup", d: "Pro starts at once. A college's console, login and join code are created automatically." },
              { i: FileText, t: "Consent-first proctoring", d: "Camera and screen sharing start only after the student allows them, and only in proctored sections." },
            ].map(({ i: I, t, d }, k) => (
              <div key={t} className="reveal rounded-2xl border border-line bg-white/70 p-7" style={{ transitionDelay: `${k * 60}ms` }}>
                <I size={24} className="text-accent" strokeWidth={1.6} />
                <h3 className="mt-5 text-xl">{t}</h3>
                <p className="mt-2 text-[15px] text-muted">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- FAQ */}
      <section className="section border-t border-line bg-sand">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="FAQ" title={<>Questions, <em>answered.</em></>} />
            <div className="reveal mt-8 flex flex-wrap gap-3">
              <a href={APP_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">Open Hirex <ArrowUpRight size={16} /></a>
              <Link to="/contact" className="btn-outline">Talk to us <ArrowRight size={16} /></Link>
            </div>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            {faqs.map((f) => (
              <details key={f.q} className="reveal group border-b border-ink/10 py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-medium [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink/15 transition-transform duration-300 group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 max-w-2xl leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- quick links */}
      <section className="border-t border-line">
        <div className="container-site flex flex-col items-start justify-between gap-6 py-10 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <HirexMark className="h-12 w-12" />
            <div><p className="text-lg font-semibold">Hirex by {site.name}</p><p className="text-sm text-muted">Placement preparation and assessment for students and colleges.</p></div>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={APP_URL} target="_blank" rel="noopener noreferrer" className="btn-accent">Try Hirex free <ArrowUpRight size={16} /></a>
            <a href={`mailto:${site.email}?subject=Hirex%20for%20our%20college`} className="btn-outline"><Mail size={16} /> Email us</a>
            <a href="#plans" className="btn-outline"><BarChart3 size={16} /> Plans</a>
          </div>
        </div>
      </section>

      <CTASection title="Make your next batch placement-ready." text="Start with the free trial, or bring Hirex Enterprise to your college." />
    </div>
  );
}
