import { useState, type FormEvent } from "react";
import { Shield } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { adminLogin } from "../lib/api";

export function AdminLoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await adminLogin(email, password);
      navigate("/admin", { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F4F7FB] px-4 text-[#0A2540]">
      <div className="w-full max-w-md rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs sm:p-8">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
            <Shield className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold">eMerchantLK Admin</h1>
            <p className="text-xs text-[#697386]">Internal platform management</p>
          </div>
        </div>

        {error && (
          <div className="mt-4 rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-sm text-[#DC2626]">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#425466]">Admin Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 h-11 w-full rounded-xl border border-[#DCE5F2] bg-[#F8FAFC] px-3 text-base"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#425466]">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1.5 h-11 w-full rounded-xl border border-[#DCE5F2] bg-[#F8FAFC] px-3 text-base"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="h-12 w-full rounded-xl bg-[#2563EB] text-sm font-semibold text-white transition hover:bg-[#1D4ED8] disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Sign in to Admin Portal"}
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link to="/" className="text-xs font-medium text-[#697386] hover:text-[#0A2540]">
            Return to public homepage
          </Link>
        </div>
      </div>
    </div>
  );
}
