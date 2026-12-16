import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { FadeIn, FadeInStagger, FadeInStaggerItem } from "@/components/motion-fade-in";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { iconMap } from "@/lib/icon-map";
import { pageMetadata } from "@/lib/seo";
import { services, siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

function findService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = findService(slug);
  if (!service) return {};

  return pageMetadata({
    title: service.title,
    description: service.summary,
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({
  params,
}: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = findService(slug);
  if (!service) notFound();

  const Icon = iconMap[service.icon];
  const relatedServices = services.filter((s) => s.slug !== service.slug);

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.summary,
    provider: {
      "@type": "MovingCompany",
      name: siteConfig.name,
    },
    areaServed: "East Africa",
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "Services",
        item: `${siteConfig.url}/services`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: service.title,
        item: `${siteConfig.url}/services/${service.slug}`,
      },
    ],
  };

  return (
    <div>
      <PageHero
        title={service.title}
        description={service.summary}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
      />
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="flex size-12 items-center justify-center rounded-lg bg-gradient-to-br from-amber-400 to-orange-500">
              <Icon className="size-6 text-white" aria-hidden="true" />
            </div>

            <FadeIn delay={0.1}>
              <h2 className="mt-8 text-xl font-semibold">What&apos;s included</h2>
              <ul className="mt-4 space-y-2">
                {service.details.map((detail) => (
                  <li key={detail} className="flex items-start gap-2 text-muted-foreground">
                    <Check className="mt-0.5 size-4 shrink-0 text-amber-500" aria-hidden="true" />
                    {detail}
                  </li>
                ))}
              </ul>
            </FadeIn>

            <FadeIn delay={0.15}>
              <h2 className="mt-10 text-xl font-semibold">Common uses</h2>
              <ul className="mt-4 space-y-2">
                {service.applications.map((application) => (
                  <li key={application} className="flex items-start gap-2 text-muted-foreground">
                    <Check className="mt-0.5 size-4 shrink-0 text-amber-500" aria-hidden="true" />
                    {application}
                  </li>
                ))}
              </ul>
            </FadeIn>

            <FadeIn delay={0.2}>
              <h2 className="mt-10 text-xl font-semibold">Frequently asked questions</h2>
              <Accordion className="mt-4 space-y-4">
                {service.faqs.map((faq) => (
                  <AccordionItem key={faq.question} value={faq.question}>
                    <AccordionTrigger>{faq.question}</AccordionTrigger>
                    <AccordionPanel>{faq.answer}</AccordionPanel>
                  </AccordionItem>
                ))}
              </Accordion>
            </FadeIn>
          </div>

          <FadeIn delay={0.1}>
            <Card className="sticky top-24 border-t-4 border-t-amber-500">
              <CardHeader>
                <CardTitle>Request this service</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Tell us about your cargo and we&apos;ll get back to you with
                  a straightforward quote.
                </p>
                <Link
                  href="/contact"
                  className={cn(buttonVariants({ size: "lg" }), "mt-4 w-full")}
                >
                  Request a Quote
                </Link>
              </CardContent>
            </Card>
          </FadeIn>
        </div>

        <FadeIn delay={0.1}>
          <h2 className="mt-16 text-2xl font-semibold">Related services</h2>
        </FadeIn>
        <FadeInStagger className="mt-6 grid gap-6 sm:grid-cols-3">
          {relatedServices.map((related) => {
            const RelatedIcon = iconMap[related.icon];
            return (
              <FadeInStaggerItem key={related.slug}>
                <Link href={`/services/${related.slug}`} className="block h-full">
                  <Card className="h-full transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-amber-500/10">
                    <CardHeader>
                      <div className="mb-2 flex size-9 items-center justify-center rounded-lg bg-gradient-to-br from-amber-400 to-orange-500">
                        <RelatedIcon className="size-4 text-white" aria-hidden="true" />
                      </div>
                      <CardTitle className="text-base">{related.title}</CardTitle>
                    </CardHeader>
                  </Card>
                </Link>
              </FadeInStaggerItem>
            );
          })}
        </FadeInStagger>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
    </div>
  );
}
