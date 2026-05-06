"use client";
import { useState } from "react";
import Link from "next/link";
import { Building2, Mail, Phone, Eye, EyeOff, Chrome, ArrowRight } from "lucide-react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (!form.email || !form.password) { toast.error("Please fill in all fields"); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    toast.success("Welcome back!");
    router.push("/dashboard");
  }

  return (
    <div className="min-h-screen bg-navy-950 flex items-center justify-center p-4">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-gold-400/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-400 to-gold-500 flex items-center justify-center shadow-lg">
              <Building2 className="w-6 h-6 text-navy-900" strokeWidth={2.5} />
            </div>
            <div className="text-left">
              <div className="text-white font-inter font-bold text-xl leading-tight">ProTech</div>
              <div className="text-gold-400 text-xs font-semibold tracking-widest">REALTY</div>
            </div>
          </Link>
          <h1 className="text-white font-inter font-bold text-3xl mt-6 mb-2">Welcome back</h1>
          <p className="text-slate-400">Sign in to your ProTech Realty account</p>
        </div>

        <div className="glass rounded-2xl p-8">
          {/* Google OAuth */}
          <button className="w-full flex items-center justify-center gap-3 glass rounded-xl py-3 text-white font-medium hover:bg-white/5 transition-all mb-6 border border-white/10">
            <Chrome className="w-5 h-5" />
            Continue with Google
          </button>

          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-white/10" />
            <span className="text-slate-500 text-xs">or sign in with email</span>
            <div className="flex-1 h-px bg-white/10" />
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2 block">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  id="login-email"
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  className="input-field pl-11"
                />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Password</label>
                <Link href="#" className="text-gold-400 text-xs hover:text-gold-300 transition-colors">Forgot password?</Link>
              </div>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPw ? "text" : "password"}
                  placeholder="Your password"
                  value={form.password}
                  onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                  className="input-field pr-12"
                />
                <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300">
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <button id="login-submit" type="submit" disabled={loading} className="btn-primary w-full justify-center py-3">
              {loading ? "Signing in…" : "Sign In"}
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-slate-400 text-sm">
              Don't have an account?{" "}
              <Link href="/register" className="text-gold-400 font-semibold hover:text-gold-300 transition-colors">
                Create one free
              </Link>
            </p>
          </div>
        </div>

        {/* Phone OTP option */}
        <div className="mt-4 glass rounded-xl p-4 flex items-center gap-3">
          <Phone className="w-5 h-5 text-gold-400 flex-shrink-0" />
          <div className="flex-1">
            <p className="text-white text-sm font-medium">Prefer phone OTP?</p>
            <p className="text-slate-400 text-xs">Sign in with your Ghana mobile number</p>
          </div>
          <button className="text-gold-400 text-sm font-semibold hover:text-gold-300 transition-colors flex items-center gap-1">
            Use <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
