"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { HomeLink } from "@/components/home-link";
import { LetterRoll } from "@/components/letter-roll";
import { contactInfo } from "@/lib/data";

const navItems = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

const logo = "/images/logo/batu-mark.webp";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : Boolean(pathname?.startsWith(href));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close on Escape and lock background scroll while the menu is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 text-foreground bg-background/95 backdrop-blur-sm border-b border-foreground/10 transition-shadow duration-300 ${
          scrolled ? "shadow-[0_10px_36px_rgba(36,46,46,0.10)]" : ""
        }`}
      >
        <div className="flex items-center justify-between px-4 md:px-5 pt-5 pb-3 md:pt-6 md:pb-4">
          <HomeLink aria-label="BatuProcure — home" className="flex items-center">
            <Image
              src={logo}
              alt="BatuProcure"
              width={384}
              height={221}
              sizes="(max-width: 768px) 64px, 72px"
              loading="eager"
              className="h-9 w-auto object-contain md:h-10"
            />
          </HomeLink>
          <div className="flex items-center gap-8 md:gap-10">
            {navItems.map((item) => {
              const active = isActive(item.href);
              const cls = `hidden md:inline-block font-bebas text-base md:text-lg transition-colors ${
                active ? "text-accent" : "hover:text-accent"
              }`;
              return item.href === "/" ? (
                <HomeLink
                  key={item.name}
                  className={cls}
                  aria-current={active ? "page" : undefined}
                >
                  {item.name.toUpperCase()}
                </HomeLink>
              ) : (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cls}
                  aria-current={active ? "page" : undefined}
                >
                  {item.name.toUpperCase()}
                </Link>
              );
            })}
            <Link
              href="/contact"
              className="hidden md:inline-block font-bebas text-base md:text-lg border border-foreground/30 px-4 py-1.5 hover:bg-foreground hover:text-background active:translate-y-px transition-all"
            >
              GET STARTED
            </Link>
            <button
              onClick={() => setOpen(true)}
              className="font-bebas text-2xl hover:text-accent transition-colors"
              aria-label="Open menu"
              aria-expanded={open}
              aria-haspopup="dialog"
            >
              <LetterRoll text="MENU" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen menu overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed inset-0 z-[60] bg-[#242e2e] text-white flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
          >
            <div className="flex items-center justify-between px-4 md:px-5 pt-5 pb-3 md:pt-6 md:pb-4">
              <HomeLink
                onClick={() => setOpen(false)}
                aria-label="BatuProcure — home"
                className="flex items-center"
              >
                <Image
                  src={logo}
                  alt="BatuProcure"
                  width={384}
                  height={221}
                  sizes="(max-width: 768px) 64px, 72px"
                  className="h-9 w-auto object-contain brightness-0 invert md:h-10"
                />
              </HomeLink>
              <button
                onClick={() => setOpen(false)}
                className="font-bebas text-2xl hover:text-[#f2cfab] transition-colors"
                aria-label="Close menu"
                autoFocus
              >
                CLOSE
              </button>
            </div>

            <nav className="flex-1 flex flex-col justify-center px-6 md:px-10">
              {navItems.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.1 + i * 0.08, type: "spring", bounce: 0, duration: 0.6 }}
                >
                  {item.href === "/" ? (
                    <HomeLink
                      onClick={() => setOpen(false)}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={`block font-anton text-[clamp(3rem,10vw,6rem)] leading-[100%] my-1 hover:translate-x-2 transition-transform ${
                        isActive(item.href) ? "text-[#f2cfab]" : "text-white"
                      }`}
                    >
                      <LetterRoll
                        text={item.name.toUpperCase()}
                        className={isActive(item.href) ? "text-[#f2cfab]" : "text-white"}
                      />
                    </HomeLink>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={`block font-anton text-[clamp(3rem,10vw,6rem)] leading-[100%] my-1 hover:translate-x-2 transition-transform ${
                        isActive(item.href) ? "text-[#f2cfab]" : "text-white"
                      }`}
                    >
                      <LetterRoll
                        text={item.name.toUpperCase()}
                        className={isActive(item.href) ? "text-[#f2cfab]" : "text-white"}
                      />
                    </Link>
                  )}
                </motion.div>
              ))}
            </nav>

            <div className="px-6 md:px-10 pb-10 flex flex-col md:flex-row justify-between gap-6 font-mono text-sm uppercase text-white/70">
              <div className="flex flex-col gap-1">
                <span>© {new Date().getFullYear()} BatuProcure. All rights reserved.</span>
                <span>Lusaka, Zambia · Working worldwide</span>
              </div>
              <div className="flex flex-col gap-1">
                <a href={`mailto:${contactInfo.email}`} className="hover:text-[#f2cfab] transition-colors">{contactInfo.email}</a>
                <a href={contactInfo.phoneHref} className="hover:text-[#f2cfab] transition-colors">{contactInfo.phone}</a>
              </div>
              <div className="flex gap-4">
                <a
                  href={contactInfo.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#f2cfab] transition-colors"
                >
                  WhatsApp
                </a>
                <Link href="/contact" onClick={() => setOpen(false)} className="hover:text-[#f2cfab] transition-colors">
                  Get started
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
