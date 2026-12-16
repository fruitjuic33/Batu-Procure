"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { brand, contactInfo, serviceOptions } from "@/lib/data";
import { MaskReveal, FadeUp } from "@/components/reveal";
import { FaqList } from "@/components/sections";

const inputClass =
  "w-full bg-transparent border border-foreground/20 px-4 py-3 font-mono text-base uppercase tracking-wide placeholder:text-muted focus:outline-none focus:border-foreground focus:bg-surface-light/60 transition-colors";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [copied, setCopied] = useState(false);
  const [opened, setOpened] = useState(false);
  const copiedTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const openedTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copiedTimer.current) clearTimeout(copiedTimer.current);
      if (openedTimer.current) clearTimeout(openedTimer.current);
    };
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const copyLocation = () => {
    navigator.clipboard?.writeText(contactInfo.address).catch(() => {});
    setCopied(true);
    if (copiedTimer.current) clearTimeout(copiedTimer.current);
    copiedTimer.current = setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      "Hi BatuProcure, I'd like to enquire about your services.",
      "",
      `Name: ${formData.name}`,
      `Company: ${formData.company}`,
      `Email: ${formData.email}`,
      formData.phone ? `Phone: ${formData.phone}` : "",
      `Service: ${formData.service}`,
      "",
      "Message:",
      formData.message,
    ].filter(Boolean);

    const url = `${contactInfo.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setOpened(true);
    if (openedTimer.current) clearTimeout(openedTimer.current);
    openedTimer.current = setTimeout(() => setOpened(false), 6000);
  };

  return (
    <div className="min-h-screen">
      <div className="max-w-[1200px] mx-auto px-4 md:px-5">
        <section className="pt-40 md:pt-56 pb-20 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div>
            <h1 className="font-anton text-[clamp(3.5rem,13vw,10rem)] leading-[90%]">
              <MaskReveal onLoad>
                Let&rsquo;s talk
              </MaskReveal>
            </h1>
            <FadeUp onLoad delay={0.12} className="heading-hero max-w-md mt-8">
              Tell us what you need to buy. We usually get back within one
              business day and arrange a conversation about your requirements.
            </FadeUp>
          </div>

          <div className="flex flex-col justify-end gap-10">
            <FadeUp onLoad delay={0.15} className="max-w-xs">
              <Image
                src={brand.clean}
                alt="BatuProcure wordmark"
                width={1640}
                height={945}
                sizes="320px"
                loading="eager"
                className="h-auto w-full"
              />
            </FadeUp>
            <div className="space-y-6">
              <div>
                <p className="text-mono-xs text-muted mb-2">Location</p>
                <p>{contactInfo.address}</p>
                <button
                  onClick={copyLocation}
                  className="text-mono-xs text-muted hover:text-foreground transition-colors mt-2"
                >
                  {copied ? "(copied)" : "copy location"}
                </button>
              </div>
              <div>
                <p className="text-mono-xs text-muted mb-2">Email</p>
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="hover:text-muted transition-colors"
                >
                  {contactInfo.email}
                </a>
              </div>
              <div>
                <p className="text-mono-xs text-muted mb-2">Phone</p>
                <a
                  href={contactInfo.phoneHref}
                  className="hover:text-muted transition-colors"
                >
                  {contactInfo.phone}
                </a>
              </div>
              <div>
                <p className="text-mono-xs text-muted mb-2">Business hours</p>
                <p>{contactInfo.hours}</p>
              </div>
              <div className="flex flex-wrap gap-6">
                <a
                  href={contactInfo.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bebas text-xl hover:opacity-60 transition-opacity"
                >
                  WhatsApp ↗
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Form */}
        <section className="border-t border-foreground/10 py-20">
          <FadeUp>
            <p className="text-mono-xs text-muted mb-8">Enquiry form</p>
          </FadeUp>
          <form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="text-mono-xs text-muted mb-2 block">
                  Full name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="Your name"
                  autoComplete="name"
                  className={inputClass}
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label htmlFor="company" className="text-mono-xs text-muted mb-2 block">
                  Company
                </label>
                <input
                  id="company"
                  name="company"
                  type="text"
                  required
                  placeholder="Company name"
                  autoComplete="organization"
                  className={inputClass}
                  value={formData.company}
                  onChange={handleChange}
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="email" className="text-mono-xs text-muted mb-2 block">
                  Email address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@company.com"
                  autoComplete="email"
                  className={inputClass}
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label htmlFor="phone" className="text-mono-xs text-muted mb-2 block">
                  Phone number
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="+260 9XX XXX XXX"
                  autoComplete="tel"
                  className={inputClass}
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>
            </div>
            <div>
              <label htmlFor="service" className="text-mono-xs text-muted mb-2 block">
                Service interested in
              </label>
              <div className="relative">
                <select
                  id="service"
                  name="service"
                  required
                  className={`${inputClass} appearance-none pr-10`}
                  value={formData.service}
                  onChange={handleChange}
                >
                  <option value="" className="bg-background">
                    Select a service...
                  </option>
                  {serviceOptions.map((option) => (
                    <option key={option} value={option} className="bg-background">
                      {option}
                    </option>
                  ))}
                </select>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 font-mono text-sm"
                >
                  ▼
                </span>
              </div>
            </div>
            <div>
              <label htmlFor="message" className="text-mono-xs text-muted mb-2 block">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                placeholder="Tell us about your procurement needs..."
                className={`${inputClass} resize-none`}
                value={formData.message}
                onChange={handleChange}
              />
            </div>
            <button
              type="submit"
              className="bg-foreground text-background font-anton text-xl uppercase px-8 py-4 hover:opacity-80 active:translate-y-px transition-all"
            >
              Send via WhatsApp
            </button>
            <p className="font-mono text-sm uppercase tracking-wide text-muted leading-relaxed">
              Submitting opens WhatsApp with your details pre-filled; nothing is
              sent until you press Send. See our{" "}
              <Link href="/legal/privacy-policy" className="underline hover:text-foreground">
                Privacy Policy
              </Link>
              .
            </p>
            <p className="font-mono text-sm uppercase tracking-wide text-muted">
              Prefer email?{" "}
              <a
                href={`mailto:${contactInfo.email}`}
                className="underline hover:text-foreground transition-colors"
              >
                {contactInfo.email} ↗
              </a>
            </p>
            {opened && (
              <p className="font-mono text-sm uppercase tracking-widest text-muted">
                ✓ WhatsApp opened — press Send in WhatsApp to deliver your message.
              </p>
            )}
          </form>
        </section>

        {/* FAQ */}
        <section className="border-t border-foreground/10 py-20">
          <p className="text-mono-xs text-muted mb-8">Questions, answered</p>
          <FaqList />
        </section>
      </div>
    </div>
  );
}