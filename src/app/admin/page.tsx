"use client";
import { useState } from "react";
import { MOCK_PROPERTIES } from "@/lib/mock-data";
import { cn, formatPrice } from "@/lib/utils";
import {
  ShieldCheck, Users, Building2, Receipt, AlertTriangle, Check, X,
  TrendingUp, Eye, Flag, Search, ChevronDown, BarChart3, Activity,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import toast from "react-hot-toast";

type AdminTab = "overview" | "properties" | "users" | "transactions" | "fraud";

const mockUsers = [
  { id: "1", name: "Kwame Asante", email: "kwame@example.com", role: "landlord", status: "active", properties: 3, joined: "2024-01-15" },
  { id: "2", name: "Ama Boateng", email: "ama@example.com", role: "agent", status: "active", properties: 7, joined: "2024-02-01" },
  { id: "3", name: "Kofi Mensah", email: "kofi@example.com", role: "buyer", status: "active", properties: 0, joined: "2024-03-10" },
  { id: "4", name: "Efua Tetteh", email: "efua@example.com", role: "renter", status: "suspended", properties: 0, joined: "2024-04-05" },
];

export default function AdminPage() {
  const [tab, setTab] = useState<AdminTab>("overview");
  const [propertyStatus, setPropertyStatus] = useState<Record<string, string>>({});

  const pendingProps = MOCK_PROPERTIES.filter(p => p.verification_status === "pending" || p.verification_status === "unverified");
  const flaggedProps = MOCK_PROPERTIES.filter(p => (p.fraud_score ?? 0) > 7);

  function verifyProperty(id: string, action: "verify" | "reject") {
    setPropertyStatus(s => ({ ...s, [id]: action }));
    toast.success(action === "verify" ? "Property verified!" : "Property rejected");
  }

  const tabs: { id: AdminTab; label: string; icon: React.ElementType; count?: number }[] = [
    { id: "overview", label: "Overview", icon: BarChart3 },
    { id: "properties", label: "Verify Properties", icon: Building2, count: pendingProps.length },
    { id: "users", label: "Users", icon: Users, count: mockUsers.length },
    { id: "transactions", label: "Transactions", icon: Receipt },
    { id: "fraud", label: "Fraud Flags", icon: AlertTriangle, count: flaggedProps.length },
  ];

  return (
    <div className="min-h-screen bg-navy-950">
      <Navbar />
      <div className="pt-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <ShieldCheck className="w-5 h-5 text-gold-400" />
              <span className="text-gold-400 text-sm font-semibold uppercase tracking-wider">Admin Panel</span>
            </div>
            <h1 className="text-white font-inter font-bold text-3xl">ProTech Realty Admin</h1>
          </div>
          <div className="flex items-center gap-2 glass px-4 py-2 rounded-xl">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-emerald-400 text-sm font-semibold">Live</span>
          </div>
        </div>

        {/* Tab navigation */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-6">
          {tabs.map(({ id, label, icon: Icon, count }) => (
            <button key={id} onClick={() => setTab(id)} className={cn(
              "flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all flex-shrink-0",
              tab === id ? "bg-gold-400/20 text-gold-400 border border-gold-400/30" : "glass text-slate-400 hover:text-white"
            )}>
              <Icon className="w-4 h-4" />
              {label}
              {count !== undefined && (
                <span className={cn("ml-1 px-2 py-0.5 rounded-full text-xs font-bold",
                  tab === id ? "bg-gold-400 text-navy-900" : "bg-white/10 text-slate-300")}>{count}</span>
              )}
            </button>
          ))}
        </div>

        {/* ── Overview ── */}
        {tab === "overview" && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: "Total Properties", value: "12", change: "+3 this week", icon: Building2, color: "text-gold-400", bg: "bg-gold-400/10" },
                { label: "Active Users", value: "4", change: "+1 today", icon: Users, color: "text-blue-400", bg: "bg-blue-500/10" },
                { label: "Pending Verification", value: String(pendingProps.length), change: "Need action", icon: ShieldCheck, color: "text-emerald-400", bg: "bg-emerald-500/10" },
                { label: "Fraud Flags", value: String(flaggedProps.length), change: "Review needed", icon: AlertTriangle, color: "text-red-400", bg: "bg-red-500/10" },
              ].map(({ label, value, change, icon: Icon, color, bg }) => (
                <div key={label} className="glass rounded-2xl p-5">
                  <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center mb-3", bg)}>
                    <Icon className={cn("w-5 h-5", color)} />
                  </div>
                  <p className="text-white font-bold text-2xl">{value}</p>
                  <p className="text-slate-400 text-xs mt-0.5">{label}</p>
                  <p className={cn("text-xs mt-1 font-medium", color)}>{change}</p>
                </div>
              ))}
            </div>

            {/* Recent activity */}
            <div className="glass rounded-2xl p-6">
              <h2 className="text-white font-semibold text-lg mb-4 flex items-center gap-2"><Activity className="w-5 h-5 text-gold-400" /> Recent Activity</h2>
              <div className="space-y-3">
                {[
                  { text: "New property listed: 'Beach House in Kokrobite'", time: "2 min ago", type: "new" },
                  { text: "Property verified: 'Executive 5-Bedroom Cantonments'", time: "1 hr ago", type: "verify" },
                  { text: "Fraud flag triggered: High risk score on Takoradi listing", time: "3 hrs ago", type: "flag" },
                  { text: "New user registered: Efua Tetteh (Renter)", time: "5 hrs ago", type: "user" },
                  { text: "Transaction completed: Airport Residential — ₵3,500", time: "1 day ago", type: "payment" },
                ].map(({ text, time, type }, i) => (
                  <div key={i} className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/3 transition-all">
                    <div className={cn("w-2 h-2 rounded-full flex-shrink-0", {
                      "bg-gold-400": type === "new",
                      "bg-emerald-400": type === "verify",
                      "bg-red-400": type === "flag",
                      "bg-blue-400": type === "user",
                      "bg-purple-400": type === "payment",
                    })} />
                    <p className="text-slate-300 text-sm flex-1">{text}</p>
                    <span className="text-slate-500 text-xs flex-shrink-0">{time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── Property Verification ── */}
        {tab === "properties" && (
          <div className="space-y-4">
            <h2 className="text-white font-semibold text-xl">Properties Awaiting Verification</h2>
            {pendingProps.length === 0 && <div className="glass rounded-2xl p-12 text-center"><Check className="w-10 h-10 text-emerald-400 mx-auto mb-3" /><p className="text-slate-400">All properties verified!</p></div>}
            {pendingProps.map(p => {
              const status = propertyStatus[p.id];
              const img = p.images?.[0]?.url;
              return (
                <div key={p.id} className="glass rounded-2xl overflow-hidden flex">
                  {img && (
                    <div className="relative w-40 flex-shrink-0">
                      <Image src={img} alt={p.title} fill className="object-cover" sizes="160px" />
                    </div>
                  )}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between">
                        <p className="text-white font-semibold">{p.title}</p>
                        <span className={cn("text-xs px-2.5 py-1 rounded-full font-semibold",
                          p.verification_status === "pending" ? "bg-gold-400/15 text-gold-400" : "bg-slate-500/20 text-slate-400"
                        )}>{p.verification_status}</span>
                      </div>
                      <p className="text-slate-400 text-sm mt-1">{p.location}, {p.region}</p>
                      <p className="text-gold-400 font-semibold text-sm mt-1">{formatPrice(p.price)}</p>
                    </div>
                    <div className="flex items-center gap-3 mt-4">
                      <Link href={`/properties/${p.id}`} className="btn-secondary text-xs px-3 py-1.5 gap-1.5"><Eye className="w-3.5 h-3.5" /> View Listing</Link>
                      {status === "verify" ? (
                        <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1"><Check className="w-3.5 h-3.5" /> Verified</span>
                      ) : status === "reject" ? (
                        <span className="text-xs text-red-400 font-semibold flex items-center gap-1"><X className="w-3.5 h-3.5" /> Rejected</span>
                      ) : (
                        <>
                          <button onClick={() => verifyProperty(p.id, "verify")} className="btn-emerald text-xs px-3 py-1.5 gap-1.5"><Check className="w-3.5 h-3.5" /> Verify</button>
                          <button onClick={() => verifyProperty(p.id, "reject")} className="text-xs px-3 py-1.5 rounded-lg border border-red-500/30 text-red-400 hover:bg-red-500/10 transition-all flex items-center gap-1.5"><X className="w-3.5 h-3.5" /> Reject</button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* ── Users ── */}
        {tab === "users" && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-white font-semibold text-xl">User Management</h2>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input type="text" placeholder="Search users…" className="input-field pl-9 py-2 text-sm w-48" />
              </div>
            </div>
            <div className="glass rounded-2xl overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/5">
                    {["User", "Role", "Properties", "Status", "Joined", "Actions"].map(h => (
                      <th key={h} className="text-left text-slate-400 text-xs uppercase tracking-wider px-4 py-3 font-semibold">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {mockUsers.map(u => (
                    <tr key={u.id} className="border-b border-white/5 hover:bg-white/2">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gold-400 to-gold-500 flex items-center justify-center text-navy-900 font-bold text-sm">{u.name[0]}</div>
                          <div>
                            <p className="text-white text-sm font-medium">{u.name}</p>
                            <p className="text-slate-400 text-xs">{u.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3"><span className="text-xs capitalize px-2 py-1 rounded-full bg-white/5 text-slate-300">{u.role}</span></td>
                      <td className="px-4 py-3 text-slate-300 text-sm">{u.properties}</td>
                      <td className="px-4 py-3">
                        <span className={cn("text-xs px-2.5 py-1 rounded-full font-semibold", u.status === "active" ? "bg-emerald-500/15 text-emerald-400" : "bg-red-500/15 text-red-400")}>
                          {u.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-slate-400 text-sm">{u.joined}</td>
                      <td className="px-4 py-3">
                        <button className="text-slate-400 hover:text-gold-400 transition-colors p-1"><Eye className="w-4 h-4" /></button>
                        <button className="text-slate-400 hover:text-red-400 transition-colors p-1 ml-1"><Flag className="w-4 h-4" /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── Transactions ── */}
        {tab === "transactions" && (
          <div>
            <h2 className="text-white font-semibold text-xl mb-4">Transaction Monitor</h2>
            <div className="glass rounded-2xl overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/5">
                    {["ID", "Property", "Amount", "Method", "Status", "Date"].map(h => (
                      <th key={h} className="text-left text-slate-400 text-xs uppercase tracking-wider px-4 py-3 font-semibold">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    { id: "TXN-001", property: "Airport Residential Apt", amount: 3500, method: "MTN MoMo", status: "completed", date: "2024-04-01" },
                    { id: "TXN-002", property: "Osu Furnished Apt", amount: 800, method: "Card", status: "pending", date: "2024-05-01" },
                    { id: "TXN-003", property: "East Legon Villa", amount: 850000, method: "Bank Transfer", status: "completed", date: "2024-03-15" },
                    { id: "TXN-004", property: "Kumasi 3-Bed House", amount: 350000, method: "Card", status: "failed", date: "2024-05-10" },
                  ].map(t => (
                    <tr key={t.id} className="border-b border-white/5 hover:bg-white/2">
                      <td className="px-4 py-3 text-slate-400 text-sm font-mono">{t.id}</td>
                      <td className="px-4 py-3 text-white text-sm">{t.property}</td>
                      <td className="px-4 py-3 text-gold-400 font-semibold text-sm">{formatPrice(t.amount)}</td>
                      <td className="px-4 py-3 text-slate-300 text-sm">{t.method}</td>
                      <td className="px-4 py-3">
                        <span className={cn("text-xs font-semibold px-2.5 py-1 rounded-full",
                          t.status === "completed" ? "bg-emerald-500/15 text-emerald-400"
                          : t.status === "pending" ? "bg-gold-400/15 text-gold-400"
                          : "bg-red-500/15 text-red-400"
                        )}>{t.status}</span>
                      </td>
                      <td className="px-4 py-3 text-slate-400 text-sm">{t.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── Fraud Flags ── */}
        {tab === "fraud" && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-4">
              <AlertTriangle className="w-5 h-5 text-red-400" />
              <h2 className="text-white font-semibold text-xl">Fraud Detection Flags</h2>
            </div>
            <div className="glass rounded-xl p-4 border border-red-500/20 mb-4">
              <p className="text-red-400 font-semibold text-sm mb-1">⚠️ AI Fraud Detection Active</p>
              <p className="text-slate-400 text-sm">Properties with a fraud risk score above 7 are flagged for manual review. Scores are AI-generated based on price anomalies, image duplication, and ownership patterns.</p>
            </div>
            {flaggedProps.map(p => {
              const img = p.images?.[0]?.url;
              const score = p.fraud_score ?? 0;
              return (
                <div key={p.id} className="glass rounded-2xl overflow-hidden flex border border-red-500/10">
                  {img && <div className="relative w-32 flex-shrink-0"><Image src={img} alt={p.title} fill className="object-cover" sizes="128px" /></div>}
                  <div className="p-5 flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <p className="text-white font-semibold">{p.title}</p>
                      <div className={cn("text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1.5",
                        score > 10 ? "bg-red-500/20 text-red-400" : "bg-gold-400/20 text-gold-400"
                      )}>
                        <AlertTriangle className="w-3 h-3" /> Risk: {score}/100
                      </div>
                    </div>
                    <p className="text-slate-400 text-sm mb-1">{p.location}, {p.region}</p>
                    <div className="flex flex-wrap gap-2 mt-2 mb-4">
                      {score > 10 && <span className="text-xs bg-red-500/10 text-red-400 px-2 py-0.5 rounded">Unusual price gap</span>}
                      {score > 8 && <span className="text-xs bg-gold-400/10 text-gold-400 px-2 py-0.5 rounded">Unverified documents</span>}
                      <span className="text-xs bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded">Needs document check</span>
                    </div>
                    <div className="flex gap-2">
                      <Link href={`/properties/${p.id}`} className="btn-secondary text-xs px-3 py-1.5 gap-1"><Eye className="w-3.5 h-3.5" /> Review</Link>
                      <button onClick={() => toast.success("Property removed from listings")} className="text-xs px-3 py-1.5 rounded-lg border border-red-500/30 text-red-400 hover:bg-red-500/10 transition-all">Remove Listing</button>
                      <button onClick={() => toast.success("Marked as safe")} className="btn-emerald text-xs px-3 py-1.5 gap-1"><Check className="w-3.5 h-3.5" /> Clear Flag</button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
