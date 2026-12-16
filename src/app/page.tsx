import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { brand, services, whyItems } from "@/lib/data";
import { MaskReveal, FadeUp, ImageReveal } from "@/components/reveal";
import {
  SignalRail,
  ProcessGrid,
  SectorsGrid,
  FaqList,
  CtaSection,
  Marquee,
  MotionGallery,
} from "@/components/sections";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <div className="min-h-screen">
      <div className="max-w-[1200px] mx-auto px-4 md:px-5">
        {/* High-quality brand-led hero */}
        <section className="pt-32 md:pt-40 pb-16">
          <MaskReveal onLoad className="text-mono-xs text-muted mb-6">
            Procurement &amp; Supply Chain · Worldwide
          </MaskReveal>

          <h1 className="sr-only">
            BatuProcure — procurement and supply chain solutions for businesses worldwide
          </h1>

          <div className="max-w-[820px]">
            <Image
              src={brand.hero}
              alt="BatuProcure wordmark"
              width={1640}
              height={945}
              preload
              sizes="(max-width: 1200px) 100vw, 820px"
              className="h-auto w-full"
            />
          </div>

          <FadeUp onLoad delay={0.2} className="heading-hero max-w-xl mt-8">
            We help businesses worldwide find suppliers, agree contracts and keep
            deliveries on track — through a clear five-step procurement cycle.
          </FadeUp>
          <FadeUp onLoad delay={0.28} className="text-mono-xs text-muted mt-3">
            Zambian-owned · Based in Lusaka · Working worldwide
          </FadeUp>
          <FadeUp onLoad delay={0.34} className="flex flex-wrap gap-6 mt-10">
            <Link
              href="/services"
              className="bg-foreground text-background font-anton text-xl md:text-2xl uppercase px-8 py-4 hover:opacity-80 active:translate-y-px transition-all"
            >
              Explore services
            </Link>
            <Link
              href="/contact"
              className="border border-foreground/20 font-anton text-xl md:text-2xl uppercase px-8 py-4 hover:border-foreground active:translate-y-px transition-all"
            >
              Get started today
            </Link>
          </FadeUp>
        </section>

        <Marquee />

        <SignalRail />

        {/* Services */}
        <section className="border-t border-foreground/10 py-20">
          <FadeUp>
            <p className="text-mono-xs text-muted mb-8">What we offer</p>
          </FadeUp>
          <FadeUp>
            <h2 className="font-anton text-[clamp(2.5rem,8vw,6rem)] leading-[90%] uppercase max-w-3xl mb-12">
              Our core services
            </h2>
          </FadeUp>
          {services.map((service, i) => (
            <FadeUp key={service.slug} delay={i * 0.03}>
              <details className="group border-b border-foreground/10">
                <summary className="flex items-center justify-between py-8 cursor-pointer list-none">
                  <span className="font-anton text-[clamp(2rem,6vw,5rem)] leading-[90%] uppercase pr-6 transition-colors group-hover:text-accent">
                    {service.title}
                  </span>
                  <span className="font-anton text-[clamp(1.75rem,4vw,3.5rem)] leading-[90%] uppercase opacity-40 transition-transform duration-300 group-open:-translate-y-2">
                    +
                  </span>
                </summary>
                <div className="pb-8 max-w-xl">
                  <p className="leading-relaxed mb-4">{service.description}</p>
                  <Link
                    href={`/services#${service.slug}`}
                    className="font-bebas text-xl hover:opacity-60 transition-opacity"
                  >
                    Learn more →
                  </Link>
                </div>
              </details>
            </FadeUp>
          ))}
        </section>

        {/* About teaser */}
        <section className="border-t border-foreground/10 py-20 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
          <div>
            <FadeUp>
              <p className="text-mono-xs text-muted mb-8">About BatuProcure</p>
            </FadeUp>
            <FadeUp>
              <h2 className="font-anton text-[clamp(2.5rem,7vw,5rem)] leading-[90%] uppercase mb-6">
                Procurement support for businesses.
              </h2>
            </FadeUp>
            <FadeUp delay={0.08}>
              <p className="leading-relaxed max-w-md mb-4">
                BatuProcure is a Zambian-owned procurement and supply chain
                business based in Lusaka. We help organisations worldwide source
                suppliers, agree contracts and follow up on deliveries through a
                clear five-step cycle.
              </p>
              <p className="leading-relaxed max-w-md mb-8">
                From supplier sourcing to contract management and delivery
                follow-up, we tailor our support to your sector, location and the
                size of your purchase.
              </p>
              <Link href="/about" className="font-bebas text-xl hover:opacity-60 transition-opacity">
                More about us →
              </Link>
            </FadeUp>
          </div>
          <ImageReveal ratio="4/5">
            <Image
              src="/images/sectors/about.webp"
              alt="A warehouse aisle stacked with palletised stock"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </ImageReveal>
        </section>

        <ProcessGrid />

        {/* Why */}
        <section className="border-t border-foreground/10 py-20">
          <FadeUp>
            <p className="text-mono-xs text-muted mb-8">Why BatuProcure</p>
          </FadeUp>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-12">
            {whyItems.map((item, i) => (
              <FadeUp key={item.title} delay={i * 0.05}>
                <h3 className="font-bebas text-3xl md:text-4xl mb-4">{item.title}</h3>
                <p className="leading-relaxed max-w-md text-muted">{item.description}</p>
              </FadeUp>
            ))}
          </div>
        </section>

        <SectorsGrid />

        <MotionGallery />

        {/* FAQ */}
        <section className="border-t border-foreground/10 py-20">
          <FadeUp>
            <p className="text-mono-xs text-muted mb-8">Questions, answered</p>
          </FadeUp>
          <FaqList />
        </section>

        <CtaSection
          lines={["Start your", "procurement journey."]}
          label="Tell us what you need →"
        />
      </div>
    </div>
  );
}
