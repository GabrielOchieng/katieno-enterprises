import type { Metadata } from "next";
import { Mail, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import { PageHero } from "@/components/page-hero";
import { FadeIn } from "@/components/motion-fade-in";
import { Card, CardContent } from "@/components/ui/card";
import { siteConfig } from "@/lib/site-config";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Request a freight or haulage quote from Katieno Enterprises, or reach us by phone, WhatsApp, or email.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div>
      <PageHero
        title="Request a Quote"
        description="Tell us about your cargo and route, and we'll get back to you with a quote."
      />
      <div className="mx-auto max-w-2xl px-4 py-16">
        <FadeIn>
          <Card className="border-t-4 border-t-amber-500">
            <CardContent className="pt-6">
              <ContactForm />
            </CardContent>
          </Card>
          <div className="mt-10 flex flex-col gap-2 text-sm text-muted-foreground sm:flex-row sm:gap-6">
            <a
              href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-2 transition-colors hover:text-amber-600"
            >
              <Phone className="size-4 text-amber-500" aria-hidden="true" />
              {siteConfig.phone}
            </a>
            <a
              href={`https://wa.me/${siteConfig.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 transition-colors hover:text-amber-600"
            >
              <WhatsAppIcon className="size-4 text-amber-500" />
              WhatsApp
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="flex items-center gap-2 transition-colors hover:text-amber-600"
            >
              <Mail className="size-4 text-amber-500" aria-hidden="true" />
              {siteConfig.email}
            </a>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
