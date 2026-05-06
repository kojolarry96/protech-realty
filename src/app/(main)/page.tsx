"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  Search,
  MapPin,
  TrendingUp,
  ShieldCheck,
  Zap,
  Star,
  ArrowRight,
  Building2,
  Home,
  Trees,
  Briefcase,
  ChevronRight,
  Users,
  Award,
  Globe,
} from "lucide-react";
import { MOCK_PROPERTIES } from "@/lib/mock-data";
import { GHANA_REGIONS } from "@/lib/utils";
import PropertyCard from "@/components/properties/PropertyCard";

const propertyTypes = [
  { label: "Apartments", icon: Building2, count: "1,240+", href: "/properties?type=apartment" },
  { label: "Houses", icon: Home, count: "890+", href: "/properties?type=house" },
  { label: "Land", icon: Trees, count: "320+", href: "/properties?type=land" },
  { label: "Commercial", icon: Briefcase, count: "150+", href: "/properties?type=commercial" },
];

const stats = [
  { value: "12,500+", label: "Active Listings" },
  { value: "95%", label: "Verified Properties" },
  { value: "8,200+", label: "Happy Clients" },
  { value: "16", label: "Ghana Regions" },
];

const trustFeatures = [
  {
    icon: ShieldCheck,
    title: "Verified Listings",
    desc: "Every property goes through our AI-powered verification process to ensure authenticity.",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
  },
  {
    icon: Zap,
    title: "AI-Powered Insights",
    desc: "Smart pricing engine and fraud detection powered by advanced AI to protect your investment.",
    color: "text-gold-400",
    bg: "bg-gold-400/10",
  },
  {
    icon: TrendingUp,
    title: "Secure Payments",
    desc: "Pay via Mobile Money, card, or bank transfer — all transactions are encrypted and secured.",
    color: "text-blue-400",
    bg: "bg-blue-500/10",
  },
  {
    icon: Globe,
    title: "Africa-First Platform",
    desc: "Built for African markets with local payment methods and region-specific features.",
    color: "text-purple-400",
    bg: "bg-purple-500/10",
  },
];

const testimonials = [
  {
    name: "Abena Owusu",
    role: "First-time Buyer",
    location: "Accra",
    rating: 5,
    text: "ProTech Realty made buying my first home in East Legon incredibly smooth. The AI price score helped me know I was getting a fair deal.",
    avatar: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=100",
  },
  {
    name: "Kwabena Asare",
    role: "Property Agent",
    location: "Kumasi",
    rating: 5,
    text: "As an agent, the listing tools and verification badges have helped me close deals faster. My clients trust the platform.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
  },
  {
    name: "Efua Mensah",
    role: "Landlord",
    location: "Tema",
    rating: 5,
    text: "Listed my property, got qualified inquiries within 48 hours, and completed a digital lease agreement — all on ProTech Realty.",
    avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100",
  },
];

