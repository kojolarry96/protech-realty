"use client";
import { useState } from "react";
import { MapPin, Mail, Phone, Clock, Send, Check, MessageSquare, Building2, Linkedin, Twitter } from "lucide-react";
import toast from "react-hot-toast";

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) { toast.error("Please fill in all required fields"); return; }
    await new Promise(r => setTimeout(r, 800));
    setSent(true);
    toast.success("Message sent! We'll get back to you within 24 hours.");
  }

  return (
    <div className="min-h-screen bg-navy-950 pt-20">
      {/* Header */}
      <div className="bg-gradient-to-b from-navy-900 to-navy-950 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gold-400 text-sm font-semibold tracking-widest uppercase mb-3">Get in Touch</p>
          <h1 className="text-white font-inter font-bold text-4xl sm:text-5xl mb-4">Contact Us</h1>
          <p className="text-slate-400 max-w-xl mx-auto">Have questions about a listing or need help with your account? Our team is here to help.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact info */}
          <div className="lg:col-span-2 space-y-6">
            {[
              { icon: MapPin, title: "Head Office", lines: ["1 Independence Avenue", "Accra, Ghana"], color: "text-gold-400", bg: "bg-gold-400/10" },
              { icon: Phone, title: "Phone", lines: ["+233 244 000 000", "+233 302 000 000"], color: "text-emerald-400", bg: "bg-emerald-500/10" },
              { icon: Mail, title: "Email", lines: ["hello@protechrealty.gh", "support@protechrealty.gh"], color: "text-blue-400", bg: "bg-blue-500/10" },
              { icon: Clock, title: "Office Hours", lines: ["Mon–Fri: 8am – 6pm", "Sat: 9am – 3pm"], color: "text-purple-400", bg: "bg-purple-500/10" },
            ].map(({ icon: Icon, title, lines, color, bg }) => (
              <div key={title} className="glass rounded-2xl p-5 flex gap-4">
                <div className={`w-11 h-11 rounded-xl ${bg} flex items-center justify-center flex-shrink-0`}>
                  <Icon className={`w-5 h-5 ${color}`} />
                </div>
                <div>
                  <p className="text-white font-semibold mb-1">{title}</p>
                  {lines.map(l => <p key={l} className="text-slate-400 text-sm">{l}</p>)}
                </div>
              </div>
            ))}

            <div className="glass rounded-2xl p-5">
              <p className="text-white font-semibold mb-3">Follow Us</p>
              <div className="flex gap-3">
                {[Twitter, Linkedin, Building2].map((Icon, i) => (
                  <a key={i} href="#" className="w-10 h-10 glass rounded-lg flex items-center justify-center text-slate-400 hover:text-gold-400 transition-all">
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div className="lg:col-span-3">
            <div className="glass rounded-2xl p-8">
              {sent ? (
                <div className="text-center py-10">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-4">
                    <Check className="w-8 h-8 text-emerald-400" />
                  </div>
                  <h2 className="text-white font-bold text-xl mb-2">Message Sent!</h2>
                  <p className="text-slate-400">We'll get back to you at <span className="text-gold-400">{form.email}</span> within 24 hours.</p>
                  <button onClick={() => setSent(false)} className="btn-secondary mt-6">Send Another</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h2 className="text-white font-semibold text-xl mb-1">Send a Message</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2 block">Full Name *</label>
                      <input id="contact-name" type="text" placeholder="Your name" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className="input-field" />
                    </div>
                    <div>
                      <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2 block">Email *</label>
                      <input id="contact-email" type="email" placeholder="you@example.com" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} className="input-field" />
                    </div>
                  </div>
                  <div>
                    <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2 block">Subject</label>
                    <select value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))} className="input-field">
                      <option value="">Select a topic…</option>
                      <option value="property-inquiry">Property Inquiry</option>
                      <option value="list-property">List a Property</option>
                      <option value="payment">Payment Issue</option>
                      <option value="verification">Verification</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2 block">Message *</label>
                    <textarea id="contact-message" placeholder="How can we help you?" value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} rows={5} className="input-field resize-none" />
                  </div>
                  <button id="contact-submit" type="submit" className="btn-primary w-full justify-center py-3">
                    <Send className="w-4 h-4" /> Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
