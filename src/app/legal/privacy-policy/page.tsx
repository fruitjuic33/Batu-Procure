import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  alternates: { canonical: "/legal/privacy-policy" },
  title: "Privacy Policy",
  description:
    "How BatuProcure collects, uses and shares your personal information when you visit our website or enquire about our services.",
};

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen pt-40 md:pt-56 pb-24 px-4 md:px-5 max-w-[1200px] mx-auto">
      <Link href="/" className="text-mono-xs text-muted hover:text-foreground transition-colors">
        ← Back to Home
      </Link>
      <h1 className="font-anton text-[clamp(3rem,11vw,9rem)] leading-[90%] mt-12 mb-12">
        Privacy Policy
      </h1>

      <div className="max-w-2xl space-y-10 leading-relaxed">
        <p className="heading-hero">
          This Privacy Policy describes how BatuProcure collects, uses, and
          shares your personal information when you visit our website.
        </p>

        <div className="space-y-3">
          <h2 className="font-anton text-2xl uppercase">Information We Collect</h2>
          <p>
            We may collect personal information that you provide directly to us, such as
            when you fill out a contact form or otherwise communicate with us. This may
            include your name, company, email address, phone number, and any message
            content.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="font-anton text-2xl uppercase">How We Use Your Information</h2>
          <p>
            We use the information we collect to respond to your enquiries, provide
            procurement and supply chain support, send you updates about our services
            (if you&rsquo;ve opted in), improve our website, and comply with legal
            obligations.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="font-anton text-2xl uppercase">WhatsApp Enquiries</h2>
          <p>
            Our contact form opens WhatsApp with your details pre-filled. Nothing is
            sent to us until you press Send in WhatsApp. Your message is then handled
            under WhatsApp&rsquo;s own privacy terms as well as this policy.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="font-anton text-2xl uppercase">Sharing Your Information</h2>
          <p>
            We do not sell your personal information. We may share your information with
            service providers who help us operate our website and business, or when
            required by law.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="font-anton text-2xl uppercase">Your Rights</h2>
          <p>
            Depending on your location, you may have rights regarding your personal
            information, including the right to access, correct, or delete your data. To
            exercise these rights, contact{" "}
            <a href="mailto:info@batuprocure.com" className="underline">info@batuprocure.com</a>.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="font-anton text-2xl uppercase">Contact</h2>
          <p>
            BatuProcure — Lusaka, Zambia.
            Last updated: November 2026.
          </p>
        </div>
      </div>
    </div>
  );
}