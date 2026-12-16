import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/lib/data";
import { MaskReveal, FadeUp } from "@/components/reveal";
import { ProcessGrid, CtaSection, Marquee, MotionGallery, MarkSection } from "@/components/sections";

export const metadata: Metadata = {
  alternates: { canonical: "/services" },
  title: "Services",
  description:
    "Practical procurement support from BatuProcure — supplier sourcing, contract management, logistics, inventory, vendor relations and spend analytics.",
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      <div className="max-w-[1200px] mx-auto px-4 md:px-5">
        {/* Hero */}
        <section className="pt-40 md:pt-56 pb-16">
          <MaskReveal onLoad className="text-mono-xs text-muted mb-4">
            What we offer
          </MaskReveal>
          <h1 className="font-anton text-[clamp(3.5rem,14vw,13rem)] leading-[90%]">
            <MaskReveal onLoad delay={0.08}>Services</MaskReveal>
          </h1>
          <FadeUp onLoad delay={0.2} className="heading-hero max-w-lg mt-10">
            Practical procurement support, from finding suppliers to following up
            on delivery. Six service areas, one clear process.
          </FadeUp>
        </section>

        <Marquee />

        {/* Service list */}
        <section className="pb-20">
          {services.map((service, i) => (
            <FadeUp key={service.slug} delay={i * 0.03}>
              <article
                id={service.slug}
                className="border-t border-foreground/10 py-12 md:py-16 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 scroll-mt-28"
              >
                <div className="md:col-span-4">
                  <p className="font-bebas text-5xl opacity-20 mb-4">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h2 className="font-anton text-[clamp(2rem,5vw,3.5rem)] leading-[90%] uppercase">
                    {service.title}
                  </h2>
                  <p className="text-mono-xs text-muted mt-4">{service.tagline}</p>
                </div>
                <div className="md:col-span-8">
                  <p className="leading-relaxed text-lg mb-6 max-w-xl">{service.detail}</p>
                  <ul className="space-y-2 mb-8">
                    {service.points.map((point) => (
                      <li key={point} className="flex gap-3 text-base">
                        <span className="font-mono">+</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className="font-bebas text-xl hover:opacity-60 transition-opacity"
                  >
                    Get started →
                  </Link>
                </div>
              </article>
            </FadeUp>
          ))}
        </section>

        <MarkSection />

        <ProcessGrid />

        <MotionGallery />

        <CtaSection lines={["Not sure where", "to start?"]} label="Talk to us →" />
      </div>
    </div>
  );
}