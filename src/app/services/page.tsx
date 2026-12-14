import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHero } from "@/components/page-hero";
import { FadeIn, FadeInStagger, FadeInStaggerItem } from "@/components/motion-fade-in";
import { iconMap } from "@/lib/icon-map";
import { services } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Services",
};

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
                  </CardContent>
                </Card>
              </FadeInStaggerItem>
            );
          })}
        </FadeInStagger>

        <FadeIn
          delay={0.1}
          className="mt-12 rounded-lg bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 px-8 py-10 text-center text-white"
        >
          <h2 className="text-xl font-semibold">Not sure which service fits?</h2>
          <p className="mt-2 text-slate-300">
            Tell us about your cargo and route, and we&apos;ll recommend the
            right option.
          </p>
          <Link
            href="/contact"
            className={cn(
              buttonVariants(),
              "mt-6 bg-gradient-to-r from-amber-400 to-orange-500 font-semibold text-slate-900 shadow-lg shadow-amber-500/30 transition-transform hover:scale-105 hover:from-amber-300 hover:to-orange-400",
            )}
          >
            Request a Quote
          </Link>
        </FadeIn>
      </div>
    </div>
  );
}
