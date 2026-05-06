"use client";

import Image from "next/image";
import Link from "next/link";
import { Property } from "@/types";
import {
  MapPin,
  Bed,
  Bath,
  Square,
  ShieldCheck,
  Clock,
  Heart,
  TrendingUp,
  AlertTriangle,
} from "lucide-react";
import { cn, formatPrice, formatPriceShort, getListingTypeLabel, getListingTypeBadgeColor, getPriceScoreColor, getPriceScoreLabel } from "@/lib/utils";
import { useState } from "react";

interface PropertyCardProps {
  property: Property;
  view?: "grid" | "list";
}

export default function PropertyCard({ property, view = "grid" }: PropertyCardProps) {
  const [saved, setSaved] = useState(false);
  const primaryImage = property.images?.find((i) => i.is_primary) ?? property.images?.[0];

  const priceLabel =
    property.listing_type === "rent"
      ? `${formatPrice(property.price)}/mo`
      : property.listing_type === "short-term"
      ? `${formatPrice(property.price)}/night`
      : formatPrice(property.price);

  if (view === "list") {
    return (
      <Link href={`/properties/${property.id}`}>
        <div className="property-card rounded-2xl overflow-hidden flex gap-0 hover:cursor-pointer">
          {/* Image */}
          <div className="relative w-72 flex-shrink-0 overflow-hidden">
            <Image
              src={primaryImage?.url ?? "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600"}
              alt={property.title}
              fill
              className="object-cover transition-transform duration-500 hover:scale-105"
              sizes="288px"
            />
            <div className={cn("absolute top-3 left-3 text-xs font-bold px-2.5 py-1 rounded-full", getListingTypeBadgeColor(property.listing_type))}>
              {getListingTypeLabel(property.listing_type)}
            </div>
          </div>
          {/* Info */}
          <div className="flex-1 p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-white font-semibold text-lg leading-snug line-clamp-2 pr-4">{property.title}</h3>
                <button
                  onClick={(e) => { e.preventDefault(); setSaved(!saved); }}
                  className="p-2 rounded-full glass hover:bg-red-500/10 transition-all flex-shrink-0"
                >
                  <Heart className={cn("w-4 h-4", saved ? "fill-red-500 text-red-500" : "text-slate-400")} />
                </button>
              </div>
              <p className="flex items-center gap-1.5 text-slate-400 text-sm mb-3">
                <MapPin className="w-3.5 h-3.5 text-gold-400" />
                {property.location}, {property.region}
              </p>
              <p className="text-slate-400 text-sm line-clamp-2">{property.description}</p>
            </div>
            <div className="flex items-end justify-between mt-4">
              <div className="flex items-center gap-4 text-slate-400 text-sm">
                {property.bedrooms > 0 && (
                  <span className="flex items-center gap-1.5"><Bed className="w-4 h-4 text-gold-400/70" />{property.bedrooms}</span>
                )}
                {property.bathrooms > 0 && (
                  <span className="flex items-center gap-1.5"><Bath className="w-4 h-4 text-gold-400/70" />{property.bathrooms}</span>
                )}
                <span className="flex items-center gap-1.5"><Square className="w-4 h-4 text-gold-400/70" />{property.area_sqft?.toLocaleString()} sqft</span>
              </div>
              <div className="text-right">
                <div className="text-gold-400 font-bold text-xl">{priceLabel}</div>
                {property.verification_status === "verified" && (
                  <div className="badge-verified mt-1"><ShieldCheck className="w-3 h-3" /> Verified</div>
                )}
              </div>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/properties/${property.id}`}>
      <div className="property-card rounded-2xl overflow-hidden group hover:cursor-pointer h-full flex flex-col">
        {/* Image */}
        <div className="relative h-52 overflow-hidden">
          <Image
            src={primaryImage?.url ?? "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600"}
            alt={property.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 to-transparent" />

          {/* Type badge */}
          <div className="absolute top-3 left-3 flex items-center gap-2">
            <span className={cn("text-xs font-bold px-2.5 py-1 rounded-full", getListingTypeBadgeColor(property.listing_type))}>
              {getListingTypeLabel(property.listing_type)}
            </span>
            {property.verification_status === "verified" && (
              <span className="badge-verified"><ShieldCheck className="w-3 h-3" /> Verified</span>
            )}
            {property.verification_status === "pending" && (
              <span className="badge-pending"><Clock className="w-3 h-3" /> Pending</span>
            )}
          </div>

          {/* Save button */}
          <button
            id={`save-${property.id}`}
            onClick={(e) => { e.preventDefault(); setSaved(!saved); }}
            className="absolute top-3 right-3 p-2 rounded-full glass hover:bg-red-500/20 transition-all"
          >
            <Heart className={cn("w-4 h-4", saved ? "fill-red-500 text-red-500" : "text-white")} />
          </button>

          {/* AI Score badge */}
          {property.ai_price_score && (
            <div className="absolute bottom-3 right-3">
              <div className={cn(
                "flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold glass-dark",
                getPriceScoreColor(property.ai_price_score)
              )}>
                <TrendingUp className="w-3 h-3" />
                AI {property.ai_price_score}
              </div>
            </div>
          )}

          {/* Fraud flag */}
          {property.fraud_score && property.fraud_score > 15 && (
            <div className="absolute bottom-3 left-3">
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold glass-dark text-red-400">
                <AlertTriangle className="w-3 h-3" />
                Review
              </div>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5 flex-1 flex flex-col">
          {/* Price */}
          <div className="flex items-start justify-between mb-3">
            <div>
              <div className="text-gold-400 font-bold text-xl leading-tight">{priceLabel}</div>
              {property.ai_price_score && (
                <div className={cn("text-xs font-medium mt-0.5", getPriceScoreColor(property.ai_price_score))}>
                  {getPriceScoreLabel(property.ai_price_score)}
                </div>
              )}
            </div>
          </div>

          {/* Title */}
          <h3 className="text-white font-semibold text-base leading-snug mb-2 line-clamp-2 group-hover:text-gold-400 transition-colors">
            {property.title}
          </h3>

          {/* Location */}
          <p className="flex items-center gap-1.5 text-slate-400 text-sm mb-4">
            <MapPin className="w-3.5 h-3.5 text-gold-400 flex-shrink-0" />
            <span className="truncate">{property.location}, {property.region}</span>
          </p>

          {/* Stats */}
          <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between text-slate-400 text-sm">
            <div className="flex items-center gap-3">
              {property.bedrooms > 0 && (
                <span className="flex items-center gap-1.5">
                  <Bed className="w-4 h-4 text-gold-400/60" />
                  <span>{property.bedrooms}</span>
                </span>
              )}
              {property.bathrooms > 0 && (
                <span className="flex items-center gap-1.5">
                  <Bath className="w-4 h-4 text-gold-400/60" />
                  <span>{property.bathrooms}</span>
                </span>
              )}
              {property.area_sqft && (
                <span className="flex items-center gap-1.5">
                  <Square className="w-4 h-4 text-gold-400/60" />
                  <span>{property.area_sqft.toLocaleString()}</span>
                </span>
              )}
            </div>
            <span className="capitalize text-xs bg-white/5 px-2 py-0.5 rounded-full">
              {property.property_type}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