export default function HomePage() {
  const [searchLocation, setSearchLocation] = useState("");
  const [searchType, setSearchType] = useState("all");
  const [searchListingType, setSearchListingType] = useState("rent");

  const featuredProperties = MOCK_PROPERTIES.filter((p) => p.verification_status === "verified").slice(0, 6);

  return (
    <div className="page-enter">
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1920&q=80"
            alt="Accra skyline"
            fill
            className="object-cover scale-105"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 hero-overlay" />
          {/* Gradient mesh */}
          <div className="absolute inset-0 bg-gradient-to-b from-navy-950/50 via-transparent to-navy-950" />
        </div>

        {/* Floating orbs */}
        <div className="absolute top-1/4 -left-20 w-72 h-72 bg-gold-400/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: "1s" }} />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24 pb-16">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-8 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-emerald-400 text-sm font-semibold">Now Live in Ghana 🇬🇭</span>
          </div>

          {/* Headline */}
          <h1 className="font-inter font-black text-5xl sm:text-6xl lg:text-7xl xl:text-8xl text-white leading-[0.95] mb-6 animate-slide-up">
            The Future of<br />
            <span className="gradient-text">Real Estate</span><br />
            in Africa
          </h1>

          <p className="text-slate-300 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in" style={{ animationDelay: "0.2s" }}>
            AI-powered property discovery, verified listings, and secure digital transactions — built for Ghana's growing real estate market.
          </p>

          {/* Search box */}
          <div className="glass rounded-2xl p-3 max-w-3xl mx-auto mb-10 animate-slide-up" style={{ animationDelay: "0.3s" }}>
            <div className="flex flex-col sm:flex-row gap-3">
              {/* Listing type */}
              <div className="flex rounded-xl bg-white/5 p-1 gap-1">
                {["rent", "sale", "short-term"].map((t) => (
                  <button
                    key={t}
                    onClick={() => setSearchListingType(t)}
                    className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all capitalize ${
                      searchListingType === t
                        ? "bg-gold-400 text-navy-900"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {t === "short-term" ? "Short Stay" : t.charAt(0).toUpperCase() + t.slice(1)}
                  </button>
                ))}
              </div>

              {/* Location */}
              <div className="flex-1 flex items-center gap-2 bg-white/5 rounded-xl px-4">
                <MapPin className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <input
                  type="text"
                  placeholder="Search location in Ghana…"
                  value={searchLocation}
                  onChange={(e) => setSearchLocation(e.target.value)}
                  className="bg-transparent text-white placeholder-slate-500 text-sm w-full outline-none py-3"
                />
              </div>

              {/* CTA */}
              <Link
                href={`/properties?listing_type=${searchListingType}&location=${encodeURIComponent(searchLocation)}`}
                className="btn-primary px-6 py-3 whitespace-nowrap"
              >
                <Search className="w-4 h-4" />
                Find Property
              </Link>
            </div>
          </div>

          {/* CTA buttons */}
          <div className="flex items-center justify-center gap-4 animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <Link href="/list-property" className="btn-secondary">
              List Property
              <ChevronRight className="w-4 h-4" />
            </Link>
            <Link href="/register" className="text-slate-300 hover:text-gold-400 text-sm font-medium transition-colors flex items-center gap-1">
              Create free account <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {stats.map(({ value, label }) => (
              <div key={label} className="glass rounded-2xl p-4 text-center">
                <div className="text-2xl font-black font-inter gradient-text-gold mb-1">{value}</div>
                <div className="text-slate-400 text-xs font-medium">{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <span className="text-slate-500 text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-slate-500 to-transparent" />
        </div>
      </section>

      {/* ── PROPERTY TYPES ───────────────────────────────────── */}
      <section className="section-padding bg-navy-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-gold-400 text-sm font-semibold tracking-widest uppercase mb-3">Browse by Type</p>
            <h2 className="text-white font-inter font-bold text-4xl">Find Your Ideal Property</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {propertyTypes.map(({ label, icon: Icon, count, href }) => (
              <Link key={label} href={href}>
                <div className="glass rounded-2xl p-6 text-center group hover:border-gold-400/30 hover:bg-gold-400/5 transition-all duration-300 cursor-pointer">
                  <div className="w-14 h-14 rounded-xl bg-gold-400/10 group-hover:bg-gold-400/20 flex items-center justify-center mx-auto mb-4 transition-all">
                    <Icon className="w-7 h-7 text-gold-400" />
                  </div>
                  <h3 className="text-white font-semibold mb-1 group-hover:text-gold-400 transition-colors">{label}</h3>
                  <p className="text-slate-400 text-sm">{count} listings</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED LISTINGS ────────────────────────────────── */}
      <section className="section-padding" style={{ background: "linear-gradient(180deg, #060e1a 0%, #0a1628 100%)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-gold-400 text-sm font-semibold tracking-widest uppercase mb-3">Featured</p>
              <h2 className="text-white font-inter font-bold text-4xl">Premium Listings</h2>
              <p className="text-slate-400 mt-2">Hand-picked verified properties across Ghana</p>
            </div>
            <Link href="/properties" className="hidden sm:flex items-center gap-2 text-gold-400 hover:text-gold-300 font-semibold text-sm transition-colors">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
          <div className="text-center mt-8 sm:hidden">
            <Link href="/properties" className="btn-secondary">
              View All Properties <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────────── */}
      <section className="section-padding bg-navy-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-gold-400 text-sm font-semibold tracking-widest uppercase mb-3">Simple Process</p>
            <h2 className="text-white font-inter font-bold text-4xl mb-4">How ProTech Realty Works</h2>
            <p className="text-slate-400 max-w-xl mx-auto">From discovery to closing — we've digitized every step of the real estate journey.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Search & Discover",
                desc: "Use our AI-powered search to find properties matching your exact criteria across all 16 regions of Ghana.",
                icon: Search,
              },
              {
                step: "02",
                title: "Verify & Inspect",
                desc: "Every listing has an AI fraud score and optional physical inspection. Our team verifies ownership documents.",
                icon: ShieldCheck,
              },
              {
                step: "03",
                title: "Close the Deal",
                desc: "Pay securely via Mobile Money, card, or bank transfer. Sign digital contracts and receive your documents.",
                icon: Award,
              },
            ].map(({ step, title, desc, icon: Icon }) => (
              <div key={step} className="relative text-center">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gold-400/20 to-gold-400/5 border border-gold-400/20 flex items-center justify-center mx-auto mb-6">
                  <Icon className="w-8 h-8 text-gold-400" />
                </div>
                <div className="text-gold-400/30 font-inter font-black text-6xl absolute -top-4 left-1/2 -translate-x-1/2 select-none leading-none">{step}</div>
                <h3 className="text-white font-semibold text-xl mb-3 relative">{title}</h3>
                <p className="text-slate-400 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TRUST FEATURES ───────────────────────────────────── */}
      <section className="section-padding" style={{ background: "linear-gradient(180deg, #0a1628 0%, #060e1a 100%)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-gold-400 text-sm font-semibold tracking-widest uppercase mb-4">Why Trust Us</p>
              <h2 className="text-white font-inter font-bold text-4xl mb-6 leading-tight">
                Built for Safety,<br />
                <span className="gradient-text">Powered by AI</span>
              </h2>
              <p className="text-slate-400 mb-8 leading-relaxed">
                ProTech Realty uses advanced artificial intelligence to protect buyers from fraud, suggest fair prices, and verify property ownership — giving you confidence at every step.
              </p>
              <div className="space-y-4">
                {trustFeatures.map(({ icon: Icon, title, desc, color, bg }) => (
                  <div key={title} className="flex gap-4 glass rounded-2xl p-4">
                    <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center flex-shrink-0`}>
                      <Icon className={`w-5 h-5 ${color}`} />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold mb-1">{title}</h4>
                      <p className="text-slate-400 text-sm">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="glass rounded-3xl overflow-hidden aspect-[4/5] relative">
                <Image
                  src="https://images.unsplash.com/photo-1600607687644-a4d2e3eb5a0a?w=800"
                  alt="Premium property"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-transparent to-transparent" />

                {/* Floating card */}
                <div className="absolute bottom-6 left-6 right-6 glass-dark rounded-2xl p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="text-white font-semibold text-sm">Penthouse Suite in Ridge</p>
                      <p className="text-slate-400 text-xs">Ridge, Greater Accra</p>
                    </div>
                    <div className="text-gold-400 font-bold">₵4,500/mo</div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="badge-verified text-xs">
                        <ShieldCheck className="w-3 h-3" /> Verified
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-bold">
                      <TrendingUp className="w-3.5 h-3.5" />
                      AI Score: 96
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating stats */}
              <div className="absolute -top-4 -right-4 glass rounded-2xl p-4 text-center">
                <div className="text-gold-400 font-black text-2xl font-inter">98%</div>
                <div className="text-slate-400 text-xs">Satisfaction</div>
              </div>
              <div className="absolute -bottom-4 -left-4 glass rounded-2xl p-4 text-center">
                <div className="text-emerald-400 font-black text-2xl font-inter">0</div>
                <div className="text-slate-400 text-xs">Fraud Cases</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────────── */}
      <section className="section-padding bg-navy-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-gold-400 text-sm font-semibold tracking-widest uppercase mb-3">Testimonials</p>
            <h2 className="text-white font-inter font-bold text-4xl">What Our Users Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map(({ name, role, location, rating, text, avatar }) => (
              <div key={name} className="glass rounded-2xl p-6">
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold-400 text-gold-400" />
                  ))}
                </div>
                <p className="text-slate-300 leading-relaxed mb-6 text-sm">"{text}"</p>
                <div className="flex items-center gap-3">
                  <Image
                    src={avatar}
                    alt={name}
                    width={44}
                    height={44}
                    className="rounded-full object-cover ring-2 ring-gold-400/30"
                  />
                  <div>
                    <p className="text-white font-semibold text-sm">{name}</p>
                    <p className="text-slate-400 text-xs">{role} · {location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ───────────────────────────────────────── */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-navy-800 via-navy-700 to-navy-800" />
        <div className="absolute inset-0 opacity-20"
          style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23F5A623' fill-opacity='0.15'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-white font-inter font-black text-4xl sm:text-5xl mb-6 leading-tight">
            Ready to Find Your<br />
            <span className="gradient-text">Dream Property?</span>
          </h2>
          <p className="text-slate-300 text-lg mb-10 max-w-2xl mx-auto">
            Join over 8,200 Ghanaians who have found their homes through ProTech Realty. Start your journey today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/properties" className="btn-primary text-base px-8 py-4">
              <Search className="w-5 h-5" />
              Explore Listings
            </Link>
            <Link href="/register" className="btn-secondary text-base px-8 py-4">
              <Users className="w-5 h-5" />
              Create Account
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
