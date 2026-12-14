import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FadeIn, FadeInStagger, FadeInStaggerItem } from "@/components/motion-fade-in";
import { iconMap } from "@/lib/icon-map";
import { serviceAreas, services, siteConfig, valueProps } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export default function HomePage() {
  return (
    <div>
      <section className="relative min-h-[640px] overflow-hidden bg-slate-900 text-white">
        <Image
          src="/images/hero-highway-truck.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_65%]"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent"
          aria-hidden="true"
        />
        <div className="relative mx-auto flex min-h-[640px] max-w-6xl flex-col items-center justify-center px-4 py-24 text-center">
          <FadeIn>
            <span className="rounded-full bg-amber-400 px-4 py-1 text-sm font-bold text-slate-900 shadow-lg shadow-amber-500/40">
              Freight &amp; Haulage, Done Right
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">
              {siteConfig.tagline}
            </h1>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-200">
              {siteConfig.name} moves your cargo safely and on schedule &mdash;
              from long-haul trucking to last-mile delivery.
            </p>
          </FadeIn>
          <FadeIn delay={0.3}>
            <div className="mt-8 flex justify-center gap-4">
              <Link
                href="/contact"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "bg-gradient-to-r from-amber-400 to-orange-500 font-semibold text-slate-900 shadow-lg shadow-amber-500/30 transition-transform hover:scale-105 hover:from-amber-300 hover:to-orange-400 hover:shadow-amber-500/50",
                )}
              >
                Request a Quote
              </Link>
              <Link
                href="/services"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "border-white/40 bg-white/10 text-white backdrop-blur-sm transition-transform hover:scale-105 hover:bg-white/20",
                )}
              >
                View Services
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="border-b py-12">
        <FadeInStagger className="mx-auto grid max-w-6xl gap-8 px-4 sm:grid-cols-2 lg:grid-cols-4">
          {valueProps.map((prop) => {
            const Icon = iconMap[prop.icon];
            return (
              <FadeInStaggerItem key={prop.title} className="flex gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 shadow-md shadow-amber-500/30">
                  <Icon className="size-5 text-white" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-lg font-semibold">{prop.title}</p>
                  <p className="mt-1 text-base text-muted-foreground">
                    {prop.description}
                  </p>
                </div>
              </FadeInStaggerItem>
            );
          })}
        </FadeInStagger>
      </section>

      <section className="bg-muted/30 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <FadeIn>
            <h2 className="text-3xl font-semibold">What We Do</h2>
          </FadeIn>
          <FadeInStagger className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => {
              const Icon = iconMap[service.icon];
              return (
                <FadeInStaggerItem key={service.slug}>
                  <Card className="h-full border-t-4 border-t-amber-500 transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-amber-500/15">
                    <CardHeader>
                      <div className="mb-2 flex size-10 items-center justify-center rounded-lg bg-gradient-to-br from-amber-400 to-orange-500">
                        <Icon className="size-5 text-white" aria-hidden="true" />
                      </div>
                      <CardTitle className="text-lg">{service.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-base text-muted-foreground">
                        {service.summary}
                      </p>
                    </CardContent>
                  </Card>
                </FadeInStaggerItem>
              );
            })}
          </FadeInStagger>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <FadeIn>
            <h2 className="text-3xl font-semibold">Where We Operate</h2>
            <p className="mx-auto mt-2 max-w-xl text-lg text-muted-foreground">
              Serving major hubs and extending reach into surrounding regions.
            </p>
          </FadeIn>
          <FadeInStagger className="mt-6 flex flex-wrap justify-center gap-3">
            {serviceAreas.map((area) => (
              <FadeInStaggerItem key={area}>
                <span className="inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-base text-muted-foreground transition-colors hover:border-amber-400 hover:text-amber-600">
                  <MapPin className="size-4 text-amber-500" aria-hidden="true" />
                  {area}
                </span>
              </FadeInStaggerItem>
            ))}
          </FadeInStagger>
        </div>
      </section>

      <FadeIn>
        <section className="bg-gradient-to-r from-amber-500 to-orange-600 py-14 text-center text-slate-900">
          <div className="mx-auto max-w-2xl px-4">
            <h2 className="text-3xl font-bold sm:text-4xl">
              Ready to move your cargo?
            </h2>
            <p className="mt-2 text-lg text-slate-900/80">
              Get a straightforward quote from the people who&apos;ll plan your
              route.
            </p>
            <Link
              href="/contact"
              className={cn(
                buttonVariants({ size: "lg" }),
                "mt-6 bg-slate-900 font-semibold text-white shadow-lg shadow-slate-900/20 transition-transform hover:scale-105 hover:bg-slate-800",
              )}
            >
              Request a Quote
            </Link>
          </div>
        </section>
      </FadeIn>
    </div>
  );
}
