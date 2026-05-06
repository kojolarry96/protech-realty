"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { MOCK_PROPERTIES } from "@/lib/mock-data";
import { cn, formatPrice, getListingTypeLabel, getListingTypeBadgeColor } from "@/lib/utils";
import {
  LayoutDashboard, Heart, Building2, Receipt, FileText, Settings,
  Plus, MapPin, TrendingUp, ShieldCheck, Clock, Eye, Edit, Trash2,
  Bell, LogOut, ChevronRight, BarChart3, Users, ArrowUpRight,
} from "lucide-react";

type DashTab = "overview" | "saved" | "listings" | "transactions" | "documents";

const SAVED_IDS = ["10000000-0000-0000-0000-000000000001", "10000000-0000-0000-0000-000000000009"];
const MY_LISTING_IDS = ["10000000-0000-0000-0000-000000000002", "10000000-0000-0000-0000-000000000005"];

const savedProperties = MOCK_PROPERTIES.filter(p => SAVED_IDS.includes(p.id));
const myListings = MOCK_PROPERTIES.filter(p => MY_LISTING_IDS.includes(p.id));

const mockTransactions = [
  { id: "TXN-001", property: "Modern 3-Bed Apartment in Airport Residential", amount: 3500, type: "rent", status: "completed", date: "2024-04-01" },
  { id: "TXN-002", property: "1-Bedroom Furnished Apartment in Osu", amount: 800, type: "rent", status: "pending", date: "2024-05-01" },
];
const mockDocuments = [
  { id: "DOC-001", name: "Lease Agreement – Airport Residential", type: "lease", date: "2024-04-01" },
  { id: "DOC-002", name: "Receipt – Osu Apartment", type: "other", date: "2024-05-01" },
  { id: "DOC-003", name: "National ID Card", type: "id", date: "2024-01-10" },
];

