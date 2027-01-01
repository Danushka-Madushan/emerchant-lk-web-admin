import {
  ArrowRight,
  ArrowUpRight,
  Banknote,
  CheckCircle2,
  Clock,
  Copy,
  FileSearch,
  Link2,
  ScanLine,
  ShieldCheck,
  Upload,
} from "lucide-react";
import { Link } from "react-router-dom";
import { WEB_CLIENT_URL } from "../lib/api";

const PLANS = [
  {
    id: "STARTER",
    name: "Starter",
    price: "LKR 0",
    period: "/ month",
    description: "For social commerce sellers validating manual bank transfers.",
    features: [
      "Up to 50 payment links / month",
      "AI OCR amount & reference check",
      "SHA-256 & pHash duplicate detection",
      "15-minute stock-hold countdown",
    ],
    highlighted: false,
  },
  {
    id: "GROWTH",
    name: "Growth",
    price: "LKR 4,500",
    period: "/ month",
    description: "For growing Sri Lankan stores managing daily slip volume.",
    features: [
      "Unlimited payment links",
      "Full ELA & typography tampering forensics",
      "Global Buyer Trust Score (+94)",
      "Inventory & courier tracking sync",
    ],
    highlighted: true,
  },
  {
    id: "ENTERPRISE",
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For high-volume brands and multi-branch merchant teams.",
    features: [
      "Dedicated OCR worker capacity",
      "Custom webhook & ERP integrations",
      "Multi-staff merchant accounts",
      "Priority onboarding & SLA",
    ],
    highlighted: false,
  },
] as const;

const WORKFLOW = [
  {
    number: "01",
    title: "Create a payment link",
    description:
      "Set the order total and bank details, then share a ready-to-use link through WhatsApp, Instagram, or your store.",
    icon: Link2,
    detail: "A clear checkout for every order",
  },
  {
    number: "02",
    title: "Receive the bank slip",
    description:
      "Your buyer opens the link on their phone, follows the transfer details, and uploads a screenshot or PDF receipt.",
    icon: Upload,
    detail: "No buyer account required",
  },
  {
    number: "03",
    title: "Review with confidence",
    description:
      "OCR extraction and slip-screening signals help your team spot mismatched details and possible duplicates before fulfilment.",
    icon: ShieldCheck,
    detail: "Useful signals, clear decisions",
  },
] as const;

const HIGHLIGHTS = [
  { icon: Banknote, title: "Made for bank transfers", text: "LKR-first merchant workflows" },
  { icon: FileSearch, title: "OCR-assisted checks", text: "Amounts and references extracted" },
  { icon: ScanLine, title: "Duplicate screening", text: "SHA-256 & pHash slip matching" },
  { icon: ShieldCheck, title: "Merchant-led decisions", text: "Review before fulfilment" },
] as const;

const primaryBtn =
  "inline-flex items-center justify-center gap-2 rounded-xl bg-(--brand-primary) font-semibold text-(--text-on-brand) shadow-[0_1px_2px_rgba(10,37,64,0.12),inset_0_1px_0_rgba(255,255,255,0.14)] transition hover:bg-(--brand-hover) active:bg-(--brand-active)";
const secondaryBtn =
  "inline-flex items-center justify-center gap-2 rounded-xl border border-(--border-cool) bg-white font-semibold text-(--text-primary) shadow-card transition hover:border-[#BFDBFE] hover:bg-(--bg-accent-soft)";

