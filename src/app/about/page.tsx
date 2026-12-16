import type { Metadata } from "next";
import Image from "next/image";
import { whyItems } from "@/lib/data";
import { MaskReveal, FadeUp, ImageReveal } from "@/components/reveal";
import {
  SignalRail,
  ProcessGrid,
  SectorsGrid,
  CtaSection,
  Marquee,
  MotionGallery,
  MarkSection,
} from "@/components/sections";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "About",
  description:
    "BatuProcure is a Zambian-owned procurement and supply chain business based in Lusaka, helping organisations worldwide source suppliers, agree contracts and follow up on deliveries.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <div className="max-w-[1200px] mx-auto px-4 md:px-5">
        {/* Hero */}
        <section className="pt-40 md:pt-56 pb-16">
          <MaskReveal onLoad className="text-mono-xs text-muted mb-4">
            About BatuProcure
          </MaskReveal>
          <h1 className="font-anton text-[clamp(3.5rem,14vw,13rem)] leading-[90%]">
            <MaskReveal onLoad delay={0.08}>Who we are</MaskReveal>
          </h1>
        </section>

        {/* Intro */}
        <section className="pb-20 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-start">
          <div>
            <FadeUp>
              <h2 className="font-bebas text-3xl md:text-4xl mb-6">
                Procurement support for businesses.
              </h2>
              <p className="leading-relaxed max-w-md mb-4">
                BatuProcure is a Zambian-owned procurement and supply chain
                business based in Lusaka. We help organisations worldwide source
                suppliers, agree contracts and follow up on deliveries through a
                clear five-step cycle.
              </p>
              <p className="leading-relaxed max-w-md">
                From supplier sourcing to contract management and delivery
                follow-up, we tailor our support to your sector, location and the
                size of your purchase — so you always know what is happening and
                why.
              </p>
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

        {/* Brand mark statement */}
        <MarkSection />

        <Marquee />

        <SignalRail />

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

        <ProcessGrid />

        <SectorsGrid />

        <MotionGallery />

        <CtaSection lines={["Work with us."]} label="Start a conversation →" />
      </div>
    </div>
  );
}
