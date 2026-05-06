import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(amount: number, currency = "GHS"): string {
  if (currency === "GHS") {
    return `₵${amount.toLocaleString("en-GH")}`;
  }
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
  }).format(amount);
}

export function formatPriceShort(amount: number): string {
  if (amount >= 1_000_000) return `₵${(amount / 1_000_000).toFixed(1)}M`;
  if (amount >= 1_000) return `₵${(amount / 1_000).toFixed(0)}K`;
  return `₵${amount}`;
}

export function getListingTypeLabel(type: string): string {
  const map: Record<string, string> = {
    sale: "For Sale",
    rent: "For Rent",
    "short-term": "Short Stay",
  };
  return map[type] ?? type;
}

export function getListingTypeBadgeColor(type: string): string {
  const map: Record<string, string> = {
    sale: "bg-gold-400 text-navy-900",
    rent: "bg-emerald-500 text-white",
    "short-term": "bg-purple-500 text-white",
  };
  return map[type] ?? "bg-gray-500 text-white";
}

export function getPriceScoreColor(score: number): string {
  if (score >= 85) return "text-emerald-400";
  if (score >= 65) return "text-gold-400";
  return "text-red-400";
}

export function getPriceScoreLabel(score: number): string {
  if (score >= 85) return "Excellent Deal";
  if (score >= 70) return "Fair Price";
  if (score >= 50) return "Above Market";
  return "Overpriced";
}

export function getRiskColor(level: string): string {
  const map: Record<string, string> = {
    low: "text-emerald-400",
    medium: "text-gold-400",
    high: "text-red-400",
  };
  return map[level] ?? "text-gray-400";
}

export function timeAgo(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  if (days === 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 30) return `${days} days ago`;
  if (days < 365) return `${Math.floor(days / 30)} months ago`;
  return `${Math.floor(days / 365)} years ago`;
}

export const GHANA_REGIONS = [
  "Greater Accra",
  "Ashanti",
  "Western",
  "Eastern",
  "Central",
  "Volta",
  "Northern",
  "Upper East",
  "Upper West",
  "Bono",
  "Ahafo",
  "Bono East",
  "North East",
  "Oti",
  "Savannah",
  "Western North",
];

export const ACCRA_LOCATIONS = [
  "Airport Residential",
  "East Legon",
  "Cantonments",
  "Labone",
  "Ridge",
  "Osu",
  "Adenta",
  "Tema",
  "Spintex",
  "Dansoman",
  "Achimota",
  "Kasoa",
  "Kokrobite",
  "Madina",
  "Legon",
];
