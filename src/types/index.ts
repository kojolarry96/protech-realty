// ============================================================
// ProTech Realty — Shared TypeScript Types
// ============================================================

export type UserRole = "buyer" | "renter" | "landlord" | "agent" | "admin";
export type ListingType = "sale" | "rent" | "short-term";
export type PropertyType =
  | "apartment"
  | "house"
  | "villa"
  | "townhouse"
  | "commercial"
  | "land";
export type PropertyStatus = "active" | "pending" | "sold" | "rented" | "flagged";
export type TransactionStatus = "pending" | "completed" | "failed" | "refunded";
export type BookingStatus = "pending" | "confirmed" | "cancelled";
export type VerificationStatus = "unverified" | "pending" | "verified";

export interface User {
  id: string;
  email: string;
  full_name: string;
  phone?: string;
  avatar_url?: string;
  role: UserRole;
  created_at: string;
  is_verified: boolean;
}

export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  listing_type: ListingType;
  property_type: PropertyType;
  status: PropertyStatus;
  bedrooms: number;
  bathrooms: number;
  area_sqft: number;
  location: string;
  region: string;
  address: string;
  latitude?: number;
  longitude?: number;
  owner_id: string;
  agent_id?: string;
  ai_price_score?: number;
  ai_description?: string;
  fraud_score?: number;
  verification_status: VerificationStatus;
  images: PropertyImage[];
  amenities: string[];
  created_at: string;
  updated_at: string;
}

export interface PropertyImage {
  id: string;
  property_id: string;
  url: string;
  is_primary: boolean;
  order: number;
}

export interface Booking {
  id: string;
  property_id: string;
  user_id: string;
  viewing_date: string;
  viewing_time: string;
  status: BookingStatus;
  notes?: string;
  created_at: string;
  property?: Property;
}

export interface Transaction {
  id: string;
  property_id: string;
  buyer_id: string;
  seller_id: string;
  amount: number;
  currency: string;
  payment_method: "card" | "mobile_money" | "bank_transfer";
  momo_provider?: "mtn" | "vodafone" | "airteltigo";
  status: TransactionStatus;
  stripe_payment_intent_id?: string;
  lease_start?: string;
  lease_end?: string;
  created_at: string;
  property?: Property;
}

export interface Document {
  id: string;
  property_id?: string;
  user_id: string;
  name: string;
  url: string;
  type: "ownership" | "lease" | "id" | "other";
  created_at: string;
}

export interface SavedProperty {
  id: string;
  user_id: string;
  property_id: string;
  created_at: string;
  property?: Property;
}

export interface Review {
  id: string;
  property_id: string;
  user_id: string;
  rating: number;
  comment: string;
  created_at: string;
  user?: Pick<User, "full_name" | "avatar_url">;
}

// Search & Filter
export interface PropertyFilters {
  location?: string;
  region?: string;
  listing_type?: ListingType;
  property_type?: PropertyType;
  min_price?: number;
  max_price?: number;
  min_bedrooms?: number;
  max_bedrooms?: number;
  verified_only?: boolean;
  sort_by?: "price_asc" | "price_desc" | "newest" | "ai_score";
}

// AI
export interface AIPriceScore {
  score: number; // 0–100
  estimated_market_price: number;
  recommendation: string;
  factors: string[];
}

export interface AIFraudCheck {
  risk_level: "low" | "medium" | "high";
  risk_score: number; // 0–100
  flags: string[];
  recommendation: string;
}

// Dashboard stats
export interface DashboardStats {
  saved_count: number;
  listing_count: number;
  transaction_count: number;
  total_revenue?: number;
}
