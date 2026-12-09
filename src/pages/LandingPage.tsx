import { ArrowRight, CheckCircle2, FileSearch, Link2, ShieldCheck } from "lucide-react";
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

export function LandingPage() {
  return (
    <div className="min-h-screen bg-[#F4F7FB] text-[#0A2540]">
      <header className="sticky top-0 z-20 border-b border-[#E2E8F0] bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <Link to="/" className="flex items-center gap-2 font-semibold tracking-tight">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2563EB] text-sm font-bold text-white">
              eM
            </span>
            <span className="text-lg">eMerchantLK</span>
          </Link>
          <nav className="flex items-center gap-3 sm:gap-5">
            <a
              href="#plans"
              className="hidden text-sm font-medium text-[#425466] hover:text-[#0A2540] sm:inline"
            >
              Plans
            </a>
            <a
              href={WEB_CLIENT_URL}
              className="text-sm font-medium text-[#425466] hover:text-[#0A2540]"
            >
              Merchant Login
            </a>
            <Link
              to="/admin"
              className="text-sm font-medium text-[#697386] hover:text-[#0A2540]"
            >
              Admin
            </Link>
            <Link
              to="/apply"
              className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#2563EB] px-4 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
            >
              Apply Now
              <ArrowRight className="h-4 w-4" />
            </Link>
          </nav>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pt-20">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#DCE5F2] bg-[#EFF6FF] px-3.5 py-1 text-xs font-semibold text-[#1D4ED8]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Built for Sri Lankan Bank Transfers &amp; LKR Commerce
            </span>
            <h1 className="mt-5 text-3xl font-bold tracking-tight text-[#0A2540] sm:text-5xl">
              Stripe-like payment links with instant bank-slip fraud detection.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#425466] sm:text-lg">
              Send buyers a clean mobile-first payment link. eMerchantLK extracts amounts and
              references, flags edited or reused slips in seconds, and lets your team approve
              orders with confidence.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                to="/apply"
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-6 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1D4ED8] sm:w-auto"
              >
                Apply for a Merchant Account
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={WEB_CLIENT_URL}
                className="inline-flex h-12 w-full items-center justify-center rounded-xl border border-[#DCE5F2] bg-white px-6 text-sm font-semibold text-[#0A2540] transition hover:bg-[#F8FAFC] sm:w-auto"
              >
                Sign in to Merchant Portal
              </a>
            </div>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-3">
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                <Link2 className="h-5 w-5" />
              </div>
              <h2 className="mt-4 text-base font-semibold">1. Create a Payment Link</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#425466]">
                Generate an order link with your bank details, LKR total, and a live stock-hold
                timer to share on WhatsApp or Instagram.
              </p>
            </div>
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                <FileSearch className="h-5 w-5" />
              </div>
              <h2 className="mt-4 text-base font-semibold">2. Buyer Uploads Slip</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#425466]">
                No buyer account needed. Customers copy your account number in one tap and upload a
                screenshot or PDF receipt.
              </p>
            </div>
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h2 className="mt-4 text-base font-semibold">3. AI Forensic Triage</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#425466]">
                PaddleOCR, ELA tampering checks, duplicate pHash scanning, and buyer trust scoring
                surface risk before you ship.
              </p>
            </div>
          </div>
        </section>

        <section id="plans" className="border-t border-[#E2E8F0] bg-white py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Service Plans</h2>
              <p className="mt-2 text-sm text-[#425466] sm:text-base">
                Merchant accounts are vetted and provisioned by our team to keep the network trusted.
              </p>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {PLANS.map((plan) => (
                <div
                  key={plan.id}
                  className={`flex flex-col justify-between rounded-2xl border p-6 ${
                    plan.highlighted
                      ? "border-[#2563EB] bg-[#EFF6FF]/40 shadow-sm"
                      : "border-[#E2E8F0] bg-[#F8FAFC]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold">{plan.name}</h3>
                      {plan.highlighted && (
                        <span className="rounded-full bg-[#2563EB] px-2.5 py-0.5 text-xs font-semibold text-white">
                          Popular
                        </span>
                      )}
                    </div>
                    <div className="mt-4 flex items-baseline gap-1">
                      <span className="tabular-nums text-3xl font-bold">{plan.price}</span>
                      {plan.period && <span className="text-sm text-[#697386]">{plan.period}</span>}
                    </div>
                    <p className="mt-2 text-sm text-[#425466]">{plan.description}</p>
                    <ul className="mt-6 space-y-2.5">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2 text-sm text-[#0A2540]">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    to={`/apply?plan=${plan.id}`}
                    className={`mt-8 inline-flex h-11 items-center justify-center rounded-xl text-sm font-semibold transition ${
                      plan.highlighted
                        ? "bg-[#2563EB] text-white hover:bg-[#1D4ED8]"
                        : "border border-[#DCE5F2] bg-white text-[#0A2540] hover:bg-[#EFF6FF]"
                    }`}
                  >
                    Apply for {plan.name}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
