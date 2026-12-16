import type { Metadata } from "next";
import ContactForm from "./contact-form";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact",
  description:
    "Get in touch with BatuProcure, a Zambian-owned procurement partner based in Lusaka and working worldwide. Tell us what you need to buy and we'll get back to you.",
};

export default function ContactPage() {
  return <ContactForm />;
}