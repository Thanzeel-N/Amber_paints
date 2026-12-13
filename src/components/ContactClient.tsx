"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight, Mail, MessageCircle, Phone, X } from "lucide-react";
import { BRAND_INFO, getWhatsAppUrl } from "@/data/company";

export function ContactClient() {
  const params = useSearchParams();
  const tab = params.get("tab");
  const product = params.get("product")?.trim();
  const pack = params.get("pack")?.trim();
  const topic = product
    ? [product, pack].filter(Boolean).join(" · ")
    : tab === "dealer" ? "Dealership enquiry"
    : tab === "bulk" ? "Wholesale enquiry" : "";

  return <ContactOptions topic={topic} />;
}

export function ContactOptions({ topic = "" }: { topic?: string }) {
  const message = topic
    ? `Hello Amber Paints, I would like more information about ${topic}.`
    : "Hello Amber Paints, I have a question about your products.";
  const email = topic
    ? `mailto:${BRAND_INFO.email}?subject=${encodeURIComponent(topic)}&body=${encodeURIComponent(message)}`
    : `mailto:${BRAND_INFO.email}`;
  const channels = [
    { label: "Call us", text: BRAND_INFO.phone, href: BRAND_INFO.phoneHref, Icon: Phone },
    { label: "Email us", text: BRAND_INFO.email, href: email, Icon: Mail },
    { label: "WhatsApp", text: "Start a chat", href: getWhatsAppUrl(message), Icon: MessageCircle },
  ];

  return (
    <div className="mt-8">
      {topic && (
        <div className="mb-4 flex items-center justify-between gap-3 rounded-xl bg-accent-soft py-2 pr-2 pl-4 text-sm text-accent-hover">
          <span className="min-w-0 wrap-anywhere">{topic}</span>
          <Link href="/contact" aria-label="Clear enquiry topic" className="grid size-11 shrink-0 place-items-center rounded-full hover:bg-white">
            <X className="size-4" />
          </Link>
        </div>
      )}
      <ul className="divide-y divide-border-subtle border-y border-border-subtle">
        {channels.map(({ label, text, href, Icon }) => (
          <li key={label}>
            <a href={href} target={href.startsWith("https:") ? "_blank" : undefined} rel="noopener noreferrer"
              className="group flex items-center gap-3 py-5 sm:gap-5">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-accent-soft text-accent transition-colors group-hover:bg-accent group-hover:text-white sm:size-14">
                <Icon className="size-5 sm:size-6" strokeWidth={1.7} />
              </span>
              <span className="min-w-0">
                <span className="block text-sm text-primary">{label}</span>
                <span className="block font-serif text-lg font-medium tracking-tight wrap-anywhere group-hover:text-accent sm:text-2xl">{text}</span>
              </span>
              <ArrowUpRight className="ml-auto size-5 shrink-0 text-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
