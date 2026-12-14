import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16">
      <h1 className="text-3xl font-bold tracking-tight">Request a Quote</h1>
      <p className="mt-2 text-muted-foreground">
        Tell us about your cargo and route, and we&apos;ll get back to you
        with a quote.
      </p>
      <div className="mt-8">
        <ContactForm />
      </div>
      <p className="mt-10 text-sm text-muted-foreground">
        Prefer to talk directly? Call {siteConfig.phone} or email{" "}
        {siteConfig.email}.
      </p>
    </div>
  );
}
