"use client";
import { useState } from "react";
import Link from "next/link";
import { Building2, Mail, Phone, Eye, EyeOff, Chrome, ArrowRight, Check, User, Home, Key, Briefcase } from "lucide-react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

type Role = "buyer" | "renter" | "landlord" | "agent";

const ROLES: { id: Role; label: string; desc: string; icon: React.ElementType }[] = [
  { id: "buyer", label: "Buyer", desc: "Looking to purchase property", icon: Key },
  { id: "renter", label: "Renter", desc: "Looking to rent a home", icon: Home },
  { id: "landlord", label: "Landlord", desc: "I own properties to list", icon: Building2 },
  { id: "agent", label: "Agent", desc: "Licensed real estate agent", icon: Briefcase },
];

export default function RegisterPage() {
  const router = useRouter();
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState<Role>("buyer");
  const [form, setForm] = useState({ fullName: "", email: "", phone: "", password: "" });

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    if (!form.fullName || !form.email || !form.password) { toast.error("Please fill in all required fields"); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    toast.success("Account created! Welcome to ProTech Realty 🎉");
    router.push("/dashboard");
  }

  return (
    <div className="min-h-screen bg-navy-950 flex items-center justify-center p-4 py-10">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 -right-32 w-96 h-96 bg-gold-400/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -left-32 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-400 to-gold-500 flex items-center justify-center">
              <Building2 className="w-6 h-6 text-navy-900" strokeWidth={2.5} />
            </div>
            <div className="text-left">
              <div className="text-white font-inter font-bold text-xl leading-tight">ProTech</div>
              <div className="text-gold-400 text-xs font-semibold tracking-widest">REALTY</div>
            </div>
          </Link>
          <h1 className="text-white font-inter font-bold text-3xl mt-6 mb-2">Create your account</h1>
          <p className="text-slate-400">Join 8,200+ Ghanaians on ProTech Realty</p>
        </div>

        <div className="glass rounded-2xl p-8">
          {/* Google */}
          <button className="w-full flex items-center justify-center gap-3 glass rounded-xl py-3 text-white font-medium hover:bg-white/5 transition-all mb-6 border border-white/10">
            <Chrome className="w-5 h-5" /> Continue with Google
          </button>

          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-white/10" />
            <span className="text-slate-500 text-xs">or create with email</span>
            <div className="flex-1 h-px bg-white/10" />
          </div>

          {/* Role selector */}
          <div className="mb-5">
            <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-3 block">I am a…</label>
            <div className="grid grid-cols-2 gap-2">
              {ROLES.map(({ id, label, desc, icon: Icon }) => (
                <button key={id} type="button" onClick={() => setRole(id)} className={cn(
                  "p-3 rounded-xl text-left transition-all border",
                  role === id ? "border-gold-400/60 bg-gold-400/10" : "border-white/10 hover:border-white/20"
                )}>
                  <div className="flex items-center gap-2 mb-1">
                    <Icon className={cn("w-4 h-4", role === id ? "text-gold-400" : "text-slate-400")} />
                    <span className={cn("text-sm font-semibold", role === id ? "text-gold-400" : "text-white")}>{label}</span>
                    {role === id && <Check className="w-3.5 h-3.5 text-gold-400 ml-auto" />}
                  </div>
                  <p className="text-slate-500 text-xs">{desc}</p>
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2 block">Full Name *</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input id="reg-name" type="text" placeholder="Your full name" value={form.fullName} onChange={e => setForm(f => ({ ...f, fullName: e.target.value }))} className="input-field pl-11" />
              </div>
            </div>
            <div>
              <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2 block">Email Address *</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input id="reg-email" type="email" placeholder="you@example.com" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} className="input-field pl-11" />
              </div>
            </div>
            <div>
              <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2 block">Phone (optional)</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 text-sm">🇬🇭 +233</span>
                <input id="reg-phone" type="tel" placeholder="244 000 000" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} className="input-field pl-20" />
              </div>
            </div>
            <div>
              <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2 block">Password *</label>
              <div className="relative">
                <input id="reg-password" type={showPw ? "text" : "password"} placeholder="At least 8 characters" value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} className="input-field pr-12" />
                <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300">
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <p className="text-slate-500 text-xs">By creating an account, you agree to our <Link href="#" className="text-gold-400 hover:underline">Terms</Link> and <Link href="#" className="text-gold-400 hover:underline">Privacy Policy</Link>.</p>
            <button id="register-submit" type="submit" disabled={loading} className="btn-primary w-full justify-center py-3">
              {loading ? "Creating account…" : "Create Account"}
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <p className="text-slate-400 text-sm text-center mt-5">
            Already have an account?{" "}
            <Link href="/login" className="text-gold-400 font-semibold hover:text-gold-300 transition-colors">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
