"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import PropertyCard from "@/components/properties/PropertyCard";
import { MOCK_PROPERTIES } from "@/lib/mock-data";
import { Property, PropertyFilters } from "@/types";
import { GHANA_REGIONS } from "@/lib/utils";
import {
  Search,
  SlidersHorizontal,
  LayoutGrid,
  List,
  ChevronDown,
  X,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { cn } from "@/lib/utils";

const PROPERTY_TYPES = ["apartment", "house", "villa", "townhouse", "commercial", "land"];
const LISTING_TYPES = [
  { value: "all", label: "All Types" },
  { value: "sale", label: "For Sale" },
  { value: "rent", label: "For Rent" },
  { value: "short-term", label: "Short Stay" },
];

export default function PropertiesPage() {
  const searchParams = useSearchParams();
  const [view, setView] = useState<"grid" | "list">("grid");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [filters, setFilters] = useState<PropertyFilters>({
    listing_type: (searchParams.get("listing_type") as any) || undefined,
    property_type: (searchParams.get("type") as any) || undefined,
    region: searchParams.get("region") || undefined,
    sort_by: "newest",
    verified_only: false,
  });
  const [searchText, setSearchText] = useState(searchParams.get("location") || "");
  const [priceRange, setPriceRange] = useState({ min: "", max: "" });
  const [bedrooms, setBedrooms] = useState("");

  const filteredProperties = MOCK_PROPERTIES.filter((p) => {
    if (searchText && !p.location.toLowerCase().includes(searchText.toLowerCase()) && !p.title.toLowerCase().includes(searchText.toLowerCase())) return false;
    if (filters.listing_type && p.listing_type !== filters.listing_type) return false;
    if (filters.property_type && p.property_type !== filters.property_type) return false;
    if (filters.region && p.region !== filters.region) return false;
    if (filters.verified_only && p.verification_status !== "verified") return false;
    if (priceRange.min && p.price < Number(priceRange.min)) return false;
    if (priceRange.max && p.price > Number(priceRange.max)) return false;
    if (bedrooms && p.bedrooms < Number(bedrooms)) return false;
    return true;
  }).sort((a, b) => {
    if (filters.sort_by === "price_asc") return a.price - b.price;
    if (filters.sort_by === "price_desc") return b.price - a.price;
    if (filters.sort_by === "ai_score") return (b.ai_price_score ?? 0) - (a.ai_price_score ?? 0);
    return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
  });

  function resetFilters() {
    setFilters({ sort_by: "newest", verified_only: false });
    setSearchText("");
    setPriceRange({ min: "", max: "" });
    setBedrooms("");
  }

  return (
    <div className="min-h-screen bg-navy-950 pt-20">
      {/* Header */}
      <div className="bg-gradient-to-b from-navy-900 to-navy-950 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-white font-inter font-bold text-4xl mb-2">
            Property Listings
          </h1>
          <p className="text-slate-400">{filteredProperties.length} properties found across Ghana</p>

          {/* Search bar */}
          <div className="mt-6 flex gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                id="property-search"
                type="text"
                placeholder="Search by location or title…"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                className="input-field pl-12"
              />
            </div>
            <button
              id="toggle-filters"
              onClick={() => setFiltersOpen(!filtersOpen)}
              className={cn("btn-secondary px-4 gap-2", filtersOpen && "border-gold-400/50 text-gold-400")}
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span className="hidden sm:inline">Filters</span>
            </button>
          </div>

          {/* Filters panel */}
          {filtersOpen && (
            <div className="mt-4 glass rounded-2xl p-5 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {/* Listing type */}
              <div>
                <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2 block">Listing Type</label>
                <select
                  value={filters.listing_type || ""}
                  onChange={(e) => setFilters(f => ({ ...f, listing_type: e.target.value as any || undefined }))}
                  className="input-field py-2.5 text-sm"
                >
                  <option value="">All Types</option>
                  <option value="sale">For Sale</option>
                  <option value="rent">For Rent</option>
                  <option value="short-term">Short Stay</option>
                </select>
              </div>

              {/* Property type */}
              <div>
                <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2 block">Property Type</label>
                <select
                  value={filters.property_type || ""}
                  onChange={(e) => setFilters(f => ({ ...f, property_type: e.target.value as any || undefined }))}
                  className="input-field py-2.5 text-sm capitalize"
                >
                  <option value="">All</option>
                  {PROPERTY_TYPES.map(t => <option key={t} value={t} className="capitalize">{t}</option>)}
                </select>
              </div>

              {/* Region */}
              <div>
                <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2 block">Region</label>
                <select
                  value={filters.region || ""}
                  onChange={(e) => setFilters(f => ({ ...f, region: e.target.value || undefined }))}
                  className="input-field py-2.5 text-sm"
                >
                  <option value="">All Regions</option>
                  {GHANA_REGIONS.map(r => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>

              {/* Bedrooms */}
              <div>
                <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2 block">Min Bedrooms</label>
                <select
                  value={bedrooms}
                  onChange={(e) => setBedrooms(e.target.value)}
                  className="input-field py-2.5 text-sm"
                >
                  <option value="">Any</option>
                  {[1, 2, 3, 4, 5].map(n => <option key={n} value={n}>{n}+</option>)}
                </select>
              </div>

              {/* Sort */}
              <div>
                <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2 block">Sort By</label>
                <select
                  value={filters.sort_by || "newest"}
                  onChange={(e) => setFilters(f => ({ ...f, sort_by: e.target.value as any }))}
                  className="input-field py-2.5 text-sm"
                >
                  <option value="newest">Newest</option>
                  <option value="price_asc">Price: Low to High</option>
                  <option value="price_desc">Price: High to Low</option>
                  <option value="ai_score">AI Score</option>
                </select>
              </div>

              {/* Price range */}
              <div className="col-span-2 md:col-span-2">
                <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2 block">Price Range (GHS)</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    placeholder="Min ₵"
                    value={priceRange.min}
                    onChange={(e) => setPriceRange(p => ({ ...p, min: e.target.value }))}
                    className="input-field py-2.5 text-sm"
                  />
                  <input
                    type="number"
                    placeholder="Max ₵"
                    value={priceRange.max}
                    onChange={(e) => setPriceRange(p => ({ ...p, max: e.target.value }))}
                    className="input-field py-2.5 text-sm"
                  />
                </div>
              </div>

              {/* Verified only */}
              <div className="flex items-end pb-1">
                <label className="flex items-center gap-3 cursor-pointer">
                  <div
                    onClick={() => setFilters(f => ({ ...f, verified_only: !f.verified_only }))}
                    className={cn(
                      "w-11 h-6 rounded-full relative transition-all cursor-pointer",
                      filters.verified_only ? "bg-emerald-500" : "bg-white/10"
                    )}
                  >
                    <span className={cn(
                      "absolute top-1 w-4 h-4 rounded-full bg-white transition-all",
                      filters.verified_only ? "left-6" : "left-1"
                    )} />
                  </div>
                  <div>
                    <p className="text-white text-sm font-medium flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Verified Only
                    </p>
                  </div>
                </label>
              </div>

              {/* Reset */}
              <div className="flex items-end">
                <button onClick={resetFilters} className="text-slate-400 hover:text-gold-400 text-sm flex items-center gap-1 transition-colors">
                  <X className="w-4 h-4" /> Reset
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Listing area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Toolbar */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <span className="text-slate-400 text-sm">
              <span className="text-white font-semibold">{filteredProperties.length}</span> results
            </span>
            {filters.verified_only && (
              <span className="badge-verified">
                <ShieldCheck className="w-3 h-3" /> Verified Only
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button
              id="grid-view-btn"
              onClick={() => setView("grid")}
              className={cn("p-2 rounded-lg transition-all", view === "grid" ? "bg-gold-400/20 text-gold-400" : "text-slate-400 hover:text-white")}
            >
              <LayoutGrid className="w-5 h-5" />
            </button>
            <button
              id="list-view-btn"
              onClick={() => setView("list")}
              className={cn("p-2 rounded-lg transition-all", view === "list" ? "bg-gold-400/20 text-gold-400" : "text-slate-400 hover:text-white")}
            >
              <List className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Results */}
        {filteredProperties.length === 0 ? (
          <div className="text-center py-24">
            <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4">
              <Search className="w-10 h-10 text-slate-500" />
            </div>
            <h3 className="text-white font-semibold text-xl mb-2">No properties found</h3>
            <p className="text-slate-400 mb-6">Try adjusting your filters or search term.</p>
            <button onClick={resetFilters} className="btn-secondary">Clear Filters</button>
          </div>
        ) : view === "grid" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredProperties.map((p) => (
              <PropertyCard key={p.id} property={p} view="grid" />
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredProperties.map((p) => (
              <PropertyCard key={p.id} property={p} view="list" />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
