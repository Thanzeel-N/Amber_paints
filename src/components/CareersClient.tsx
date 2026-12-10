"use client";

import { useState } from "react";
import { Briefcase, CheckCircle2, MapPin, X } from "lucide-react";
import { CAREER_OPENINGS, type CareerOpening } from "@/data/company";

const DEPARTMENTS = [
  "All",
  "R&D & Quality",
  "Sales & Distribution",
  "Colour Studio",
  "Manufacturing",
] as const;

export function CareersClient() {
  const [department, setDepartment] = useState<string>("All");
  const [selectedRole, setSelectedRole] = useState<CareerOpening | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [submittedRole, setSubmittedRole] = useState<string | null>(null);

  const roles =
    department === "All"
      ? CAREER_OPENINGS
      : CAREER_OPENINGS.filter((r) => r.department === department);

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes("@") || phone.trim().length < 7) {
      setError("Please enter your full name, valid email address, and phone number.");
      return;
    }
    setError("");
    setSubmittedRole(selectedRole?.title ?? "General Application");
    setSelectedRole(null);
    setName("");
    setEmail("");
    setPhone("");
    setNote("");
  };

  return (
    <div className="space-y-8">
      {submittedRole && (
        <div
          role="status"
          className="flex items-start justify-between gap-4 border border-emerald-400 bg-emerald-50 p-5 text-emerald-950"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
            <div>
              <p className="font-bold">Application received for {submittedRole}</p>
              <p className="mt-0.5 text-sm text-emerald-900">
                Our talent team in Palakkad will review your profile and reach out
                within 5 business days.
              </p>
            </div>
          </div>
          <button
            type="button"
            aria-label="Dismiss message"
            onClick={() => setSubmittedRole(null)}
            className="cursor-pointer p-1 hover:bg-emerald-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Department Filter */}
      <div className="flex flex-wrap gap-2">
        {DEPARTMENTS.map((dept) => (
          <button
            key={dept}
            type="button"
            onClick={() => setDepartment(dept)}
            className={`min-h-[40px] cursor-pointer px-4 font-mono text-xs font-semibold uppercase transition-colors ${
              department === dept
                ? "bg-foreground text-white"
                : "border border-border-subtle bg-surface text-foreground hover:bg-surface-muted"
            }`}
          >
            {dept}
          </button>
        ))}
      </div>

      {/* Role Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {roles.map((role) => (
          <div
            key={role.id}
            className="flex flex-col justify-between border border-border-subtle bg-surface p-6 sm:p-7"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="border border-amber-300 bg-accent-soft px-3 py-1 font-mono text-[11px] font-semibold text-accent-hover uppercase">
                  {role.department}
                </span>
                <span className="font-mono text-xs font-semibold text-primary">
                  {role.experience} · {role.type}
                </span>
              </div>

              <h2 className="mt-4 font-serif text-2xl font-semibold text-foreground">
                {role.title}
              </h2>
              <p className="mt-1.5 flex items-center gap-1.5 font-mono text-xs font-medium text-primary">
                <MapPin className="h-3.5 w-3.5 text-accent" />
                {role.location}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                {role.summary}
              </p>

              <ul className="mt-4 space-y-1.5 border-t border-border-subtle pt-4 text-xs text-ink-muted">
                {role.responsibilities.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => {
                setSelectedRole(role);
                setError("");
              }}
              className="mt-6 inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 bg-foreground px-5 font-mono text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-accent"
            >
              <Briefcase className="h-4 w-4" />
              Apply for This Role
            </button>
          </div>
        ))}
      </div>

      {/* Application Modal */}
      {selectedRole && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="apply-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/65 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-lg border border-border-subtle bg-surface p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
                  Apply Now
                </p>
                <h3 id="apply-modal-title" className="mt-1 font-serif text-2xl font-semibold text-foreground">
                  {selectedRole.title}
                </h3>
                <p className="font-mono text-xs text-primary">{selectedRole.location}</p>
              </div>
              <button
                type="button"
                aria-label="Close application form"
                onClick={() => setSelectedRole(null)}
                className="flex h-10 w-10 cursor-pointer items-center justify-center border border-border-subtle hover:bg-surface-muted"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleApply} className="mt-6 space-y-4">
              <div>
                <label htmlFor="app-name" className="block font-mono text-[11px] font-semibold text-foreground uppercase">
                  Full Name *
                </label>
                <input
                  id="app-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1 h-11 w-full border border-border-subtle bg-background px-3.5 text-sm focus:border-foreground focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="app-email" className="block font-mono text-[11px] font-semibold text-foreground uppercase">
                    Email *
                  </label>
                  <input
                    id="app-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1 h-11 w-full border border-border-subtle bg-background px-3.5 text-sm focus:border-foreground focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="app-phone" className="block font-mono text-[11px] font-semibold text-foreground uppercase">
                    Phone *
                  </label>
                  <input
                    id="app-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="mt-1 h-11 w-full border border-border-subtle bg-background px-3.5 text-sm focus:border-foreground focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="app-note" className="block font-mono text-[11px] font-semibold text-foreground uppercase">
                  Experience Summary / Portfolio Link
                </label>
                <textarea
                  id="app-note"
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Briefly share your background in coatings, sales, or colour design..."
                  className="mt-1 w-full border border-border-subtle bg-background p-3.5 text-sm focus:border-foreground focus:outline-none"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs font-semibold text-red-600">
                  {error}
                </p>
              )}

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedRole(null)}
                  className="min-h-[44px] cursor-pointer border border-border-subtle px-5 font-mono text-xs font-semibold text-foreground uppercase"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="min-h-[44px] cursor-pointer bg-foreground px-6 font-mono text-xs font-semibold tracking-wider text-white uppercase hover:bg-accent"
                >
                  Submit Application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
