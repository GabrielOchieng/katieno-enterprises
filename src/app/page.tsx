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
          className="object-cover object-[center_65%] opacity-40"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-slate-900/60"
          aria-hidden="true"
        />
        <div className="relative mx-auto flex min-h-[640px] max-w-6xl flex-col items-center justify-center px-4 py-24 text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            {siteConfig.tagline}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-slate-300">
            {siteConfig.name} moves your cargo safely and on schedule &mdash;
            from long-haul trucking to last-mile delivery.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link
              href="/contact"
              className={cn(
                buttonVariants({ size: "lg" }),
                "bg-amber-500 text-slate-900 hover:bg-amber-400",
              )}
            >
              Request a Quote
            </Link>
            <Link
              href="/services"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "border-white/30 bg-transparent text-white hover:bg-white/10",
              )}
            >
              View Services
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b py-12">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:grid-cols-2 lg:grid-cols-4">
          {valueProps.map((prop) => {
            const Icon = iconMap[prop.icon];
            return (
              <div key={prop.title} className="flex gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-amber-100">
                  <Icon className="size-5 text-amber-700" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-semibold">{prop.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {prop.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-muted/30 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-2xl font-semibold">What We Do</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => {
              const Icon = iconMap[service.icon];
              return (
                <Card key={service.slug} className="border-t-4 border-t-amber-500">
                  <CardHeader>
                    <div className="mb-2 flex size-10 items-center justify-center rounded-lg bg-slate-900">
                      <Icon className="size-5 text-amber-400" aria-hidden="true" />
                    </div>
                    <CardTitle className="text-base">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      {service.summary}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <h2 className="text-2xl font-semibold">Where We Operate</h2>
          <p className="mx-auto mt-2 max-w-xl text-muted-foreground">
            Serving major hubs and extending reach into surrounding regions.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {serviceAreas.map((area) => (
              <span
                key={area}
                className="inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm text-muted-foreground"
              >
                <MapPin className="size-3.5 text-amber-500" aria-hidden="true" />
                {area}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