function CheckoutPreview() {
  return (
    <div className="relative mx-auto w-full max-w-md" aria-hidden="true">
      <div className="absolute -inset-6 -z-10 rounded-4xl bg-linear-to-br from-[#DBEAFE]/70 via-transparent to-[#EFF6FF]/80 blur-2xl" />

      <div className="shadow-lift overflow-hidden rounded-2xl border border-(--border-subtle) bg-white">
        {/* Trust header */}
        <div className="flex items-center justify-between gap-3 border-b border-(--border-subtle) bg-(--bg-surface-subtle) px-5 py-3.5">
          <div className="min-w-0">
            <p className="truncate text-[13px] font-semibold text-(--text-primary)">Lanka Threads Boutique</p>
            <p className="mt-0.5 font-mono text-[11px] font-semibold text-(--text-muted)">ORD-2041-77</p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-(--warning-border) bg-(--warning-bg) px-2.5 py-1 text-xs font-semibold text-(--warning-text) tabular-nums">
            <Clock className="h-3.5 w-3.5" />
            14:59
          </span>
        </div>

        <div className="space-y-4 p-5">
          {/* Amount */}
          <div>
            <p className="text-xs font-medium text-(--text-muted)">Amount to pay</p>
            <p className="mt-1 text-[1.9rem] font-bold leading-none tracking-tight text-(--text-primary) tabular-nums">
              LKR 12,500.00
            </p>
          </div>

          {/* Bank box */}
          <div className="rounded-xl border border-(--border-cool) bg-(--bg-accent-soft) p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs font-medium text-(--text-muted)">Commercial Bank</p>
                <p className="mt-0.5 text-sm font-semibold text-(--text-primary)">Lanka Threads (Pvt) Ltd</p>
                <p className="mt-2 font-mono text-[15px] font-semibold tracking-wide text-(--text-primary)">
                  8012 4455 9021
                </p>
              </div>
              <span className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-lg border border-(--border-cool) bg-white px-2.5 text-xs font-semibold text-(--brand-link)">
                <Copy className="h-3.5 w-3.5" />
                Copy
              </span>
            </div>
          </div>

          {/* Processing */}
          <div className="rounded-xl border border-(--border-cool) bg-white p-4">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="inline-flex items-center gap-2 text-(--info-text)">
                <span className="animate-pulse-dot h-1.5 w-1.5 rounded-full bg-(--brand-primary)" />
                Scanning receipt
              </span>
              <span className="text-(--text-muted) tabular-nums">72%</span>
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-(--bg-accent-muted)">
              <div className="h-full w-[72%] rounded-full bg-(--brand-primary)" />
            </div>
          </div>

          {/* Verified row */}
          <div className="flex items-center gap-3 rounded-xl border border-(--success-border) bg-(--success-bg) px-4 py-3">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-(--success-text)" />
            <div className="min-w-0">
              <p className="text-[13px] font-semibold text-(--success-text)">Amount &amp; reference matched</p>
              <p className="mt-0.5 truncate font-mono text-[11px] text-(--text-secondary)">REF 20260412-889231</p>
            </div>
          </div>
        </div>
      </div>

      {/* Floating chip */}
      <div className="shadow-card absolute -bottom-5 -left-3 hidden items-center gap-2.5 rounded-xl border border-(--border-subtle) bg-white px-3.5 py-2.5 sm:flex">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-(--bg-accent-soft) text-(--brand-primary)">
          <ShieldCheck className="h-4 w-4" />
        </span>
        <div>
          <p className="text-xs font-semibold text-(--text-primary)">No duplicate found</p>
          <p className="text-[11px] text-(--text-muted)">SHA-256 · pHash</p>
        </div>
      </div>
    </div>
  );
}

