import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHero } from "@/components/page-hero";
import { FadeIn, FadeInStagger, FadeInStaggerItem } from "@/components/motion-fade-in";
import { iconMap } from "@/lib/icon-map";
import { services } from "@/lib/site-config";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: "Services",
  description:
    "Long-haul trucking, last-mile delivery, warehousing & distribution, and heavy equipment transport — freight and haulage services from Katieno Enterprises' own fleet across East Africa.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <div>
      <PageHero
        title="Our Services"
        description="From single pallets to full truckloads, we tailor our fleet and routes to what your cargo actually needs."
      />
      <div className="mx-auto max-w-6xl px-4 py-16">
        <FadeInStagger className="grid gap-6 sm:grid-cols-2">
          {services.map((service) => {
            const Icon = iconMap[service.icon];
            return (
              <FadeInStaggerItem key={service.slug}>
                <Card className="h-full border-t-4 border-t-amber-500 transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-amber-500/10">
                  <CardHeader>
                    <div className="mb-2 flex size-10 items-center justify-center rounded-lg bg-gradient-to-br from-amber-400 to-orange-500">
                      <Icon className="size-5 text-white" aria-hidden="true" />
                    </div>
                    <CardTitle>{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{service.summary}</p>
                    <ul className="mt-4 space-y-2">
                      {service.details.map((detail) => (
                        <li key={detail} className="flex items-start gap-2 text-sm">
                          <Check className="mt-0.5 size-4 shrink-0 text-amber-500" aria-hidden="true" />
                          {detail}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={`/services/${service.slug}`}
                      className="mt-4 inline-block text-sm font-medium text-amber-600 underline underline-offset-2 hover:text-amber-700"
                    >
                      Learn more
                    </Link>
                  </CardContent>
                </Card>
              </FadeInStaggerItem>
            );
          })}
        </FadeInStagger>

        <FadeIn
          delay={0.1}
          className="mt-12 rounded-lg bg-gradient-to-r from-amber-500 to-orange-600 px-8 py-10 text-center text-slate-900"
        >
          <h2 className="text-xl font-semibold">Not sure which service fits?</h2>
          <p className="mt-2 text-slate-900/80">
            Tell us about your cargo and route, and we&apos;ll recommend the
            right option.
          </p>
          <Link
            href="/contact"
            className={cn(
              buttonVariants(),
              "mt-6 bg-slate-900 font-semibold text-white shadow-lg shadow-slate-900/20 transition-transform hover:scale-105 hover:bg-slate-800",
            )}
          >
            Request a Quote
          </Link>
        </FadeIn>
      </div>
    </div>
  );
}
