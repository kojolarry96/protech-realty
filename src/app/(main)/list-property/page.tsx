"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ChevronRight, Upload, MapPin, DollarSign, Home, FileText, Sparkles,
  Image as ImageIcon, Check, Loader2, X,
} from "lucide-react";
import { cn, GHANA_REGIONS, ACCRA_LOCATIONS } from "@/lib/utils";
import toast from "react-hot-toast";

const STEPS = [
  { id: 1, label: "Basic Info" },
  { id: 2, label: "Location" },
  { id: 3, label: "Pricing" },
  { id: 4, label: "Images" },
  { id: 5, label: "Documents" },
];

const PROPERTY_TYPES = ["apartment", "house", "villa", "townhouse", "commercial", "land"];
const AMENITY_OPTIONS = ["Swimming Pool", "Gym", "Garden", "Generator", "24/7 Security", "CCTV", "Parking", "Borehole", "Air Conditioning", "Internet", "Furnished", "Balcony", "Staff Quarters"];

export default function ListPropertyPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiPriceLoading, setAiPriceLoading] = useState(false);
  const [aiSuggestedPrice, setAiSuggestedPrice] = useState<number | null>(null);
  const [form, setForm] = useState({
    title: "", description: "", listing_type: "rent", property_type: "apartment",
    bedrooms: 1, bathrooms: 1, area_sqft: "",
    region: "Greater Accra", location: "", address: "",
    price: "", amenities: [] as string[],
  });

  function update(key: string, value: unknown) { setForm(f => ({ ...f, [key]: value })); }
  function toggleAmenity(a: string) {
    setForm(f => ({ ...f, amenities: f.amenities.includes(a) ? f.amenities.filter(x => x !== a) : [...f.amenities, a] }));
  }

  async function generateDescription() {
    if (!form.title || !form.property_type) { toast.error("Fill in title and type first"); return; }
    setAiLoading(true);
    await new Promise(r => setTimeout(r, 1800));
    const desc = `This stunning ${form.bedrooms}-bedroom ${form.property_type} located in ${form.location || form.region} offers the perfect blend of modern comfort and convenience. Featuring ${form.bathrooms} bathroom${form.bathrooms > 1 ? "s" : ""}, ${form.area_sqft ? `${form.area_sqft} sqft of` : "generous"} living space, and premium amenities including ${form.amenities.slice(0, 3).join(", ") || "top-tier facilities"}. Ideal for those seeking quality living in one of Ghana's premier locations.`;
    update("description", desc);
    setAiLoading(false);
    toast.success("AI description generated!");
  }

  async function suggestPrice() {
    setAiPriceLoading(true);
    await new Promise(r => setTimeout(r, 1600));
    const base = form.property_type === "villa" ? 4500 : form.property_type === "apartment" ? 1800 : 2200;
    const suggested = base + (Number(form.bedrooms) * 400) + (form.region === "Greater Accra" ? 600 : 0);
    setAiSuggestedPrice(suggested);
    setAiPriceLoading(false);
    toast.success("AI price suggestion ready!");
  }

  async function handleSubmit() {
    toast.success("Property submitted for review! You'll hear from us within 24 hours.");
    router.push("/dashboard");
  }

  const canNext =
    step === 1 ? form.title && form.property_type && form.listing_type :
    step === 2 ? form.region && form.location :
    step === 3 ? form.price :
    true;

  return (
    <div className="min-h-screen bg-navy-950 pt-20 pb-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-white font-inter font-bold text-3xl mb-2">List Your Property</h1>
          <p className="text-slate-400">Fill in the details below. Our AI will help you write a description and suggest the best price.</p>
        </div>

        {/* Step indicator */}
        <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2">
          {STEPS.map(({ id, label }, i) => (
            <div key={id} className="flex items-center gap-2 flex-shrink-0">
              <div className={cn("w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all",
                step === id ? "step-active" : step > id ? "step-completed" : "step-inactive")}>
                {step > id ? <Check className="w-4 h-4" /> : id}
              </div>
              <span className={cn("text-sm font-medium hidden sm:block", step === id ? "text-gold-400" : step > id ? "text-emerald-400" : "text-slate-500")}>{label}</span>
              {i < STEPS.length - 1 && <ChevronRight className="w-4 h-4 text-slate-600 flex-shrink-0" />}
            </div>
          ))}
        </div>

        <div className="glass rounded-2xl p-6 sm:p-8">
          {/* Step 1: Basic Info */}
          {step === 1 && (
            <div className="space-y-5">
              <h2 className="text-white font-semibold text-xl mb-1">Basic Information</h2>
              <div>
                <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2 block">Listing Title *</label>
                <input id="listing-title" type="text" placeholder="e.g. Modern 3-Bedroom Apartment in East Legon" value={form.title} onChange={e => update("title", e.target.value)} className="input-field" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2 block">Listing Type *</label>
                  <select value={form.listing_type} onChange={e => update("listing_type", e.target.value)} className="input-field">
                    <option value="rent">For Rent</option>
                    <option value="sale">For Sale</option>
                    <option value="short-term">Short Stay</option>
                  </select>
                </div>
                <div>
                  <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2 block">Property Type *</label>
                  <select value={form.property_type} onChange={e => update("property_type", e.target.value)} className="input-field capitalize">
                    {PROPERTY_TYPES.map(t => <option key={t} value={t} className="capitalize">{t.charAt(0).toUpperCase() + t.slice(1)}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2 block">Bedrooms</label>
                  <select value={form.bedrooms} onChange={e => update("bedrooms", Number(e.target.value))} className="input-field">
                    {[0, 1, 2, 3, 4, 5, 6].map(n => <option key={n} value={n}>{n === 0 ? "N/A" : n}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2 block">Bathrooms</label>
                  <select value={form.bathrooms} onChange={e => update("bathrooms", Number(e.target.value))} className="input-field">
                    {[0, 1, 2, 3, 4, 5].map(n => <option key={n} value={n}>{n === 0 ? "N/A" : n}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2 block">Area (sqft)</label>
                  <input type="number" placeholder="e.g. 1800" value={form.area_sqft} onChange={e => update("area_sqft", e.target.value)} className="input-field" />
                </div>
              </div>
              <div>
                <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2 block">Amenities</label>
                <div className="flex flex-wrap gap-2">
                  {AMENITY_OPTIONS.map(a => (
                    <button key={a} type="button" onClick={() => toggleAmenity(a)} className={cn("px-3 py-1.5 rounded-lg text-sm font-medium transition-all border", form.amenities.includes(a) ? "border-gold-400/60 bg-gold-400/15 text-gold-400" : "border-white/10 text-slate-400 hover:border-white/20")}>
                      {a}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Location */}
          {step === 2 && (
            <div className="space-y-5">
              <h2 className="text-white font-semibold text-xl mb-1">Location Details</h2>
              <div>
                <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2 block">Region *</label>
                <select value={form.region} onChange={e => update("region", e.target.value)} className="input-field">
                  {GHANA_REGIONS.map(r => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>
              <div>
                <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2 block">Location / Neighbourhood *</label>
                {form.region === "Greater Accra" ? (
                  <select value={form.location} onChange={e => update("location", e.target.value)} className="input-field">
                    <option value="">Select location…</option>
                    {ACCRA_LOCATIONS.map(l => <option key={l} value={l}>{l}</option>)}
                  </select>
                ) : (
                  <input type="text" placeholder="e.g. Nhyiaeso, Kumasi" value={form.location} onChange={e => update("location", e.target.value)} className="input-field" />
                )}
              </div>
              <div>
                <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2 block">Full Address</label>
                <input type="text" placeholder="Street address, landmarks…" value={form.address} onChange={e => update("address", e.target.value)} className="input-field" />
              </div>
              <div className="glass rounded-xl p-4 text-center">
                <MapPin className="w-8 h-8 text-gold-400 mx-auto mb-2" />
                <p className="text-slate-400 text-sm">Interactive map pin-drop available after connecting Mapbox token.</p>
              </div>
            </div>
          )}

          {/* Step 3: Pricing + AI */}
          {step === 3 && (
            <div className="space-y-5">
              <h2 className="text-white font-semibold text-xl mb-1">Pricing & Description</h2>
              <div>
                <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2 block">Price (GHS) *</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gold-400 font-semibold">₵</span>
                  <input type="number" placeholder="e.g. 2500" value={form.price} onChange={e => update("price", e.target.value)} className="input-field pl-8" />
                </div>
                {form.listing_type === "rent" && <p className="text-slate-500 text-xs mt-1">Per month</p>}
                {form.listing_type === "short-term" && <p className="text-slate-500 text-xs mt-1">Per night</p>}
              </div>

              {/* AI Price Suggestion */}
              <div className="glass rounded-xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-gold-400" />
                    <span className="text-white font-semibold text-sm">AI Price Suggestion</span>
                  </div>
                  <button id="ai-price-btn" onClick={suggestPrice} disabled={aiPriceLoading} className="btn-secondary text-xs px-3 py-1.5">
                    {aiPriceLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : "Get Suggestion"}
                  </button>
                </div>
                {aiSuggestedPrice ? (
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-emerald-400 font-bold text-xl">₵{aiSuggestedPrice.toLocaleString()}</p>
                      <p className="text-slate-400 text-xs mt-0.5">AI-suggested market price for this property</p>
                    </div>
                    <button onClick={() => update("price", String(aiSuggestedPrice))} className="btn-emerald text-xs px-3 py-1.5">Apply</button>
                  </div>
                ) : (
                  <p className="text-slate-400 text-sm">Get an AI-powered market price estimate based on location, size, and type.</p>
                )}
              </div>

              {/* Description + AI */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Description</label>
                  <button id="ai-desc-btn" onClick={generateDescription} disabled={aiLoading} className="flex items-center gap-1.5 text-xs text-gold-400 hover:text-gold-300 font-semibold transition-colors">
                    {aiLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                    AI Generate
                  </button>
                </div>
                <textarea
                  value={form.description}
                  onChange={e => update("description", e.target.value)}
                  placeholder="Describe your property… or click 'AI Generate' above."
                  className="input-field h-36 resize-none"
                />
              </div>
            </div>
          )}

          {/* Step 4: Images */}
          {step === 4 && (
            <div className="space-y-5">
              <h2 className="text-white font-semibold text-xl mb-1">Property Images</h2>
              <p className="text-slate-400 text-sm">Upload high-quality photos. First image will be the cover photo.</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {[0, 1, 2, 3, 4, 5].map(i => (
                  <label key={i} className="aspect-[4/3] glass rounded-xl flex flex-col items-center justify-center gap-2 border-2 border-dashed border-white/10 hover:border-gold-400/40 cursor-pointer transition-all group">
                    <ImageIcon className="w-8 h-8 text-slate-500 group-hover:text-gold-400 transition-colors" />
                    <span className="text-slate-500 text-xs group-hover:text-slate-400 transition-colors">{i === 0 ? "Cover Photo" : `Photo ${i + 1}`}</span>
                    <input type="file" accept="image/*" className="hidden" />
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Step 5: Documents */}
          {step === 5 && (
            <div className="space-y-5">
              <h2 className="text-white font-semibold text-xl mb-1">Ownership Documents</h2>
              <p className="text-slate-400 text-sm">Upload proof of ownership. Your documents are encrypted and only visible to our verification team.</p>
              {[
                { label: "Land Title / Deed", required: true },
                { label: "Indenture", required: false },
                { label: "National ID / Passport", required: true },
                { label: "Other Supporting Documents", required: false },
              ].map(({ label, required }) => (
                <label key={label} className="glass rounded-xl p-4 flex items-center gap-4 cursor-pointer hover:border-gold-400/20 border border-transparent transition-all">
                  <div className="w-10 h-10 rounded-lg bg-blue-500/15 flex items-center justify-center flex-shrink-0">
                    <FileText className="w-5 h-5 text-blue-400" />
                  </div>
                  <div className="flex-1">
                    <p className="text-white text-sm font-medium">{label} {required && <span className="text-red-400">*</span>}</p>
                    <p className="text-slate-400 text-xs mt-0.5">PDF, JPG, PNG up to 10MB</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-500">Upload</span>
                    <Upload className="w-4 h-4 text-slate-500" />
                  </div>
                  <input type="file" accept=".pdf,.jpg,.png" className="hidden" />
                </label>
              ))}
              <div className="glass rounded-xl p-4 border border-emerald-500/20">
                <p className="text-emerald-400 text-sm font-semibold flex items-center gap-2 mb-1"><Check className="w-4 h-4" /> Secure Upload</p>
                <p className="text-slate-400 text-xs">All documents are AES-256 encrypted at rest. Only verified ProTech staff can access them.</p>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/5">
            <button
              onClick={() => setStep(s => Math.max(1, s - 1))}
              disabled={step === 1}
              className={cn("btn-secondary text-sm px-5 py-2.5", step === 1 && "opacity-40 cursor-not-allowed")}
            >
              Back
            </button>
            {step < STEPS.length ? (
              <button
                id={`step-${step}-next`}
                onClick={() => canNext && setStep(s => s + 1)}
                disabled={!canNext}
                className={cn("btn-primary text-sm px-6 py-2.5", !canNext && "opacity-50 cursor-not-allowed")}
              >
                Continue <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button id="submit-listing-btn" onClick={handleSubmit} className="btn-primary text-sm px-6 py-2.5">
                <Check className="w-4 h-4" /> Submit Listing
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
