import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { FadeIn, FadeInStagger, FadeInStaggerItem } from "@/components/motion-fade-in";
import { FleetShowcase } from "@/components/fleet-showcase";
import { iconMap } from "@/lib/icon-map";
import { aboutValues, siteConfig } from "@/lib/site-config";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "Katieno Enterprises is a Nairobi-based freight and haulage company operating its own fleet across East Africa — Kenya, Uganda, Tanzania, Rwanda, Burundi, South Sudan, and DR Congo.",
  path: "/about",
});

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
              that need their goods to arrive on time and intact. We operate
              our own fleet, which means we plan the route, timing, and
              vehicle type directly with each customer &mdash; rather than
              fitting every job into one fixed service or relying on
              third-party carriers.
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

        <FadeIn delay={0.1}>
          <h2 className="mt-16 text-xl font-semibold">Our Fleet</h2>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            We run our own vehicles rather than brokering to third parties, so
            we can match the right capacity to each job.
          </p>
        </FadeIn>
        <div className="mt-6">
          <FleetShowcase />
        </div>

        <FadeIn
          delay={0.1}
          className="mt-16 rounded-lg bg-gradient-to-r from-amber-500 to-orange-600 px-8 py-10 text-center text-slate-900"
        >
          <h2 className="text-xl font-semibold">
            Want to work with a logistics partner that runs its own fleet?
          </h2>
          <p className="mt-2 text-slate-900/80">
            Tell us about your cargo and we&apos;ll get back to you with a
            straightforward quote.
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
