import { useCallback, useEffect, useState, type FormEvent } from "react";
import { Check, Copy, LogOut, Plus, RefreshCw, ShieldAlert, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  approveApplication,
  clearAdminToken,
  createMerchantAccount,
  getAdminMe,
  getAdminOverview,
  getMerchantRiskProfile,
  getAdminToken,
  listApplications,
  listMerchants,
  listRiskReports,
  rejectApplication,
  updateRiskReport,
  updateMerchant,
  type AdminOverviewDTO,
  type MerchantRiskProfileDTO,
  type MerchantApplicationDTO,
  type MerchantDTO,
  type MerchantPlan,
  type RiskReportDTO,
} from "../lib/api";

export function AdminDashboardPage() {
  const navigate = useNavigate();
  const [overview, setOverview] = useState<AdminOverviewDTO | null>(null);
  const [applications, setApplications] = useState<MerchantApplicationDTO[]>([]);
  const [merchants, setMerchants] = useState<MerchantDTO[]>([]);
  const [riskReports, setRiskReports] = useState<RiskReportDTO[]>([]);
  const [riskProfile, setRiskProfile] = useState<MerchantRiskProfileDTO | null>(null);
  const [riskProfileLoadingId, setRiskProfileLoadingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [issuedCreds, setIssuedCreds] = useState<{ email: string; password: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newBusiness, setNewBusiness] = useState("");
  const [newContact, setNewContact] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newPhone, setNewPhone] = useState("");
  const [newBank, setNewBank] = useState("");
  const [newAccount, setNewAccount] = useState("");
  const [newPlan, setNewPlan] = useState<MerchantPlan>("STARTER");

  const loadAll = useCallback(async () => {
    if (!getAdminToken()) {
      navigate("/admin/login", { replace: true });
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const [identity, ov, apps, merch, reports] = await Promise.all([
        getAdminMe(),
        getAdminOverview(),
        listApplications(),
        listMerchants(),
        listRiskReports("OPEN"),
      ]);
      if (identity.user.role !== "ADMIN") {
        clearAdminToken();
        navigate("/admin/login", { replace: true });
        return;
      }
      setOverview(ov.overview);
      setApplications(apps.applications);
      setMerchants(merch.merchants);
      setRiskReports(reports.reports);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to load admin data.";
      if (msg.toLowerCase().includes("token") || msg.toLowerCase().includes("auth")) {
        clearAdminToken();
        navigate("/admin/login", { replace: true });
        return;
      }
      setError(msg);
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  async function handleApprove(app: MerchantApplicationDTO) {
    try {
      const res = await approveApplication(app.id);
      setIssuedCreds({ email: res.merchant.email, password: res.issuedPassword });
      await loadAll();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to approve application.");
    }
  }

  async function handleReject(id: string) {
    try {
      await rejectApplication(id);
      await loadAll();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to reject application.");
    }
  }

  async function handleToggleStatus(m: MerchantDTO) {
    try {
      await updateMerchant(m.id, {
        status: m.status === "ACTIVE" ? "SUSPENDED" : "ACTIVE",
      });
      await loadAll();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update merchant.");
    }
  }

  async function handleRiskReportUpdate(id: string, status: "REVIEWED" | "DISMISSED") {
    try {
      await updateRiskReport(id, status);
      await loadAll();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update the risk report.");
    }
  }

  async function handleViewRiskProfile(merchantId: string) {
    setRiskProfileLoadingId(merchantId);
    setRiskProfile(null);
    try {
      setRiskProfile(await getMerchantRiskProfile(merchantId));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load the merchant risk profile.");
    } finally {
      setRiskProfileLoadingId(null);
    }
  }

  async function handleCreateMerchant(e: FormEvent) {
    e.preventDefault();
    try {
      const res = await createMerchantAccount({
        businessName: newBusiness,
        contactName: newContact,
        email: newEmail,
        phone: newPhone || undefined,
        bankName: newBank,
        accountNumber: newAccount,
        plan: newPlan,
      });
      setIssuedCreds({ email: res.merchant.email, password: res.issuedPassword });
      setShowCreateModal(false);
      setNewBusiness("");
      setNewContact("");
      setNewEmail("");
      setNewPhone("");
      setNewBank("");
      setNewAccount("");
      await loadAll();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create merchant.");
    }
  }

  return (
    <div className="min-h-screen bg-[#F4F7FB] text-[#0A2540]">
      <header className="border-b border-[#E2E8F0] bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <div>
            <h1 className="text-lg font-bold">eMerchantLK Admin Portal</h1>
            <p className="text-xs text-[#697386]">Merchant provisioning &amp; platform overview</p>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => void loadAll()}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-[#DCE5F2] bg-white px-3 text-xs font-semibold text-[#425466] hover:bg-[#F8FAFC]"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </button>
            <button
              onClick={() => setShowCreateModal(true)}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#2563EB] px-3.5 text-xs font-semibold text-white hover:bg-[#1D4ED8]"
            >
              <Plus className="h-4 w-4" />
              Create Merchant
            </button>
            <button
              onClick={() => {
                clearAdminToken();
                navigate("/admin/login", { replace: true });
              }}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-[#E2E8F0] px-3 text-xs font-semibold text-[#425466] hover:bg-[#F8FAFC]"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
        {error && (
          <div className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-sm text-[#DC2626]">
            {error}
          </div>
        )}

        {issuedCreds && (
          <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[#A7F3D0] bg-[#ECFDF5] p-4 sm:flex-row sm:items-center">
            <div className="text-sm text-[#065F46]">
              <p className="font-semibold">Merchant Account Provisioned</p>
              <p className="mt-0.5 font-mono text-xs">
                Email: {issuedCreds.email} | Temp Password: {issuedCreds.password}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  void navigator.clipboard.writeText(
                    `Email: ${issuedCreds.email}\nPassword: ${issuedCreds.password}`
                  );
                  setCopied(true);
                  setTimeout(() => setCopied(false), 2000);
                }}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#059669] px-3 text-xs font-semibold text-white"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? "Copied" : "Copy Credentials"}
              </button>
              <button
                onClick={() => setIssuedCreds(null)}
                className="rounded-lg p-1.5 text-[#065F46] hover:bg-[#D1FAE5]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {overview && (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
            {[
              { label: "Pending Apps", value: overview.pendingApplications },
              { label: "Active Merchants", value: overview.activeMerchants },
              { label: "Total Merchants", value: overview.totalMerchants },
              { label: "Payment Links", value: overview.totalPayments },
              { label: "Receipts Scanned", value: overview.totalReceipts },
            ].map((kpi) => (
              <div
                key={kpi.label}
                className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-xs"
              >
                <p className="text-xs font-medium text-[#697386]">{kpi.label}</p>
                <p className="tabular-nums mt-1 text-2xl font-bold">{kpi.value}</p>
              </div>
            ))}
          </div>
        )}

        {riskProfile && (
          <section className="rounded-2xl border border-[#DCE5F2] bg-white p-5 shadow-xs">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[#697386]">Merchant risk profile</p>
                <h2 className="mt-1 text-base font-semibold">{riskProfile.merchant.businessName}</h2>
              </div>
              <button onClick={() => setRiskProfile(null)} className="rounded-lg border border-[#DCE5F2] px-3 py-1.5 text-xs font-semibold text-[#425466]">Close</button>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { label: "Review level", value: riskProfile.riskProfile.level },
                { label: "Indicator score", value: riskProfile.riskProfile.score ?? "—" },
                { label: "Payments", value: riskProfile.riskProfile.totalPayments },
                { label: "Open reports", value: riskProfile.riskProfile.openReports },
              ].map((item) => (
                <div key={item.label} className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3">
                  <p className="text-xs text-[#697386]">{item.label}</p>
                  <p className="mt-1 text-lg font-bold tabular-nums">{item.value}</p>
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs leading-5 text-[#697386]">{riskProfile.riskProfile.scoreMeaning}</p>
          </section>
        )}

        <section className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between gap-3">
            <h2 className="flex items-center gap-2 text-base font-semibold"><ShieldAlert className="h-4 w-4 text-[#D97706]" /> Buyer Risk Reports</h2>
            <span className="rounded-full bg-[#FFFBEB] px-2.5 py-1 text-xs font-semibold text-[#B45309]">{riskReports.length} open</span>
          </div>
          {riskReports.length === 0 ? (
            <p className="mt-3 text-sm text-[#697386]">No open buyer reports.</p>
          ) : (
            <div className="mt-4 space-y-3">
              {riskReports.map((report) => (
                <div key={report.id} className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold">{report.category.replaceAll("_", " ")}</span>
                        <span className="rounded-full border border-[#E2E8F0] bg-white px-2 py-0.5 text-xs text-[#425466]">{report.payment.status}</span>
                      </div>
                      <p className="mt-1 text-xs text-[#425466]">{report.payment.merchantName} · Order {report.payment.orderId} · {report.payment.currency} {report.payment.amount}</p>
                      {report.details && <p className="mt-2 whitespace-pre-wrap text-sm text-[#425466]">{report.details}</p>}
                      <p className="mt-2 text-[11px] text-[#697386]">Submitted {new Date(report.createdAt).toLocaleString()}</p>
                    </div>
                    <div className="flex shrink-0 gap-2">
                      <button onClick={() => void handleRiskReportUpdate(report.id, "REVIEWED")} className="h-9 rounded-lg bg-[#2563EB] px-3 text-xs font-semibold text-white">Mark reviewed</button>
                      <button onClick={() => void handleRiskReportUpdate(report.id, "DISMISSED")} className="h-9 rounded-lg border border-[#DCE5F2] bg-white px-3 text-xs font-semibold text-[#425466]">Dismiss</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs">
          <h2 className="text-base font-semibold">Merchant Applications</h2>
          {applications.length === 0 ? (
            <p className="mt-3 text-sm text-[#697386]">No merchant applications yet.</p>
          ) : (
            <div className="mt-4 space-y-3">
              {applications.map((app) => (
                <div
                  key={app.id}
                  className="flex flex-col justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">{app.businessName}</span>
                      <span className="rounded-full bg-[#EFF6FF] px-2 py-0.5 text-xs font-semibold text-[#1D4ED8]">
                        {app.plan}
                      </span>
                      <span className="rounded-full border border-[#E2E8F0] bg-white px-2 py-0.5 text-xs font-medium text-[#425466]">
                        {app.status}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#425466]">
                      {app.contactName} • {app.email} • {app.phone}
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-[#697386]">
                      {app.bankName} — {app.accountNumber}
                    </p>
                  </div>
                  {app.status === "PENDING" && (
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => void handleApprove(app)}
                        className="h-10 rounded-xl bg-[#2563EB] px-4 text-xs font-semibold text-white hover:bg-[#1D4ED8]"
                      >
                        Approve &amp; Create
                      </button>
                      <button
                        onClick={() => void handleReject(app.id)}
                        className="h-10 rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-4 text-xs font-semibold text-[#DC2626]"
                      >
                        Reject
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs">
          <h2 className="text-base font-semibold">Provisioned Merchants</h2>
          {merchants.length === 0 ? (
            <p className="mt-3 text-sm text-[#697386]">No merchants provisioned yet.</p>
          ) : (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[#E2E8F0] text-xs text-[#697386]">
                  <tr>
                    <th className="py-2 pr-4">Business</th>
                    <th className="py-2 pr-4">Plan</th>
                    <th className="py-2 pr-4">Bank</th>
                    <th className="py-2 pr-4">Links / Items</th>
                    <th className="py-2 pr-4">Status</th>
                    <th className="py-2 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {merchants.map((m) => (
                    <tr key={m.id}>
                      <td className="py-3 pr-4">
                        <p className="font-semibold">{m.businessName}</p>
                        <p className="text-xs text-[#697386]">{m.email}</p>
                      </td>
                      <td className="py-3 pr-4 text-xs font-semibold text-[#1D4ED8]">{m.plan}</td>
                      <td className="py-3 pr-4 font-mono text-xs text-[#425466]">
                        {m.bankName} ({m.accountNumber})
                      </td>
                      <td className="tabular-nums py-3 pr-4 text-xs text-[#425466]">
                        {m._count?.payments ?? 0} / {m._count?.inventoryItems ?? 0}
                      </td>
                      <td className="py-3 pr-4">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            m.status === "ACTIVE"
                              ? "bg-[#ECFDF5] text-[#059669]"
                              : "bg-[#FEF2F2] text-[#DC2626]"
                          }`}
                        >
                          {m.status}
                        </span>
                      </td>
                      <td className="py-3 text-right">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => void handleViewRiskProfile(m.id)}
                            disabled={riskProfileLoadingId === m.id}
                            className="h-9 rounded-lg border border-[#DCE5F2] px-3 text-xs font-semibold text-[#425466] hover:bg-[#F8FAFC] disabled:opacity-60"
                          >
                            {riskProfileLoadingId === m.id ? "Loading..." : "View risk"}
                          </button>
                          <button
                            onClick={() => void handleToggleStatus(m)}
                            className="h-9 rounded-lg border border-[#DCE5F2] px-3 text-xs font-semibold text-[#425466] hover:bg-[#F8FAFC]"
                          >
                            {m.status === "ACTIVE" ? "Suspend" : "Activate"}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>

      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A2540]/40 p-4">
          <div className="w-full max-w-md rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold">Create Merchant Account</h2>
              <button onClick={() => setShowCreateModal(false)} className="p-1 text-[#697386]">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleCreateMerchant} className="mt-4 space-y-3">
              <input
                required
                placeholder="Business Name"
                value={newBusiness}
                onChange={(e) => setNewBusiness(e.target.value)}
                className="h-11 w-full rounded-xl border border-[#DCE5F2] bg-[#F8FAFC] px-3 text-base"
              />
              <input
                required
                placeholder="Contact Name"
                value={newContact}
                onChange={(e) => setNewContact(e.target.value)}
                className="h-11 w-full rounded-xl border border-[#DCE5F2] bg-[#F8FAFC] px-3 text-base"
              />
              <input
                type="email"
                required
                placeholder="Login Email"
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                className="h-11 w-full rounded-xl border border-[#DCE5F2] bg-[#F8FAFC] px-3 text-base"
              />
              <input
                placeholder="Phone"
                value={newPhone}
                onChange={(e) => setNewPhone(e.target.value)}
                className="h-11 w-full rounded-xl border border-[#DCE5F2] bg-[#F8FAFC] px-3 text-base"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  required
                  placeholder="Bank Name"
                  value={newBank}
                  onChange={(e) => setNewBank(e.target.value)}
                  className="h-11 w-full rounded-xl border border-[#DCE5F2] bg-[#F8FAFC] px-3 text-base"
                />
                <input
                  required
                  placeholder="Account Number"
                  value={newAccount}
                  onChange={(e) => setNewAccount(e.target.value)}
                  className="h-11 w-full rounded-xl border border-[#DCE5F2] bg-[#F8FAFC] px-3 font-mono text-base"
                />
              </div>
              <select
                value={newPlan}
                onChange={(e) => setNewPlan(e.target.value as MerchantPlan)}
                className="h-11 w-full rounded-xl border border-[#DCE5F2] bg-[#F8FAFC] px-3 text-base"
              >
                <option value="STARTER">Starter</option>
                <option value="GROWTH">Growth</option>
                <option value="ENTERPRISE">Enterprise</option>
              </select>
              <button
                type="submit"
                className="h-12 w-full rounded-xl bg-[#2563EB] text-sm font-semibold text-white hover:bg-[#1D4ED8]"
              >
                Create Account &amp; Generate Password
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