export default function DashboardPage() {
  const [tab, setTab] = useState<DashTab>("overview");

  const navItems: { id: DashTab; label: string; icon: React.ElementType }[] = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "saved", label: "Saved Properties", icon: Heart },
    { id: "listings", label: "My Listings", icon: Building2 },
    { id: "transactions", label: "Transactions", icon: Receipt },
    { id: "documents", label: "Documents", icon: FileText },
  ];

  return (
    <div className="min-h-screen bg-navy-950 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* ── Sidebar ── */}
          <aside className="hidden lg:flex flex-col w-64 flex-shrink-0">
            {/* Profile card */}
            <div className="glass rounded-2xl p-5 mb-4 text-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gold-400 to-gold-500 flex items-center justify-center text-navy-900 font-bold text-2xl mx-auto mb-3">K</div>
              <p className="text-white font-semibold">Kofi Mensah</p>
              <p className="text-slate-400 text-sm">kofi@example.com</p>
              <span className="mt-2 inline-block text-xs bg-gold-400/20 text-gold-400 px-3 py-1 rounded-full font-semibold">Buyer</span>
            </div>

            {/* Nav */}
            <nav className="glass rounded-2xl p-2 flex-1">
              {navItems.map(({ id, label, icon: Icon }) => (
                <button key={id} onClick={() => setTab(id)} className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all mb-1",
                  tab === id ? "bg-gold-400/15 text-gold-400" : "text-slate-400 hover:text-white hover:bg-white/5"
                )}>
                  <Icon className="w-4 h-4" /> {label}
                </button>
              ))}
              <div className="border-t border-white/5 mt-2 pt-2">
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-400 hover:text-white hover:bg-white/5 transition-all">
                  <Settings className="w-4 h-4" /> Settings
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 transition-all">
                  <LogOut className="w-4 h-4" /> Sign Out
                </button>
              </div>
            </nav>
          </aside>

          {/* ── Main content ── */}
          <main className="flex-1 min-w-0">
            {/* Mobile tabs */}
            <div className="lg:hidden flex gap-2 overflow-x-auto pb-4 mb-4">
              {navItems.map(({ id, label, icon: Icon }) => (
                <button key={id} onClick={() => setTab(id)} className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all flex-shrink-0",
                  tab === id ? "bg-gold-400/20 text-gold-400" : "glass text-slate-400"
                )}>
                  <Icon className="w-4 h-4" />{label}
                </button>
              ))}
            </div>

            {/* ── Overview ── */}
            {tab === "overview" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-white font-inter font-bold text-2xl">Welcome back, Kofi 👋</h1>
                    <p className="text-slate-400 text-sm mt-1">Here's what's happening with your account</p>
                  </div>
                  <Link href="/list-property" className="btn-primary text-sm px-4 py-2.5">
                    <Plus className="w-4 h-4" /> List Property
                  </Link>
                </div>

                {/* Stat cards */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { label: "Saved Properties", value: "2", icon: Heart, color: "text-red-400", bg: "bg-red-500/10" },
                    { label: "My Listings", value: "2", icon: Building2, color: "text-gold-400", bg: "bg-gold-400/10" },
                    { label: "Transactions", value: "2", icon: Receipt, color: "text-blue-400", bg: "bg-blue-500/10" },
                    { label: "Documents", value: "3", icon: FileText, color: "text-emerald-400", bg: "bg-emerald-500/10" },
                  ].map(({ label, value, icon: Icon, color, bg }) => (
                    <div key={label} className="glass rounded-2xl p-5">
                      <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center mb-3", bg)}>
                        <Icon className={cn("w-5 h-5", color)} />
                      </div>
                      <p className="text-white font-bold text-2xl">{value}</p>
                      <p className="text-slate-400 text-xs mt-0.5">{label}</p>
                    </div>
                  ))}
                </div>

                {/* Recent activity */}
                <div className="glass rounded-2xl p-6">
                  <h2 className="text-white font-semibold mb-4">Recent Activity</h2>
                  <div className="space-y-3">
                    {[
                      { icon: Heart, text: "Saved 'Luxury Villa in East Legon'", time: "2 days ago", color: "text-red-400" },
                      { icon: Receipt, text: "Payment confirmed for Osu Apartment", time: "5 days ago", color: "text-emerald-400" },
                      { icon: FileText, text: "Lease agreement signed — Airport Residential", time: "1 month ago", color: "text-blue-400" },
                    ].map(({ icon: Icon, text, time, color }, i) => (
                      <div key={i} className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/3 transition-all">
                        <div className={cn("w-8 h-8 rounded-lg glass flex items-center justify-center flex-shrink-0", color)}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="flex-1">
                          <p className="text-slate-200 text-sm">{text}</p>
                          <p className="text-slate-500 text-xs mt-0.5">{time}</p>
                        </div>
                        <ChevronRight className="w-4 h-4 text-slate-600" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ── Saved Properties ── */}
            {tab === "saved" && (
              <div>
                <h2 className="text-white font-inter font-bold text-2xl mb-6">Saved Properties</h2>
                {savedProperties.length === 0 ? (
                  <div className="glass rounded-2xl p-12 text-center">
                    <Heart className="w-12 h-12 text-slate-600 mx-auto mb-3" />
                    <p className="text-slate-400">No saved properties yet.</p>
                    <Link href="/properties" className="btn-primary mt-4 inline-flex">Browse Listings</Link>
                  </div>
                ) : (
                  <div className="grid md:grid-cols-2 gap-4">
                    {savedProperties.map(p => {
                      const img = p.images?.[0]?.url ?? "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400";
                      return (
                        <div key={p.id} className="glass rounded-2xl overflow-hidden flex gap-0 group">
                          <div className="relative w-32 flex-shrink-0">
                            <Image src={img} alt={p.title} fill className="object-cover" sizes="128px" />
                          </div>
                          <div className="p-4 flex-1">
                            <p className="text-white font-semibold text-sm mb-1 line-clamp-2 group-hover:text-gold-400 transition-colors">{p.title}</p>
                            <p className="text-slate-400 text-xs flex items-center gap-1 mb-2"><MapPin className="w-3 h-3" />{p.location}</p>
                            <p className="text-gold-400 font-bold text-sm">{formatPrice(p.price)}{p.listing_type === "rent" ? "/mo" : ""}</p>
                            <div className="flex gap-2 mt-3">
                              <Link href={`/properties/${p.id}`} className="text-xs btn-secondary px-3 py-1.5">View</Link>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* ── My Listings ── */}
            {tab === "listings" && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-white font-inter font-bold text-2xl">My Listings</h2>
                  <Link href="/list-property" className="btn-primary text-sm px-4 py-2.5"><Plus className="w-4 h-4" /> Add Listing</Link>
                </div>
                <div className="space-y-4">
                  {myListings.map(p => {
                    const img = p.images?.[0]?.url ?? "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400";
                    return (
                      <div key={p.id} className="glass rounded-2xl overflow-hidden flex">
                        <div className="relative w-40 flex-shrink-0">
                          <Image src={img} alt={p.title} fill className="object-cover" sizes="160px" />
                          <div className={cn("absolute top-2 left-2 text-xs font-bold px-2 py-0.5 rounded-full", getListingTypeBadgeColor(p.listing_type))}>
                            {getListingTypeLabel(p.listing_type)}
                          </div>
                        </div>
                        <div className="p-4 flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between">
                              <p className="text-white font-semibold">{p.title}</p>
                              <div className="flex items-center gap-2 ml-2">
                                {p.verification_status === "verified"
                                  ? <span className="badge-verified text-xs"><ShieldCheck className="w-3 h-3" /> Verified</span>
                                  : <span className="badge-pending text-xs"><Clock className="w-3 h-3" /> Pending</span>}
                              </div>
                            </div>
                            <p className="text-slate-400 text-sm flex items-center gap-1 mt-1"><MapPin className="w-3 h-3" />{p.location}</p>
                          </div>
                          <div className="flex items-center justify-between mt-3">
                            <p className="text-gold-400 font-bold">{formatPrice(p.price)}{p.listing_type === "rent" ? "/mo" : ""}</p>
                            <div className="flex gap-2">
                              <button className="p-1.5 glass rounded-lg text-slate-400 hover:text-blue-400 transition-all"><Eye className="w-4 h-4" /></button>
                              <button className="p-1.5 glass rounded-lg text-slate-400 hover:text-gold-400 transition-all"><Edit className="w-4 h-4" /></button>
                              <button className="p-1.5 glass rounded-lg text-slate-400 hover:text-red-400 transition-all"><Trash2 className="w-4 h-4" /></button>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ── Transactions ── */}
            {tab === "transactions" && (
              <div>
                <h2 className="text-white font-inter font-bold text-2xl mb-6">Transactions</h2>
                <div className="glass rounded-2xl overflow-hidden">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-white/5">
                        {["ID", "Property", "Amount", "Type", "Status", "Date"].map(h => (
                          <th key={h} className="text-left text-slate-400 text-xs uppercase tracking-wider px-4 py-3 font-semibold">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {mockTransactions.map(t => (
                        <tr key={t.id} className="border-b border-white/5 hover:bg-white/2 transition-all">
                          <td className="px-4 py-3 text-slate-400 text-sm font-mono">{t.id}</td>
                          <td className="px-4 py-3 text-white text-sm max-w-48 truncate">{t.property}</td>
                          <td className="px-4 py-3 text-gold-400 font-semibold text-sm">{formatPrice(t.amount)}</td>
                          <td className="px-4 py-3 text-slate-300 text-sm capitalize">{t.type}</td>
                          <td className="px-4 py-3">
                            <span className={cn("text-xs font-semibold px-2.5 py-1 rounded-full", t.status === "completed" ? "bg-emerald-500/15 text-emerald-400" : "bg-gold-400/15 text-gold-400")}>
                              {t.status}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-slate-400 text-sm">{t.date}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* ── Documents ── */}
            {tab === "documents" && (
              <div>
                <h2 className="text-white font-inter font-bold text-2xl mb-6">Documents</h2>
                <div className="space-y-3">
                  {mockDocuments.map(doc => (
                    <div key={doc.id} className="glass rounded-2xl p-4 flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-blue-500/15 flex items-center justify-center flex-shrink-0">
                        <FileText className="w-5 h-5 text-blue-400" />
                      </div>
                      <div className="flex-1">
                        <p className="text-white font-medium text-sm">{doc.name}</p>
                        <p className="text-slate-400 text-xs mt-0.5 capitalize">{doc.type} · Uploaded {doc.date}</p>
                      </div>
                      <button className="text-slate-400 hover:text-gold-400 transition-colors p-2 glass rounded-lg">
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                  <div className="glass rounded-2xl border-2 border-dashed border-white/10 p-6 text-center hover:border-gold-400/30 transition-all cursor-pointer">
                    <FileText className="w-8 h-8 text-slate-500 mx-auto mb-2" />
                    <p className="text-slate-400 text-sm">Upload document</p>
                  </div>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
