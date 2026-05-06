import Link from "next/link";
import { Building2, Twitter, Linkedin, Instagram, Facebook, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-navy-950 border-t border-white/5">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-gold-400 to-gold-500 flex items-center justify-center">
                <Building2 className="w-5 h-5 text-navy-900" strokeWidth={2.5} />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-white font-inter font-bold text-lg tracking-tight">ProTech</span>
                <span className="text-gold-400 text-xs font-semibold tracking-widest -mt-0.5">REALTY</span>
              </div>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Ghana's premier AI-powered real estate platform. Verified listings, smart pricing, and secure payments — built for Africa's future.
            </p>
            {/* Social */}
            <div className="flex items-center gap-3">
              {[
                { icon: Twitter, href: "#", label: "Twitter" },
                { icon: Linkedin, href: "#", label: "LinkedIn" },
                { icon: Instagram, href: "#", label: "Instagram" },
                { icon: Facebook, href: "#", label: "Facebook" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg glass flex items-center justify-center text-slate-400 hover:text-gold-400 hover:border-gold-400/30 transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-sm tracking-wider uppercase mb-5">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { href: "/properties?type=sale", label: "Properties for Sale" },
                { href: "/properties?type=rent", label: "Properties for Rent" },
                { href: "/properties?type=short-term", label: "Short Stays" },
                { href: "/list-property", label: "List Your Property" },
                { href: "/dashboard", label: "My Dashboard" },
                { href: "/admin", label: "Admin Panel" },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-slate-400 hover:text-gold-400 text-sm transition-colors duration-200 flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-gold-400/40 group-hover:bg-gold-400 transition-colors" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Regions */}
          <div>
            <h3 className="text-white font-semibold text-sm tracking-wider uppercase mb-5">Top Locations</h3>
            <ul className="space-y-3">
              {[
                "East Legon, Accra",
                "Cantonments, Accra",
                "Airport Residential",
                "Osu, Accra",
                "Kumasi, Ashanti",
                "Takoradi, Western",
                "Tema, Greater Accra",
              ].map((location) => (
                <li key={location}>
                  <Link
                    href={`/properties?location=${encodeURIComponent(location)}`}
                    className="text-slate-400 hover:text-gold-400 text-sm transition-colors duration-200 flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-gold-400/40 group-hover:bg-gold-400 transition-colors" />
                    {location}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-sm tracking-wider uppercase mb-5">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold-400 mt-0.5 flex-shrink-0" />
                <span className="text-slate-400 text-sm">
                  1 Independence Avenue,<br />
                  Accra, Ghana
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <a href="tel:+233244000000" className="text-slate-400 hover:text-gold-400 text-sm transition-colors">
                  +233 244 000 000
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <a href="mailto:hello@protechrealty.gh" className="text-slate-400 hover:text-gold-400 text-sm transition-colors">
                  hello@protechrealty.gh
                </a>
              </li>
            </ul>

            {/* Mobile Money Badges */}
            <div className="mt-6">
              <p className="text-xs text-slate-500 mb-3 uppercase tracking-wider">We Accept</p>
              <div className="flex flex-wrap gap-2">
                {["MTN MoMo", "Vodafone Cash", "AirtelTigo"].map((name) => (
                  <span key={name} className="text-xs px-2.5 py-1 rounded-full glass text-slate-300 border border-white/10">
                    {name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} ProTech Realty. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((item) => (
              <Link key={item} href="#" className="text-slate-500 hover:text-slate-300 text-sm transition-colors">
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