export function LandingPage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-(--bg-canvas) text-(--text-primary)">
      <header className="sticky top-0 z-30 border-b border-(--border-subtle) bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link to="/" className="group flex shrink-0 items-center gap-2.5" aria-label="eMerchantLK home">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-(--brand-primary) text-sm font-bold tracking-tight text-white shadow-sm transition group-hover:bg-(--brand-hover)">
              eM
            </span>
            <span className="text-[17px] font-bold tracking-[-0.04em] text-(--text-primary)">
              eMerchant<span className="text-(--brand-primary)">LK</span>
            </span>
          </Link>

          <nav className="flex items-center gap-1 sm:gap-2" aria-label="Main navigation">
            {[
              { href: "#how-it-works", label: "How it works", cls: "hidden md:inline-flex" },
              { href: "#plans", label: "Plans", cls: "hidden sm:inline-flex" },
              { href: WEB_CLIENT_URL, label: "Merchant login", cls: "hidden sm:inline-flex" },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`${item.cls} min-h-11 items-center rounded-lg px-3 text-sm font-medium text-(--text-secondary) transition hover:bg-(--bg-accent-soft) hover:text-(--brand-link)`}
              >
                {item.label}
              </a>
            ))}
            <Link to="/apply" className={`${primaryBtn} ml-1 min-h-11 px-4 text-sm sm:px-5`}>
              Apply now
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </nav>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className="relative isolate" aria-labelledby="hero-title">
          <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
            <div className="bg-grid absolute inset-0" />
            <div className="absolute left-1/2 -top-64 h-128 w-208 -translate-x-1/2 rounded-full bg-[#DBEAFE]/60 blur-3xl" />
          </div>

          <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 pb-20 pt-14 sm:px-6 sm:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:pb-28 lg:pt-24">
            <div className="animate-float-in text-center lg:text-left">
              <span className="inline-flex items-center gap-2 rounded-full border border-(--info-border) bg-(--info-bg) px-3 py-1.5 text-xs font-semibold text-(--info-text)">
                <span className="h-1.5 w-1.5 rounded-full bg-(--brand-primary)" aria-hidden="true" />
                Built for Sri Lankan bank transfers
              </span>
              <h1
                id="hero-title"
                className="mt-6 text-[2.6rem] font-bold leading-[1.05] tracking-tighter text-(--text-primary) sm:text-5xl lg:text-[3.6rem]"
              >
                Get paid with
                <span className="block bg-linear-to-r from-(--brand-primary) to-[#3B82F6] bg-clip-text text-transparent">
                  total confidence.
                </span>
              </h1>
              <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-(--text-secondary) sm:text-lg sm:leading-8 lg:mx-0">
                Create a payment link, let customers upload their bank slip, and review every payment
                in one calm, clear place.
              </p>

              <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row lg:justify-start">
                <Link to="/apply" className={`${primaryBtn} min-h-12 w-full px-6 text-sm sm:w-auto`}>
                  Get started
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a href={WEB_CLIENT_URL} className={`${secondaryBtn} min-h-12 w-full px-6 text-sm sm:w-auto`}>
                  Merchant login
                  <ArrowUpRight className="h-4 w-4 text-(--text-muted)" aria-hidden="true" />
                </a>
              </div>

              <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13px] font-medium text-(--text-secondary) lg:justify-start">
                {["No buyer account needed", "Works on any phone", "15-minute stock hold"].map((t) => (
                  <li key={t} className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-(--success-text)" aria-hidden="true" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <div className="animate-float-in-delay pb-6">
              <CheckoutPreview />
            </div>
          </div>
        </section>

        {/* HIGHLIGHTS */}
        <section className="border-y border-(--border-subtle) bg-white" aria-label="Platform highlights">
          <div className="mx-auto grid max-w-6xl gap-5 px-4 py-6 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
            {HIGHLIGHTS.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-(--border-cool) bg-(--bg-accent-soft) text-(--brand-primary)">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[13px] font-semibold text-(--text-primary)">{title}</p>
                  <p className="mt-0.5 text-xs text-(--text-muted)">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how-it-works" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6 lg:py-28">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-(--brand-primary)">
              A simpler payment flow
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.035em] text-(--text-primary) sm:text-4xl">
              From payment link to a more confident order.
            </h2>
            <p className="mt-4 text-base leading-7 text-(--text-secondary)">
              Keep the buyer experience straightforward while giving your team useful information to
              verify each bank transfer.
            </p>
          </div>

          <div className="relative mt-14 grid gap-5 md:grid-cols-3">
            <div
              className="pointer-events-none absolute left-[16%] right-[16%] top-[3.1rem] hidden h-px bg-linear-to-r from-transparent via-[#BFDBFE] to-transparent md:block"
              aria-hidden="true"
            />
            {WORKFLOW.map((step) => {
              const Icon = step.icon;
              return (
                <article
                  key={step.number}
                  className="group shadow-card relative rounded-2xl border border-(--border-subtle) bg-white p-6 transition duration-200 hover:-translate-y-1 hover:border-[#BFDBFE] hover:shadow-lift sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-(--brand-primary) text-white shadow-[0_6px_14px_rgba(37,99,235,0.28)]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-sm font-semibold text-[#93A4B8]">{step.number}</span>
                  </div>
                  <h3 className="mt-6 text-lg font-semibold tracking-[-0.01em] text-(--text-primary)">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-6 text-(--text-secondary) md:min-h-30">
                    {step.description}
                  </p>
                  <div className="mt-5 flex items-center gap-2 border-t border-(--border-subtle) pt-4 text-xs font-semibold text-(--brand-link)">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    {step.detail}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* PLANS */}
        <section id="plans" className="scroll-mt-20 border-y border-(--border-subtle) bg-white py-20 lg:py-28">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-(--brand-primary)">
                Straightforward pricing
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-[-0.035em] text-(--text-primary) sm:text-4xl">
                Choose the plan for your store.
              </h2>
              <p className="mt-4 text-base leading-7 text-(--text-secondary)">
                Start with the essentials and move up as your payment volume and team grow. Merchant
                accounts are vetted and provisioned by our team.
              </p>
            </div>

            <div className="mt-14 grid items-stretch gap-5 lg:grid-cols-3 lg:gap-6">
              {PLANS.map((plan) => (
                <article
                  key={plan.id}
                  className={`relative flex flex-col rounded-2xl border p-6 sm:p-7 ${
                    plan.highlighted
                      ? "shadow-lift border-[#93C5FD] bg-linear-to-b from-[#F5F9FF] to-white ring-1 ring-[#DBEAFE] lg:-translate-y-2"
                      : "shadow-card border-(--border-subtle) bg-(--bg-surface-subtle)"
                  }`}
                >
                  {plan.highlighted && (
                    <span className="absolute -top-3 left-6 rounded-full bg-(--brand-primary) px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white shadow-sm">
                      Most popular
                    </span>
                  )}
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-lg font-semibold tracking-[-0.01em] text-(--text-primary)">{plan.name}</h3>
                    <span className="rounded-full border border-(--border-subtle) bg-white px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wide text-(--text-muted)">
                      {plan.id}
                    </span>
                  </div>
                  <div className="mt-5 flex min-h-12 items-baseline gap-1.5">
                    <span className="text-[2rem] font-bold tracking-[-0.03em] text-(--text-primary) tabular-nums">
                      {plan.price}
                    </span>
                    {plan.period && <span className="text-sm text-(--text-muted)">{plan.period}</span>}
                  </div>
                  <p className="mt-2 min-h-12 text-sm leading-6 text-(--text-secondary)">{plan.description}</p>

                  <div className="my-6 border-t border-(--border-subtle)" />
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-(--text-muted)">
                    What&apos;s included
                  </p>
                  <ul className="mt-4 flex-1 space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-sm leading-5 text-(--text-secondary)">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-(--brand-primary)" aria-hidden="true" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    to={`/apply?plan=${plan.id}`}
                    className={`${plan.highlighted ? primaryBtn : secondaryBtn} mt-8 min-h-12 px-4 text-sm`}
                  >
                    Apply for {plan.name}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="px-4 py-16 sm:px-6 lg:py-20">
          <div className="relative mx-auto flex max-w-6xl flex-col items-start justify-between gap-7 overflow-hidden rounded-2xl bg-[#0A2540] px-6 py-10 text-white shadow-[0_20px_50px_rgba(10,37,64,0.2)] sm:px-10 sm:py-12 md:flex-row md:items-center">
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#2563EB]/35 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative max-w-xl">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#93C5FD]">
                Ready to streamline your orders?
              </span>
              <h2 className="mt-3 text-2xl font-bold tracking-[-0.03em] sm:text-3xl">
                Bring more clarity to every bank transfer.
              </h2>
              <p className="mt-3 text-sm leading-6 text-[#CBD5E1] sm:text-base">
                Apply for a merchant account and get your payment workflow set up with eMerchantLK.
              </p>
            </div>
            <Link
              to="/apply"
              className="relative inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-6 text-sm font-semibold text-[#0A2540] transition hover:bg-(--bg-accent-soft) md:w-auto"
            >
              Get started
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-(--border-subtle) bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-7 text-xs text-(--text-muted) sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <Link to="/" className="flex items-center gap-2 font-semibold text-(--text-primary)">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-(--brand-primary) text-[10px] font-bold text-white">
              eM
            </span>
            eMerchantLK
          </Link>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a href={WEB_CLIENT_URL} className="inline-flex min-h-11 items-center transition hover:text-(--brand-link)">
              Merchant portal
            </a>
            <Link to="/admin" className="inline-flex min-h-11 items-center transition hover:text-(--brand-link)">
              Admin
            </Link>
            <Link to="/apply" className="inline-flex min-h-11 items-center transition hover:text-(--brand-link)">
              Apply
            </Link>
          </div>
          <p>Built for Sri Lankan commerce.</p>
        </div>
      </footer>
    </div>
  );
}
