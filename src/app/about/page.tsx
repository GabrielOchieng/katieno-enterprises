import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/page-hero";
import { FadeIn, FadeInStagger, FadeInStaggerItem } from "@/components/motion-fade-in";
import { iconMap } from "@/lib/icon-map";
import { aboutValues, siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <div>
      <PageHero
        title={`About ${siteConfig.name}`}
        description="A freight and haulage company built around getting your cargo where it needs to be."
      />
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <FadeIn className="space-y-4 text-muted-foreground">
            <p>
              {siteConfig.name} moves cargo across East Africa for businesses
              that need their goods to arrive on time and intact. We work
              directly with each customer to plan the route, timing, and
              vehicle type their shipment actually needs &mdash; rather than
              fitting every job into one fixed service.
            </p>
            <p>
              Whether it&apos;s a single pallet or a full truckload, our
              approach is the same: clear communication before the job
              starts, careful handling in transit, and a straightforward
              point of contact throughout.
            </p>
          </FadeIn>
          <FadeIn
            delay={0.1}
            className="relative aspect-4/3 overflow-hidden rounded-lg"
          >
            <Image
              src="/images/about-trailer.jpg"
              alt="Truck and trailer carrying containers along a coastal highway"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </FadeIn>
        </div>

        <FadeInStagger className="mt-12 grid gap-6 sm:grid-cols-3">
          {aboutValues.map((value) => {
            const Icon = iconMap[value.icon];
            return (
              <FadeInStaggerItem
                key={value.title}
                className="rounded-lg border p-6 transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-amber-500/10"
              >
                <div className="flex size-10 items-center justify-center rounded-lg bg-gradient-to-br from-amber-400 to-orange-500">
                  <Icon className="size-5 text-white" aria-hidden="true" />
                </div>
                <p className="mt-4 font-semibold">{value.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {value.description}
                </p>
              </FadeInStaggerItem>
            );
          })}
        </FadeInStagger>
      </div>
    </div>
  );
}
