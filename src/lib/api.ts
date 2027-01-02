const VITE_ENV = import.meta.env ?? {};
const API_BASE_URL = (
  VITE_ENV.VITE_API_BASE_URL ||
  (VITE_ENV.PROD ? "https://api.emerchantlk.app" : "http://localhost:8787")
).replace(/\/+$/, "");

export const WEB_CLIENT_URL = (
  VITE_ENV.VITE_WEB_CLIENT_URL ||
  (VITE_ENV.PROD ? "https://portal.emerchantlk.app" : "http://localhost:5174")
).replace(/\/+$/, "");

const TOKEN_KEY = "emerchant_admin_token";

export function getAdminToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setAdminToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearAdminToken(): void {
  localStorage.removeItem(TOKEN_KEY);
}

export type MerchantPlan = "STARTER" | "GROWTH" | "ENTERPRISE";
export type ApplicationStatus = "PENDING" | "APPROVED" | "REJECTED";
export type AccountStatus = "ACTIVE" | "SUSPENDED";

export interface MerchantApplicationDTO {
  id: string;
  businessName: string;
  contactName: string;
  email: string;
  phone: string;
  bankName: string;
  accountNumber: string;
  accountHolder: string | null;
  plan: MerchantPlan;
  notes: string | null;
  status: ApplicationStatus;
  reviewedAt: string | null;
  reviewedBy: string | null;
  createdAt: string;
}

export interface MerchantDTO {
  id: string;
  businessName: string;
  contactName: string;
  email: string;
  phone: string | null;
  bankName: string;
  accountNumber: string;
  accountHolder: string | null;
  plan: MerchantPlan;
  status: AccountStatus;
  createdAt: string;
  _count?: {
    payments: number;
    inventoryItems: number;
  };
}

export interface AdminOverviewDTO {
  totalMerchants: number;
  activeMerchants: number;
  pendingApplications: number;
  totalPayments: number;
  totalReceipts: number;
}

export type RiskReportStatus = "OPEN" | "REVIEWED" | "DISMISSED";

export interface RiskReportDTO {
  id: string;
  paymentId: string;
  category: string;
  details: string | null;
  status: RiskReportStatus;
  createdAt: string;
  payment: {
    id: string;
    orderId: string;
    merchantName: string;
    merchantId: string | null;
    amount: string;
    currency: string;
    status: string;
    createdAt: string;
  };
}

export type RiskReportReviewDTO = Pick<
  RiskReportDTO,
  "id" | "paymentId" | "category" | "details" | "status" | "createdAt"
>;

export interface MerchantRiskProfileDTO {
  merchant: { id: string; businessName: string; status: AccountStatus; createdAt: string };
  riskProfile: {
    score: number | null;
    level: string;
    totalPayments: number;
    verifiedPayments: number;
    rejectedPayments: number;
    openReports: number;
    totalReports: number;
    rejectionPenalty: number;
    reportPenalty: number;
    scoreMeaning: string;
  };
}

async function apiFetch<T>(path: string, init: RequestInit = {}, auth = false): Promise<T> {
  const headers = new Headers(init.headers);
  if (!headers.has("Content-Type") && init.body) {
    headers.set("Content-Type", "application/json");
  }
  if (auth) {
    const token = getAdminToken();
    if (token) headers.set("Authorization", `Bearer ${token}`);
  }
  const res = await fetch(`${API_BASE_URL}${path}`, { ...init, headers });
  const data = (await res.json().catch(() => ({}))) as T & { error?: string };
  if (!res.ok) {
    throw new Error(data.error || `Request failed (HTTP ${res.status})`);
  }
  return data;
}

export async function submitApplication(payload: {
  businessName: string;
  contactName: string;
  email: string;
  phone: string;
  bankName: string;
  accountNumber: string;
  accountHolder?: string;
  plan: MerchantPlan;
  notes?: string;
}): Promise<{ application: MerchantApplicationDTO }> {
  return apiFetch("/api/public/applications", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function adminLogin(email: string, password: string) {
  const res = await apiFetch<{
    token: string;
    user: { id: string; email: string; role: string };
  }>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
  if (res.user.role !== "ADMIN") {
    throw new Error("Admin access required.");
  }
  setAdminToken(res.token);
  return res;
}

export async function getAdminMe() {
  return apiFetch<{
    user: { id: string; email: string; role: string; merchantId: string | null };
  }>("/api/auth/me", {}, true);
}

export async function getAdminOverview() {
  return apiFetch<{ overview: AdminOverviewDTO }>("/api/admin/overview", {}, true);
}

export async function listApplications(status?: ApplicationStatus) {
  const q = status ? `?status=${status}` : "";
  return apiFetch<{ applications: MerchantApplicationDTO[] }>(`/api/admin/applications${q}`, {}, true);
}

export async function approveApplication(id: string, password?: string) {
  return apiFetch<{
    merchant: MerchantDTO;
    issuedPassword: string;
    application: MerchantApplicationDTO;
  }>(
    `/api/admin/applications/${encodeURIComponent(id)}/approve`,
    {
      method: "POST",
      body: JSON.stringify(password ? { password } : {}),
    },
    true
  );
}

export async function rejectApplication(id: string) {
  return apiFetch<{ application: MerchantApplicationDTO }>(
    `/api/admin/applications/${encodeURIComponent(id)}/reject`,
    { method: "POST" },
    true
  );
}

export async function listMerchants() {
  return apiFetch<{ merchants: MerchantDTO[] }>("/api/admin/merchants", {}, true);
}

export async function createMerchantAccount(payload: {
  businessName: string;
  contactName: string;
  email: string;
  phone?: string;
  bankName: string;
  accountNumber: string;
  accountHolder?: string;
  plan: MerchantPlan;
  password?: string;
}) {
  return apiFetch<{ merchant: MerchantDTO; issuedPassword: string }>(
    "/api/admin/merchants",
    { method: "POST", body: JSON.stringify(payload) },
    true
  );
}

export async function listRiskReports(status: RiskReportStatus = "OPEN") {
  return apiFetch<{ reports: RiskReportDTO[] }>(
    `/api/admin/risk-reports?status=${encodeURIComponent(status)}`,
    {},
    true
  );
}

export async function updateRiskReport(id: string, status: Exclude<RiskReportStatus, "OPEN">) {
  return apiFetch<{ report: RiskReportReviewDTO }>(
    `/api/admin/risk-reports/${encodeURIComponent(id)}`,
    { method: "PATCH", body: JSON.stringify({ status }) },
    true
  );
}

export async function getMerchantRiskProfile(id: string) {
  return apiFetch<MerchantRiskProfileDTO>(
    `/api/admin/merchants/${encodeURIComponent(id)}/risk-profile`,
    {},
    true
  );
}

export async function updateMerchant(
  id: string,
  payload: { status?: AccountStatus; plan?: MerchantPlan }
) {
  return apiFetch<{ merchant: MerchantDTO }>(
    `/api/admin/merchants/${encodeURIComponent(id)}`,
    { method: "PATCH", body: JSON.stringify(payload) },
    true
  );
}
