import type { Metadata } from "next";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { CoverageMap } from "@/components/coverage-map";
import { PageHero } from "@/components/page-hero";
import { FadeIn, FadeInStagger, FadeInStaggerItem } from "@/components/motion-fade-in";
import { countriesServed, serviceAreas } from "@/lib/site-config";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Service Areas",
  description:
    "Katieno Enterprises operates across seven East African countries — Kenya, Uganda, Tanzania, Rwanda, Burundi, South Sudan, and DR Congo — with regional hubs across Kenya.",
  path: "/service-areas",
});

export default function ServiceAreasPage() {
  return (
    <div>
      <PageHero
        title="Service Areas"
        description="We're based in Kenya and run routes across East Africa, extending into surrounding areas on request."
      />
      <div className="mx-auto max-w-6xl px-4 py-16">
        <FadeIn>
          <CoverageMap />
        </FadeIn>

        <FadeIn delay={0.1}>
          <h2 className="mt-12 text-xl font-semibold">Countries We Serve</h2>
        </FadeIn>
        <FadeInStagger className="mt-4 flex flex-wrap gap-3">
          {countriesServed.map((country) => (
            <FadeInStaggerItem key={country}>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-4 py-2 font-medium text-slate-900">
                {country}
              </span>
            </FadeInStaggerItem>
          ))}
        </FadeInStagger>

        <FadeIn delay={0.2}>
          <h2 className="mt-12 text-xl font-semibold">Kenyan Hubs</h2>
        </FadeIn>
        <FadeInStagger className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {serviceAreas.map((area) => (
            <FadeInStaggerItem key={area}>
              <Card className="border-t-4 border-t-amber-500 transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-amber-500/10">
                <CardContent className="flex items-center justify-center gap-2 py-6 font-medium">
                  <MapPin className="size-4 text-amber-500" aria-hidden="true" />
                  {area}
                </CardContent>
              </Card>
            </FadeInStaggerItem>
          ))}
        </FadeInStagger>
        <p className="mt-6 text-sm text-muted-foreground">
          Don&apos;t see your location?{" "}
          <Link href="/contact" className="underline underline-offset-2">
            Contact us
          </Link>{" "}
          &mdash; we frequently route beyond this list.
        </p>
      </div>
    </div>
  );
}
