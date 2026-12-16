import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  alternates: { canonical: "/legal/terms-of-service" },
  title: "Terms of Service",
  description:
    "The terms governing your use of the BatuProcure website and enquiries about our procurement and supply chain services.",
};

export default function TermsOfService() {
  return (
    <div className="min-h-screen pt-40 md:pt-56 pb-24 px-4 md:px-5 max-w-[1200px] mx-auto">
      <Link href="/" className="text-mono-xs text-muted hover:text-foreground transition-colors">
        ← Back to Home
      </Link>
      <h1 className="font-anton text-[clamp(3rem,11vw,9rem)] leading-[90%] mt-12 mb-12">
        Terms of Service
      </h1>

      <div className="max-w-2xl space-y-10 leading-relaxed">
        <p className="heading-hero">
          These Terms of Service govern your use of the BatuProcure website. By
          accessing or using the site, you agree to be bound by these Terms.
        </p>

        <div className="space-y-3">
          <h2 className="font-anton text-2xl uppercase">Use of the Site</h2>
          <p>
            You may use the site for lawful purposes only. You agree not to use the site
            in any way that violates applicable laws, infringes on the rights of others,
            or interferes with the operation of the site.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="font-anton text-2xl uppercase">Enquiries &amp; Services</h2>
          <p>
            Submitting an enquiry does not create a contract for services. Any
            procurement or supply chain engagement is subject to a separate written
            agreement setting out scope, fees, and terms.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="font-anton text-2xl uppercase">Intellectual Property</h2>
          <p>
            All content on the site, including text, graphics, logos, and images, is the
            property of BatuProcure or its licensors. You may not reproduce or
            distribute any content without our prior written consent.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="font-anton text-2xl uppercase">Disclaimer</h2>
          <p>
            The site is provided &ldquo;as is&rdquo; without warranties of any kind,
            either express or implied. We do not warrant that the site will be
            uninterrupted, error-free, or free of viruses.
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