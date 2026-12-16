import Link from "next/link";
import { HomeLink } from "@/components/home-link";
import { CopyAddress } from "@/components/copy-address";
import { BackToTop } from "@/components/back-to-top";
import { contactInfo, services } from "@/lib/data";

const address = contactInfo.address;
const year = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="border-t border-foreground/10">
      <div className="px-4 md:px-5 py-10 font-mono text-sm uppercase tracking-wide text-muted">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="flex flex-col gap-2">
            <span className="font-bebas text-xl text-foreground normal-case tracking-normal">BatuProcure</span>
            <span className="normal-case tracking-normal max-w-[240px]">
              Procurement and supply chain support for businesses worldwide.
            </span>
            <span className="normal-case tracking-normal text-foreground/70">
              Zambian-owned · Based in Lusaka
            </span>
            <a
              href={contactInfo.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors w-fit mt-2"
            >
              WhatsApp ↗
            </a>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-foreground">Services</span>
            {services.map((s) => (
              <Link
                key={s.slug}
                href={`/services#${s.slug}`}
                className="hover:text-foreground transition-colors w-fit"
              >
                {s.title}
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-foreground">Company</span>
            <HomeLink className="hover:text-foreground transition-colors w-fit">Home</HomeLink>
            <Link href="/services" className="hover:text-foreground transition-colors w-fit">Services</Link>
            <Link href="/about" className="hover:text-foreground transition-colors w-fit">About</Link>
            <Link href="/contact" className="hover:text-foreground transition-colors w-fit">Contact</Link>
            <Link href="/legal/privacy-policy" className="hover:text-foreground transition-colors w-fit">Privacy Policy</Link>
            <Link href="/legal/terms-of-service" className="hover:text-foreground transition-colors w-fit">Terms of service</Link>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-foreground">Get in touch</span>
            <span>{address}</span>
            <CopyAddress address={address} />
            <a href={contactInfo.phoneHref} className="hover:text-foreground transition-colors w-fit">{contactInfo.phone}</a>
            <a href={`mailto:${contactInfo.email}`} className="hover:text-foreground transition-colors w-fit">{contactInfo.email}</a>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-foreground/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p>© {year} BatuProcure. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <BackToTop />
            <a
              href={contactInfo.group}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors"
            >
              Part of Sifogroup Zambia ↗
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}