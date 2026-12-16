import Link from "next/link";
import {
  processSteps,
  sectors,
  faqs,
  motionGallery,
  services,
} from "@/lib/data";
import { FadeUp, MaskReveal } from "@/components/reveal";
import { ParallaxImage } from "@/components/parallax-image";

const signals = [
  {
    id: "01",
    label: "Source",
    title: "Supplier signal, not noise.",
    detail: "Vetted shortlists built around your brief, budget and timeline.",
  },
  {
    id: "02",
    label: "Decide",
    title: "Every quote, one standard.",
    detail: "Price, quality and delivery compared side by side, every time.",
  },
  {
    id: "03",
    label: "Deliver",
    title: "Visible to the gate.",
    detail: "Follow-up from confirmation through receipt, with delays flagged early.",
  },
  {
    id: "04",
    label: "Learn",
    title: "Spend that makes sense.",
    detail: "Clear reporting that changes the next buying decision.",
  },
];

/** A calm, static view of the four stages we keep visible for every purchase. */
export function SignalRail() {
  return (
    <section className="border-t border-foreground/10 py-20">
      <FadeUp>
        <p className="text-mono-xs text-muted mb-8">What you can expect</p>
      </FadeUp>
      <FadeUp>
        <h2 className="font-anton text-[clamp(2.5rem,8vw,6rem)] leading-[90%] uppercase max-w-3xl mb-4">
          Every purchase, fully visible.
        </h2>
      </FadeUp>
      <FadeUp>
        <p className="leading-relaxed max-w-xl text-muted mb-12">
          No black boxes. Four connected stages keep sourcing, decisions,
          delivery and spend in one clear line of sight.
        </p>
      </FadeUp>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {signals.map((signal, i) => (
          <FadeUp key={signal.id} delay={i * 0.05}>
            <div className="group h-full border border-foreground/10 bg-surface-light p-6 hover:border-accent/50 transition-colors">
              <span className="block h-px w-10 bg-accent mb-6 transition-[width] duration-500 group-hover:w-16" />
              <p className="text-mono-xs text-muted mb-5">
                {signal.id} / {signal.label}
              </p>
              <h3 className="font-anton text-3xl md:text-4xl leading-[95%] mb-3">
                {signal.title}
              </h3>
              <p className="text-base leading-relaxed text-muted">
                {signal.detail}
              </p>
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}

export function Marquee() {
  const items = services.map((s) => s.title);
  return (
    <div className="overflow-hidden border-y border-foreground/10 bg-surface-light py-5">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <div
            key={copy}
            aria-hidden={copy === 1 || undefined}
            className="flex shrink-0 items-center gap-12 pr-12"
          >
            {items.map((item) => (
              <span
                key={item}
                className="flex items-center gap-12 font-bebas text-2xl text-foreground/70"
              >
                {item}
                <span aria-hidden className="text-accent">✳</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function MotionGallery() {
  return (
    <section className="border-t border-foreground/10 py-20">
      <FadeUp>
        <p className="text-mono-xs text-muted mb-8">Moving goods, every day</p>
      </FadeUp>
      <FadeUp>
        <h2 className="font-anton text-[clamp(2.5rem,8vw,6rem)] leading-[90%] uppercase max-w-3xl mb-4">
          Procurement in motion
        </h2>
      </FadeUp>
      <FadeUp>
        <p className="leading-relaxed max-w-xl text-muted mb-12">
          From the first supplier call to the truck leaving the gate — we keep
          every movement in the supply chain visible and accountable.
        </p>
      </FadeUp>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {motionGallery.map((item, i) => (
          <FadeUp key={item.src} delay={i * 0.06}>
            <ParallaxImage src={item.src} alt={item.alt} label={item.label} />
          </FadeUp>
        ))}
      </div>
    </section>
  );
}

export function ProcessGrid() {
  return (
    <section className="border-t border-foreground/10 py-20">
      <FadeUp>
        <p className="text-mono-xs text-muted mb-8">How we work</p>
      </FadeUp>
      <FadeUp>
        <h2 className="font-anton text-[clamp(2.5rem,8vw,6rem)] leading-[90%] uppercase max-w-3xl mb-12">
          Our procurement cycle
        </h2>
      </FadeUp>
      <div className="grid grid-cols-1 md:grid-cols-5 gap-px bg-foreground/10 border border-foreground/10">
        {processSteps.map((step, i) => (
          <FadeUp
            key={step.number}
            delay={i * 0.05}
            className="bg-background p-6 transition-colors hover:bg-surface-light"
          >
            <p className="font-bebas text-4xl md:text-5xl opacity-30 mb-6">
              {step.number}
            </p>
            <h3 className="font-anton text-2xl uppercase mb-3">{step.title}</h3>
            <p className="text-base leading-relaxed text-muted">{step.description}</p>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}

/** Centred brand statement about the BatuProcure mark. */
export function MarkSection() {
  return (
    <section className="border-t border-foreground/10 py-20">
      <div className="mx-auto max-w-2xl text-center">
        <FadeUp>
          <p className="text-mono-xs text-muted mb-8">The BatuProcure mark</p>
        </FadeUp>
        <FadeUp>
          <h2 className="font-anton text-[clamp(2.5rem,7vw,5rem)] leading-[90%] uppercase mb-6">
            Clear identity. Practical work.
          </h2>
        </FadeUp>
        <FadeUp delay={0.08}>
          <p className="leading-relaxed max-w-md mx-auto mb-4">
            Our mark reflects how we work: grounded in Lusaka, straightforward in
            our dealings and focused on the practical details that keep a
            purchase moving.
          </p>
          <p className="leading-relaxed max-w-md mx-auto text-muted">
            The same identity you see across the site comes from the original
            high-resolution BatuProcure artwork.
          </p>
        </FadeUp>
      </div>
    </section>
  );
}

export function SectorsGrid() {
  return (
    <section className="border-t border-foreground/10 py-20">
      <FadeUp>
        <p className="text-mono-xs text-muted mb-8">What we source</p>
      </FadeUp>
      <FadeUp>
        <h2 className="font-anton text-[clamp(2.5rem,8vw,6rem)] leading-[90%] uppercase max-w-3xl mb-12">
          Supplies for business, everywhere.
        </h2>
      </FadeUp>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {sectors.map((sector, i) => (
          <FadeUp key={sector.title} delay={i * 0.06}>
            <h3 className="font-anton text-2xl uppercase mb-2">{sector.title}</h3>
            <p className="leading-relaxed text-muted text-base">{sector.description}</p>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}

export function FaqList() {
  return (
    <>
      {faqs.map((faq) => (
        <details key={faq.question} className="group border-b border-foreground/10">
          <summary className="flex items-center justify-between py-8 cursor-pointer list-none">
            <span className="font-anton text-[clamp(1.5rem,4vw,3rem)] leading-[90%] uppercase pr-6 transition-colors group-hover:text-accent">
              {faq.question}
            </span>
            <span className="font-bebas text-3xl opacity-40 transition-transform duration-300 group-open:rotate-180">
              +
            </span>
          </summary>
          <p className="pb-8 leading-relaxed max-w-lg">{faq.answer}</p>
        </details>
      ))}
    </>
  );
}

export function CtaSection({
  lines,
  href = "/contact",
  label,
}: {
  lines: string[];
  href?: string;
  label: string;
}) {
  return (
    <section className="border-t border-foreground/10 py-20 mb-10">
      <FadeUp>
        <p className="text-mono-xs text-muted mb-8">Get in touch</p>
      </FadeUp>
      {lines.map((line, i) => (
        <MaskReveal key={line} onLoad delay={0.1 + i * 0.08}>
          <h3 className="font-anton text-[clamp(3rem,11vw,9rem)] leading-[90%]">
            {line}
          </h3>
        </MaskReveal>
      ))}
      <FadeUp delay={0.3} className="mt-10">
        <Link href={href} className="font-bebas text-xl hover:text-accent transition-colors">
          {label}
        </Link>
      </FadeUp>
    </section>
  );
}
