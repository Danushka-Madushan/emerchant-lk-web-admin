import { useState, type FormEvent } from "react";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { submitApplication, type MerchantPlan } from "../lib/api";

export function ApplyPage() {
  const [searchParams] = useSearchParams();
  const initialPlan = (searchParams.get("plan")?.toUpperCase() ?? "STARTER") as MerchantPlan;
  const validPlan: MerchantPlan =
    initialPlan === "GROWTH" || initialPlan === "ENTERPRISE" ? initialPlan : "STARTER";

  const [businessName, setBusinessName] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [bankName, setBankName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [accountHolder, setAccountHolder] = useState("");
  const [plan, setPlan] = useState<MerchantPlan>(validPlan);
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await submitApplication({
        businessName,
        contactName,
        email,
        phone,
        bankName,
        accountNumber,
        accountHolder: accountHolder || undefined,
        plan,
        notes: notes || undefined,
      });
      setSubmittedId(res.application.id);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to submit application.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#F4F7FB] px-4 py-10 text-[#0A2540]">
      <div className="mx-auto max-w-xl">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#425466] hover:text-[#0A2540]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to eMerchantLK
        </Link>

        <div className="mt-6 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs sm:p-8">
          {submittedId ? (
            <div className="py-6 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#ECFDF5] text-[#059669]">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h1 className="mt-4 text-xl font-bold">Application Received</h1>
              <p className="mt-2 text-sm text-[#425466]">
                Thank you for applying to eMerchantLK. An administrator will review your business
                details and issue your merchant login credentials.
              </p>
              <p className="mt-4 inline-block rounded-lg border border-[#DCE5F2] bg-[#EFF6FF] px-3 py-1.5 font-mono text-xs text-[#1D4ED8]">
                Reference: {submittedId}
              </p>
              <div className="mt-6">
                <Link
                  to="/"
                  className="inline-flex h-11 items-center justify-center rounded-xl bg-[#2563EB] px-5 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
                >
                  Return Home
                </Link>
              </div>
            </div>
          ) : (
            <>
              <h1 className="text-2xl font-bold tracking-tight">Apply for a Merchant Account</h1>
              <p className="mt-1.5 text-sm text-[#425466]">
                Direct registration is disabled. Submit your store details below and our admin team
                will provision your account.
              </p>

              {error && (
                <div className="mt-4 rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-sm text-[#DC2626]">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-[#425466]">
                      Business / Store Name *
                    </label>
                    <input
                      required
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="Lanka Living"
                      className="mt-1.5 h-11 w-full rounded-xl border border-[#DCE5F2] bg-[#F8FAFC] px-3 text-base"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#425466]">
                      Contact Person *
                    </label>
                    <input
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Kasun Perera"
                      className="mt-1.5 h-11 w-full rounded-xl border border-[#DCE5F2] bg-[#F8FAFC] px-3 text-base"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-[#425466]">
                      Business Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="merchant@store.lk"
                      className="mt-1.5 h-11 w-full rounded-xl border border-[#DCE5F2] bg-[#F8FAFC] px-3 text-base"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#425466]">
                      Phone / WhatsApp *
                    </label>
                    <input
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+94 77 123 4567"
                      className="mt-1.5 h-11 w-full rounded-xl border border-[#DCE5F2] bg-[#F8FAFC] px-3 text-base"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-[#425466]">Bank Name *</label>
                    <input
                      required
                      value={bankName}
                      onChange={(e) => setBankName(e.target.value)}
                      placeholder="Commercial Bank"
                      className="mt-1.5 h-11 w-full rounded-xl border border-[#DCE5F2] bg-[#F8FAFC] px-3 text-base"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#425466]">
                      Account Number *
                    </label>
                    <input
                      required
                      value={accountNumber}
                      onChange={(e) => setAccountNumber(e.target.value)}
                      placeholder="8001234567"
                      className="mt-1.5 h-11 w-full rounded-xl border border-[#DCE5F2] bg-[#F8FAFC] px-3 font-mono text-base"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-[#425466]">
                      Account Holder Name
                    </label>
                    <input
                      value={accountHolder}
                      onChange={(e) => setAccountHolder(e.target.value)}
                      placeholder="Lanka Living Pvt Ltd"
                      className="mt-1.5 h-11 w-full rounded-xl border border-[#DCE5F2] bg-[#F8FAFC] px-3 text-base"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#425466]">Plan</label>
                    <select
                      value={plan}
                      onChange={(e) => setPlan(e.target.value as MerchantPlan)}
                      className="mt-1.5 h-11 w-full rounded-xl border border-[#DCE5F2] bg-[#F8FAFC] px-3 text-base"
                    >
                      <option value="STARTER">Starter (LKR 0/mo)</option>
                      <option value="GROWTH">Growth (LKR 4,500/mo)</option>
                      <option value="ENTERPRISE">Enterprise (Custom)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#425466]">
                    Store URL / Monthly Volume Notes
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Instagram / website link and estimated monthly bank transfers..."
                    className="mt-1.5 w-full rounded-xl border border-[#DCE5F2] bg-[#F8FAFC] p-3 text-base"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="h-12 w-full rounded-xl bg-[#2563EB] text-sm font-semibold text-white transition hover:bg-[#1D4ED8] disabled:opacity-60"
                >
                  {submitting ? "Submitting Application..." : "Submit Merchant Application"}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
