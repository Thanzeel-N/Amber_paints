"use client";

import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone, Search } from "lucide-react";
import { BRAND_INFO, DEALER_LOCATIONS, getWhatsAppUrl } from "@/data/company";

type TabType = "support" | "dealer" | "bulk";

export function ContactClient() {
  const searchParams = useSearchParams();
  const rawTabParam = searchParams.get("tab");
  const urlTab: TabType =
    rawTabParam && ["support", "dealer", "bulk"].includes(rawTabParam)
      ? (rawTabParam as TabType)
      : "support";
  const prefilledProduct = searchParams.get("product") || "";
  const prefilledPack = searchParams.get("pack") || "";

  const [tabOverride, setTabOverride] = useState<{
    forParam: string | null;
    tab: TabType;
  } | null>(null);
  const tab =
    tabOverride && tabOverride.forParam === rawTabParam
      ? tabOverride.tab
      : urlTab;
  const setTab = (nextTab: TabType) => {
    setTabOverride({ forParam: rawTabParam, tab: nextTab });
  };

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [subject, setSubject] = useState(
    prefilledProduct
      ? `${prefilledProduct}${prefilledPack ? ` (${prefilledPack})` : ""}`
      : ""
  );
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [dealerQuery, setDealerQuery] = useState("");

  const filteredDealers = useMemo(() => {
    const q = dealerQuery.trim().toLowerCase();
    if (!q) return DEALER_LOCATIONS;
    return DEALER_LOCATIONS.filter(
      (d) =>
        d.city.toLowerCase().includes(q) ||
        d.state.toLowerCase().includes(q) ||
        d.name.toLowerCase().includes(q)
    );
  }, [dealerQuery]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || phone.trim().length < 7 || !email.includes("@")) {
      setError("Please enter your full name, valid phone number, and email address.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  return (
    <div className="space-y-14">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Enquiry Form */}
        <div className="border border-border-subtle bg-surface p-6 sm:p-8 lg:col-span-7">
          {/* Tabs */}
          <div className="grid grid-cols-1 border border-border-subtle bg-background p-1 sm:grid-cols-3">
            {[
              { id: "support", label: "Homeowner / Product" },
              { id: "dealer", label: "Become a Dealer" },
              { id: "bulk", label: "Builder / Bulk Quote" },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setTab(item.id as TabType);
                  setSubmitted(false);
                }}
                className={`min-h-[42px] cursor-pointer px-3 font-mono text-xs font-semibold uppercase transition-colors ${
                  tab === item.id
                    ? "bg-foreground text-white"
                    : "text-ink-muted hover:text-foreground"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {submitted ? (
            <div role="status" className="mt-8 border border-emerald-400 bg-emerald-50 p-6 text-emerald-950">
              <CheckCircle2 className="h-7 w-7 text-emerald-700" />
              <h2 className="mt-3 font-serif text-2xl font-semibold">Enquiry submitted</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-emerald-900">
                Thank you, {name}. Our{" "}
                {tab === "dealer"
                  ? "Regional Dealership Desk"
                  : tab === "bulk"
                  ? "Project Technical Team"
                  : "Customer Care Team"}{" "}
                will contact you at {phone} within 1 business day.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setMessage("");
                }}
                className="mt-5 inline-flex min-h-[42px] cursor-pointer items-center bg-emerald-900 px-5 font-mono text-xs font-semibold tracking-wider text-white uppercase"
              >
                Send Another Enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="c-name" className="block font-mono text-[11px] font-semibold text-foreground uppercase">
                    Full Name *
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rajesh Nair"
                    className="mt-1 h-11 w-full border border-border-subtle bg-background px-3.5 text-sm focus:border-foreground focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="c-phone" className="block font-mono text-[11px] font-semibold text-foreground uppercase">
                    Mobile / Phone *
                  </label>
                  <input
                    id="c-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98..."
                    className="mt-1 h-11 w-full border border-border-subtle bg-background px-3.5 text-sm focus:border-foreground focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="c-email" className="block font-mono text-[11px] font-semibold text-foreground uppercase">
                    Email Address *
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="mt-1 h-11 w-full border border-border-subtle bg-background px-3.5 text-sm focus:border-foreground focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="c-city" className="block font-mono text-[11px] font-semibold text-foreground uppercase">
                    City / District
                  </label>
                  <input
                    id="c-city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Kochi, Palakkad, Bengaluru"
                    className="mt-1 h-11 w-full border border-border-subtle bg-background px-3.5 text-sm focus:border-foreground focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="c-subject" className="block font-mono text-[11px] font-semibold text-foreground uppercase">
                  {tab === "dealer"
                    ? "Store / Business Name & Current Turnover Tier"
                    : tab === "bulk"
                    ? "Project Name & Approximate Area (sq.ft)"
                    : "Product or Shade Interest"}
                </label>
                <input
                  id="c-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder={
                    tab === "dealer"
                      ? "Store name & city..."
                      : "e.g. Amber WeatherGuard Max, Sunlit Resin AMB-101"
                  }
                  className="mt-1 h-11 w-full border border-border-subtle bg-background px-3.5 text-sm focus:border-foreground focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="c-msg" className="block font-mono text-[11px] font-semibold text-foreground uppercase">
                  Message / Requirements
                </label>
                <textarea
                  id="c-msg"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share wall conditions, shade preferences, or dealership details..."
                  className="mt-1 w-full border border-border-subtle bg-background p-3.5 text-sm focus:border-foreground focus:outline-none"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs font-semibold text-red-600">
                  {error}
                </p>
              )}

              <div className="flex flex-wrap gap-3">
                <button
                  type="submit"
                  className="inline-flex min-h-[48px] flex-1 cursor-pointer items-center justify-center rounded-full bg-foreground px-6 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-accent sm:flex-none"
                >
                  {tab === "dealer"
                    ? "Submit Dealership Application"
                    : tab === "bulk"
                    ? "Request Project Quote"
                    : "Send Product Enquiry"}
                </button>
                <a
                  href={getWhatsAppUrl(
                    [
                      `Hello Amber Paints! (${tab === "dealer" ? "Dealership Enquiry" : tab === "bulk" ? "Bulk Project Quote" : "Product Enquiry"})`,
                      name ? `Name: ${name}` : "",
                      city ? `City: ${city}` : "",
                      subject ? `Interest: ${subject}` : "",
                      message ? `Notes: ${message}` : "",
                    ]
                      .filter(Boolean)
                      .join("\n")
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-[#15803D] px-6 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#166534] sm:flex-none"
                >
                  <MessageCircle className="h-4 w-4" />
                  Send via WhatsApp
                </a>
              </div>
            </form>
          )}
        </div>

        {/* Right Plant & Direct Desk */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-xl border border-amber-300/70 bg-surface p-6 sm:p-8">
            <p className="text-xs font-semibold tracking-wider text-accent uppercase">
              Instant WhatsApp Desk
            </p>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-foreground">
              Order &amp; Pricing on WhatsApp
            </h2>
            <p className="mt-2 text-sm text-ink-muted">
              Message our sales desk directly for container pricing, shade suggestions,
              or dealership stock terms.
            </p>
            <a
              href={getWhatsAppUrl("Hello Amber Paints! I would like product pricing and dealer information.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#15803D] px-6 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#166534]"
            >
              <MessageCircle className="h-4 w-4" />
              Chat {BRAND_INFO.whatsappDisplay}
            </a>
          </div>

          <div className="rounded-xl border border-border-subtle bg-surface p-6 sm:p-8">
            <h2 className="font-serif text-3xl font-semibold text-foreground">
              Head Office &amp; Plants
            </h2>
            <ul className="mt-5 space-y-4 text-sm text-ink-muted">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <div>
                  <p className="font-bold text-foreground">Primary Plant &amp; R&amp;D</p>
                  <p>{BRAND_INFO.hqAddress}</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <div>
                  <p className="font-bold text-foreground">Secondary Blending Unit</p>
                  <p>{BRAND_INFO.plantSecondary}</p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-accent" />
                <span className="font-mono text-xs">
                  {BRAND_INFO.phone} · {BRAND_INFO.tollFree}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-accent" />
                <span>
                  {BRAND_INFO.supportEmail} · {BRAND_INFO.dealerEmail}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-4 w-4 shrink-0 text-accent" />
                <span>{BRAND_INFO.hours}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Authorized Dealer Network Search */}
      <section className="border border-border-subtle bg-surface p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-accent uppercase">
              680+ Retail Tinting Counters
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-foreground">
              Featured Authorized Dealer Studios
            </h2>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-primary" />
            <input
              type="search"
              value={dealerQuery}
              onChange={(e) => setDealerQuery(e.target.value)}
              placeholder="Filter by city or state..."
              aria-label="Filter dealers by city"
              className="h-11 w-full border border-border-subtle bg-background pr-4 pl-10 text-sm focus:border-foreground focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredDealers.map((dealer) => (
            <div
              key={dealer.id}
              className="border border-border-subtle bg-background p-5"
            >
              <p className="font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
                {dealer.city}, {dealer.state}
              </p>
              <h3 className="mt-1 font-serif text-xl font-semibold text-foreground">
                {dealer.name}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                {dealer.address}
              </p>
              <p className="mt-2 font-mono text-xs font-semibold text-foreground">
                {dealer.phone}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {dealer.services.map((srv) => (
                  <span
                    key={srv}
                    className="border border-border-subtle bg-surface px-2.5 py-0.5 font-mono text-[10px] font-medium text-ink-muted"
                  >
                    {srv}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
