"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Logo } from "@/components/ui/Logo";
import { Icon } from "@/components/ui/Icon";
import { apiSend } from "@/lib/admin-client";

function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await apiSend("/api/auth/login", "POST", { email, password });
      const from = params.get("from") || "/admin";
      router.replace(from);
      router.refresh();
    } catch (err) {
      setError((err as Error).message);
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-5">
      <div className="w-full max-w-[400px]">
        <div className="mb-8 flex flex-col items-center gap-4 text-center">
          <Logo />
          <div>
            <h1 className="font-display text-2xl font-semibold text-paper">
              Admin sign in
            </h1>
            <p className="mt-1 text-[14px] text-muted">
              Manage PlayGrid blogs and the live desk.
            </p>
          </div>
        </div>

        <form onSubmit={submit} className="glass rounded-[22px] p-6">
          <label className="block">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              Email
            </span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="username"
              required
              className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-[15px] text-paper placeholder:text-muted/60 focus:border-accent focus:outline-none"
              placeholder="admin@playgrid.gg"
            />
          </label>

          <label className="mt-4 block">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              Password
            </span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
              className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-[15px] text-paper placeholder:text-muted/60 focus:border-accent focus:outline-none"
              placeholder="••••••••"
            />
          </label>

          {error && (
            <p className="mt-4 rounded-lg border border-[#FF3B3B]/30 bg-[#FF3B3B]/10 px-3 py-2 text-[13px] text-[#ff9c9c]">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-paper py-3 text-[15px] font-medium text-ink transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {loading ? "Signing in…" : "Sign in"}
            {!loading && <Icon name="ArrowRight" size={16} weight="bold" />}
          </button>
        </form>

        <p className="mt-6 text-center font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
          PlayGrid Control
        </p>
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}
