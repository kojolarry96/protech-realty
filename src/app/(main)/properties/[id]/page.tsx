"use client";

import { use, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MOCK_PROPERTIES } from "@/lib/mock-data";
import { notFound } from "next/navigation";
import {
  MapPin, Bed, Bath, Square, ShieldCheck, TrendingUp, Calendar,
  X, CreditCard, Smartphone, Building, ChevronLeft, ChevronRight,
  Star, Share2, Heart, Check, AlertTriangle, FileText, PenLine,
} from "lucide-react";
import { cn, formatPrice, getListingTypeLabel, getListingTypeBadgeColor, getPriceScoreColor, getPriceScoreLabel } from "@/lib/utils";
import toast from "react-hot-toast";

export default function PropertyDetailPage({ params }: { params: { id: string } }) {
  const property = MOCK_PROPERTIES.find((p) => p.id === params.id);
  if (!property) notFound();

  const [activeImage, setActiveImage] = useState(0);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [paymentOpen, setPaymentOpen] = useState(false);
  const [saved, setSaved] = useState(false);
  const [payMethod, setPayMethod] = useState<"card" | "momo" | "bank">("momo");
  const [momoProvider, setMomoProvider] = useState("mtn");
  const [viewingDate, setViewingDate] = useState("");
  const [viewingTime, setViewingTime] = useState("");
  const [leaseDuration, setLeaseDuration] = useState("12");
  const [contractStep, setContractStep] = useState<"payment" | "sign" | "done">("payment");

  const images = property.images?.length ? property.images.sort((a, b) => a.order - b.order) : [{ url: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800", id: "1", property_id: property.id, is_primary: true, order: 0 }];

  function handleBooking() {
    if (!viewingDate || !viewingTime) { toast.error("Please select a date and time"); return; }
    toast.success("Viewing scheduled! You'll receive a confirmation shortly.");
    setBookingOpen(false);
  }

  function handlePayment() {
    if (contractStep === "payment") { setContractStep("sign"); return; }
    if (contractStep === "sign") { setContractStep("done"); return; }
    toast.success("Transaction complete! Documents sent to your email.");
    setPaymentOpen(false);
    setContractStep("payment");
  }

  const priceLabel = property.listing_type === "rent" ? `${formatPrice(property.price)}/mo`
    : property.listing_type === "short-term" ? `${formatPrice(property.price)}/night`
    : formatPrice(property.price);

  return (
    <div className="min-h-screen bg-navy-950 pt-20">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center gap-2 text-sm text-slate-400">
          <Link href="/" className="hover:text-gold-400 transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href="/properties" className="hover:text-gold-400 transition-colors">Properties</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-slate-300 truncate">{property.title}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* LEFT: Images + Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Gallery */}
            <div className="relative rounded-2xl overflow-hidden aspect-[16/9] bg-navy-900">
              <Image src={images[activeImage]?.url} alt={property.title} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 66vw" priority />
              <div className={cn("absolute top-4 left-4 text-sm font-bold px-3 py-1.5 rounded-full", getListingTypeBadgeColor(property.listing_type))}>
                {getListingTypeLabel(property.listing_type)}
              </div>
              {images.length > 1 && (
                <>
                  <button onClick={() => setActiveImage(i => (i - 1 + images.length) % images.length)} className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-white/10 transition-all">
                    <ChevronLeft className="w-5 h-5 text-white" />
                  </button>
                  <button onClick={() => setActiveImage(i => (i + 1) % images.length)} className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-white/10 transition-all">
                    <ChevronRight className="w-5 h-5 text-white" />
                  </button>
                  <div className="absolute bottom-4 right-4 glass-dark rounded-full px-3 py-1 text-xs text-white">
                    {activeImage + 1} / {images.length}
                  </div>
                </>
              )}
            </div>

            {/* Thumbnails */}
            {images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-1">
                {images.map((img, i) => (
                  <button key={img.id} onClick={() => setActiveImage(i)} className={cn("relative w-24 h-16 rounded-xl overflow-hidden flex-shrink-0 transition-all", activeImage === i ? "ring-2 ring-gold-400" : "opacity-60 hover:opacity-100")}>
                    <Image src={img.url} alt="" fill className="object-cover" sizes="96px" />
                  </button>
                ))}
              </div>
            )}

            {/* Title & badges */}
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <h1 className="text-white font-inter font-bold text-2xl sm:text-3xl leading-snug mb-3">{property.title}</h1>
                <p className="flex items-center gap-2 text-slate-400">
                  <MapPin className="w-4 h-4 text-gold-400" />
                  {property.address || `${property.location}, ${property.region}`}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button id="share-btn" onClick={() => { navigator.clipboard?.writeText(window.location.href); toast.success("Link copied!"); }} className="p-2.5 glass rounded-xl text-slate-400 hover:text-gold-400 transition-all">
                  <Share2 className="w-4 h-4" />
                </button>
                <button id="save-detail-btn" onClick={() => setSaved(!saved)} className="p-2.5 glass rounded-xl transition-all">
                  <Heart className={cn("w-4 h-4", saved ? "fill-red-500 text-red-500" : "text-slate-400")} />
                </button>
              </div>
            </div>

            {/* Stats row */}
            <div className="flex flex-wrap gap-6 p-5 glass rounded-2xl">
              {property.bedrooms > 0 && <div className="flex items-center gap-2 text-slate-300"><Bed className="w-5 h-5 text-gold-400" /><span className="font-semibold">{property.bedrooms}</span><span className="text-sm text-slate-400">Bed{property.bedrooms !== 1 ? "s" : ""}</span></div>}
              {property.bathrooms > 0 && <div className="flex items-center gap-2 text-slate-300"><Bath className="w-5 h-5 text-gold-400" /><span className="font-semibold">{property.bathrooms}</span><span className="text-sm text-slate-400">Bath{property.bathrooms !== 1 ? "s" : ""}</span></div>}
              {property.area_sqft && <div className="flex items-center gap-2 text-slate-300"><Square className="w-5 h-5 text-gold-400" /><span className="font-semibold">{property.area_sqft.toLocaleString()}</span><span className="text-sm text-slate-400">sqft</span></div>}
              <div className="flex items-center gap-2">
                {property.verification_status === "verified"
                  ? <span className="badge-verified"><ShieldCheck className="w-3.5 h-3.5" /> Verified</span>
                  : <span className="badge-pending"><AlertTriangle className="w-3.5 h-3.5" /> Unverified</span>}
              </div>
            </div>

            {/* Description */}
            <div className="glass rounded-2xl p-6">
              <h2 className="text-white font-semibold text-lg mb-4">About This Property</h2>
              <p className="text-slate-300 leading-relaxed">{property.description}</p>
            </div>

            {/* Amenities */}
            {property.amenities?.length > 0 && (
              <div className="glass rounded-2xl p-6">
                <h2 className="text-white font-semibold text-lg mb-4">Amenities & Features</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {property.amenities.map((a) => (
                    <div key={a} className="flex items-center gap-2.5 text-slate-300 text-sm">
                      <div className="w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-emerald-400" />
                      </div>
                      {a}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Map placeholder */}
            <div className="glass rounded-2xl overflow-hidden">
              <div className="p-4 border-b border-white/5">
                <h2 className="text-white font-semibold text-lg">Location</h2>
                <p className="text-slate-400 text-sm flex items-center gap-1.5 mt-1"><MapPin className="w-3.5 h-3.5 text-gold-400" />{property.address || property.location}, {property.region}</p>
              </div>
              <div className="relative h-56 bg-navy-800 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-10 h-10 text-gold-400 mx-auto mb-2" />
                  <p className="text-slate-400 text-sm">Interactive map requires Mapbox token</p>
                  <p className="text-slate-500 text-xs mt-1">Set NEXT_PUBLIC_MAPBOX_TOKEN in .env.local</p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Price card */}
          <div className="space-y-4">
            <div className="glass rounded-2xl p-6 sticky top-24">
              {/* Price */}
              <div className="mb-5">
                <div className="text-gold-400 font-inter font-black text-3xl mb-1">{priceLabel}</div>
                <p className="text-slate-400 text-sm capitalize">{property.property_type} · {getListingTypeLabel(property.listing_type)}</p>
              </div>

              {/* AI Price Score */}
              {property.ai_price_score && (
                <div className="glass rounded-xl p-4 mb-5">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2 text-sm font-semibold text-white">
                      <TrendingUp className="w-4 h-4 text-gold-400" /> AI Price Score
                    </div>
                    <div className={cn("font-black text-xl", getPriceScoreColor(property.ai_price_score))}>
                      {property.ai_price_score}/100
                    </div>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-2 mb-2">
                    <div className={cn("h-2 rounded-full transition-all", property.ai_price_score >= 85 ? "bg-emerald-500" : property.ai_price_score >= 65 ? "bg-gold-400" : "bg-red-400")} style={{ width: `${property.ai_price_score}%` }} />
                  </div>
                  <p className={cn("text-xs font-semibold", getPriceScoreColor(property.ai_price_score))}>
                    {getPriceScoreLabel(property.ai_price_score)}
                  </p>
                </div>
              )}

              {/* CTAs */}
              <div className="space-y-3">
                <button id="schedule-viewing-btn" onClick={() => setBookingOpen(true)} className="btn-secondary w-full justify-center text-sm py-3">
                  <Calendar className="w-4 h-4" /> Schedule Viewing
                </button>
                <button id="buy-rent-btn" onClick={() => setPaymentOpen(true)} className="btn-primary w-full justify-center text-sm py-3">
                  {property.listing_type === "sale" ? "Buy Now" : "Rent Now"}
                </button>
              </div>

              {/* Agent info */}
              <div className="mt-5 pt-5 border-t border-white/5">
                <p className="text-slate-400 text-xs uppercase tracking-wider mb-3">Listed by</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-400 to-gold-500 flex items-center justify-center font-bold text-navy-900">K</div>
                  <div>
                    <p className="text-white font-semibold text-sm">Kwame Asante</p>
                    <div className="flex items-center gap-1 text-xs text-slate-400">
                      <Star className="w-3 h-3 fill-gold-400 text-gold-400" /> 4.9 · Verified Agent
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Booking Modal ── */}
      {bookingOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={() => setBookingOpen(false)}>
          <div className="absolute inset-0 bg-navy-950/80 backdrop-blur-sm" />
          <div className="relative glass rounded-2xl p-6 w-full max-w-md z-10" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-white font-semibold text-xl">Schedule a Viewing</h2>
              <button onClick={() => setBookingOpen(false)} className="p-2 glass rounded-lg text-slate-400 hover:text-white"><X className="w-4 h-4" /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2 block">Select Date</label>
                <input id="viewing-date" type="date" value={viewingDate} onChange={(e) => setViewingDate(e.target.value)} min={new Date().toISOString().split("T")[0]} className="input-field" />
              </div>
              <div>
                <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2 block">Preferred Time</label>
                <select id="viewing-time" value={viewingTime} onChange={(e) => setViewingTime(e.target.value)} className="input-field">
                  <option value="">Select time…</option>
                  {["09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM"].map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2 block">Notes (optional)</label>
                <textarea placeholder="Any specific questions or requirements…" className="input-field h-24 resize-none" />
              </div>
              <button id="confirm-booking-btn" onClick={handleBooking} className="btn-primary w-full justify-center py-3">
                <Calendar className="w-4 h-4" /> Confirm Viewing
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Payment Modal ── */}
      {paymentOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={() => setPaymentOpen(false)}>
          <div className="absolute inset-0 bg-navy-950/80 backdrop-blur-sm" />
          <div className="relative glass rounded-2xl p-6 w-full max-w-lg z-10" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-white font-semibold text-xl">
                {contractStep === "payment" ? "Payment Details" : contractStep === "sign" ? "Sign Agreement" : "Transaction Complete"}
              </h2>
              <button onClick={() => { setPaymentOpen(false); setContractStep("payment"); }} className="p-2 glass rounded-lg text-slate-400 hover:text-white"><X className="w-4 h-4" /></button>
            </div>

            {/* Steps */}
            <div className="flex items-center gap-2 mb-6">
              {[{ id: "payment", label: "Payment" }, { id: "sign", label: "Sign" }, { id: "done", label: "Done" }].map(({ id, label }, i) => (
                <div key={id} className="flex items-center gap-2 flex-1">
                  <div className={cn("w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0",
                    contractStep === id ? "step-active" : (contractStep === "sign" && id === "payment") || contractStep === "done" ? "step-completed" : "step-inactive")}>
                    {(contractStep === "sign" && id === "payment") || contractStep === "done" ? <Check className="w-3.5 h-3.5" /> : i + 1}
                  </div>
                  <span className={cn("text-xs font-medium", contractStep === id ? "text-gold-400" : "text-slate-500")}>{label}</span>
                  {i < 2 && <div className="flex-1 h-px bg-white/10" />}
                </div>
              ))}
            </div>

            {contractStep === "payment" && (
              <div className="space-y-4">
                {property.listing_type === "rent" && (
                  <div>
                    <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2 block">Lease Duration</label>
                    <select value={leaseDuration} onChange={(e) => setLeaseDuration(e.target.value)} className="input-field">
                      {["1", "3", "6", "12", "24"].map(m => <option key={m} value={m}>{m} month{Number(m) > 1 ? "s" : ""}</option>)}
                    </select>
                  </div>
                )}
                <div>
                  <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2 block">Payment Method</label>
                  <div className="grid grid-cols-3 gap-2">
                    {[{ id: "momo", label: "Mobile Money", icon: Smartphone }, { id: "card", label: "Card", icon: CreditCard }, { id: "bank", label: "Bank Transfer", icon: Building }].map(({ id, label, icon: Icon }) => (
                      <button key={id} onClick={() => setPayMethod(id as any)} className={cn("p-3 rounded-xl text-center transition-all border", payMethod === id ? "border-gold-400/60 bg-gold-400/10 text-gold-400" : "border-white/10 text-slate-400 hover:border-white/20")}>
                        <Icon className="w-5 h-5 mx-auto mb-1" />
                        <p className="text-xs font-medium">{label}</p>
                      </button>
                    ))}
                  </div>
                </div>

                {payMethod === "momo" && (
                  <div className="space-y-3">
                    <div>
                      <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2 block">Mobile Money Provider</label>
                      <div className="grid grid-cols-3 gap-2">
                        {[{ id: "mtn", label: "MTN MoMo" }, { id: "vodafone", label: "Vodafone Cash" }, { id: "airteltigo", label: "AirtelTigo" }].map(({ id, label }) => (
                          <button key={id} onClick={() => setMomoProvider(id)} className={cn("py-2.5 px-3 rounded-xl text-xs font-semibold transition-all border", momoProvider === id ? "border-gold-400/60 bg-gold-400/10 text-gold-400" : "border-white/10 text-slate-400 hover:border-white/20")}>
                            {label}
                          </button>
                        ))}
                      </div>
                    </div>
                    <input type="tel" placeholder="Mobile number (e.g. 0244123456)" className="input-field" />
                  </div>
                )}

                {payMethod === "card" && (
                  <div className="space-y-3">
                    <input type="text" placeholder="Card number" className="input-field" />
                    <div className="grid grid-cols-2 gap-3">
                      <input type="text" placeholder="MM / YY" className="input-field" />
                      <input type="text" placeholder="CVV" className="input-field" />
                    </div>
                    <input type="text" placeholder="Cardholder name" className="input-field" />
                  </div>
                )}

                {payMethod === "bank" && (
                  <div className="glass rounded-xl p-4 text-sm text-slate-300 space-y-2">
                    <p><span className="text-slate-400">Bank:</span> GCB Bank Ltd</p>
                    <p><span className="text-slate-400">Account:</span> 1234567890</p>
                    <p><span className="text-slate-400">Branch:</span> Accra Main</p>
                    <p><span className="text-slate-400">Reference:</span> PTR-{property.id.slice(0, 8).toUpperCase()}</p>
                  </div>
                )}

                <div className="glass rounded-xl p-4">
                  <div className="flex justify-between text-sm mb-2"><span className="text-slate-400">Property Price</span><span className="text-white font-semibold">{priceLabel}</span></div>
                  {property.listing_type === "rent" && <div className="flex justify-between text-sm mb-2"><span className="text-slate-400">Duration</span><span className="text-white">{leaseDuration} month{Number(leaseDuration) > 1 ? "s" : ""}</span></div>}
                  <div className="flex justify-between text-sm mb-2"><span className="text-slate-400">Service Fee (2%)</span><span className="text-white">₵{(property.price * 0.02).toLocaleString()}</span></div>
                  <div className="border-t border-white/10 pt-2 mt-2 flex justify-between"><span className="text-white font-semibold">Total</span><span className="text-gold-400 font-bold">₵{(property.price * 1.02).toLocaleString()}</span></div>
                </div>
              </div>
            )}

            {contractStep === "sign" && (
              <div className="space-y-4">
                <div className="glass rounded-xl p-5 text-sm text-slate-300 space-y-3">
                  <div className="flex items-center gap-2 mb-3"><FileText className="w-5 h-5 text-gold-400" /><span className="text-white font-semibold">Digital {property.listing_type === "sale" ? "Purchase" : "Lease"} Agreement</span></div>
                  <p>This agreement is between the buyer and the property owner for the {property.listing_type === "sale" ? "purchase" : "rental"} of:</p>
                  <p className="font-semibold text-white">{property.title}</p>
                  <p>{property.address || property.location}, Ghana</p>
                  {property.listing_type === "rent" && <p>Lease duration: {leaseDuration} months starting from the date of signing.</p>}
                  <p className="text-xs text-slate-400 mt-4">By signing below, you agree to the ProTech Realty terms and conditions and confirm all payment details.</p>
                </div>
                <div>
                  <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2 block flex items-center gap-2"><PenLine className="w-3.5 h-3.5" /> Your Signature (type your full name)</label>
                  <input type="text" placeholder="e.g. Kwame Asante" className="input-field" />
                </div>
              </div>
            )}

            {contractStep === "done" && (
              <div className="text-center py-6">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-4">
                  <Check className="w-8 h-8 text-emerald-400" />
                </div>
                <h3 className="text-white font-bold text-xl mb-2">Transaction Complete!</h3>
                <p className="text-slate-400 text-sm mb-6">Your documents and receipt have been sent to your email. You can view them in your dashboard.</p>
                <Link href="/dashboard" className="btn-primary justify-center">Go to Dashboard</Link>
              </div>
            )}

            {contractStep !== "done" && (
              <button id="proceed-payment-btn" onClick={handlePayment} className="btn-primary w-full justify-center py-3 mt-4">
                {contractStep === "payment" ? "Proceed to Sign" : "Sign & Confirm"}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
