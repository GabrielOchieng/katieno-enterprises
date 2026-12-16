import Image from "next/image";
import Link from "next/link";
import { Globe, MapPin } from "lucide-react";
import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FadeIn, FadeInStagger, FadeInStaggerItem } from "@/components/motion-fade-in";
import { FleetShowcase } from "@/components/fleet-showcase";
import { iconMap } from "@/lib/icon-map";
import {
  countriesServed,
  faqs,
  serviceAreas,
  services,
  siteConfig,
  valueProps,
} from "@/lib/site-config";
import { cn } from "@/lib/utils";

const stats = [
  { value: `${countriesServed.length}`, label: "Countries served" },
  { value: `${serviceAreas.length}+`, label: "Regional hubs in Kenya" },
  { value: `${services.length}`, label: "Service lines" },
] as const;

const processSteps = [
  {
    title: "Tell us about your cargo",
    description:
      "Share what you're moving, pickup and delivery points, and timing through our contact form or by phone.",
  },
  {
    title: "We plan the route",
    description:
      "We match the vehicle, route, and schedule to your shipment and send back a straightforward quote.",
  },
  {
    title: "Pickup and transport",
    description:
      "Your cargo is collected and moved under the same consistent handling process, every run.",
  },
  {
    title: "Delivered, confirmed",
    description:
      "We deliver to the agreed point and confirm with you directly — no guessing where things stand.",
  },
] as const;

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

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
          className="object-cover object-[42%_65%] md:object-[center_65%]"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 from-0% via-black/45 via-45% to-black/5 to-100%"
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
              With our own fleet of commercial trucks and trailers,{" "}
              {siteConfig.name} delivers freight, haulage, and distribution
              solutions across Kenya and the wider East African region.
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
                  "border-white/40 bg-white/10 text-white backdrop-blur-sm transition-transform hover:scale-105 hover:bg-white/20 hover:text-white",
                )}
              >
                View Services
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="border-b bg-gradient-to-br from-amber-50 via-white to-white py-10">
        <FadeInStagger className="mx-auto grid max-w-4xl grid-cols-3 gap-6 px-4 text-center">
          {stats.map((stat) => (
            <FadeInStaggerItem key={stat.label}>
              <p className="bg-gradient-to-r from-amber-500 to-orange-600 bg-clip-text text-4xl font-bold text-transparent sm:text-5xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-muted-foreground sm:text-base">
                {stat.label}
              </p>
            </FadeInStaggerItem>
          ))}
        </FadeInStagger>
      </section>

      <section className="border-b py-16">
        <div className="mx-auto max-w-6xl px-4">
          <FadeIn>
            <h2 className="text-3xl font-semibold">Why Choose Katieno</h2>
          </FadeIn>
        </div>
        <FadeInStagger className="mx-auto mt-8 grid max-w-6xl gap-8 px-4 sm:grid-cols-2 lg:grid-cols-4">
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

      <section className="border-b py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <FadeIn>
              <h2 className="text-3xl font-semibold">Our Fleet, Your Freight</h2>
              <p className="mt-2 max-w-2xl text-muted-foreground">
                We run our own vehicles rather than brokering to third
                parties, so we can match the right capacity to each job.
              </p>
            </FadeIn>
            <FadeIn
              delay={0.1}
              className="relative aspect-4/3 overflow-hidden rounded-lg"
            >
              <Image
                src="/images/fleet/fleet-yard.jpg"
                alt="A line of trucks and trailers parked in a yard at sunrise"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </FadeIn>
          </div>
          <div className="mt-8">
            <FleetShowcase />
          </div>
        </div>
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
                  <Link href={`/services/${service.slug}`} className="block h-full">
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
                  </Link>
                </FadeInStaggerItem>
              );
            })}
          </FadeInStagger>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <FadeIn>
            <h2 className="text-3xl font-semibold">How It Works</h2>
          </FadeIn>
          <FadeInStagger className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <FadeInStaggerItem key={step.title} className="relative">
                <div className="flex size-10 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-orange-500 text-base font-bold text-white shadow-md shadow-amber-500/30">
                  {index + 1}
                </div>
                <p className="mt-4 text-lg font-semibold">{step.title}</p>
                <p className="mt-1 text-base text-muted-foreground">
                  {step.description}
                </p>
              </FadeInStaggerItem>
            ))}
          </FadeInStagger>
        </div>
      </section>

      <section className="bg-muted/30 py-16">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <FadeIn>
            <h2 className="text-3xl font-semibold">Where We Operate</h2>
            <p className="mx-auto mt-2 max-w-xl text-lg text-muted-foreground">
              Based in Nairobi, Kenya, with routes across East Africa.
            </p>
          </FadeIn>

          <FadeIn delay={0.1}>
            <p className="mt-8 text-sm font-semibold tracking-wide text-muted-foreground uppercase">
              Countries We Serve
            </p>
          </FadeIn>
          <FadeInStagger className="mx-auto mt-4 flex max-w-2xl flex-wrap justify-center gap-3">
            {countriesServed.map((country) => (
              <FadeInStaggerItem key={country} className="w-[46%] sm:w-36">
                <span className="flex w-full items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-4 py-2 text-base font-medium text-slate-900">
                  <Globe className="size-4 shrink-0" aria-hidden="true" />
                  {country}
                </span>
              </FadeInStaggerItem>
            ))}
          </FadeInStagger>

          <FadeIn delay={0.2}>
            <p className="mt-10 text-sm font-semibold tracking-wide text-muted-foreground uppercase">
              Kenyan Hubs
            </p>
          </FadeIn>
          <FadeInStagger className="mx-auto mt-4 flex max-w-2xl flex-wrap justify-center gap-3">
            {serviceAreas.map((area) => (
              <FadeInStaggerItem key={area} className="w-[46%] sm:w-36">
                <span className="flex w-full items-center justify-center gap-1.5 rounded-full border bg-background px-4 py-2 text-base text-muted-foreground transition-colors hover:border-amber-400 hover:text-amber-600">
                  <MapPin className="size-4 shrink-0 text-amber-500" aria-hidden="true" />
                  {area}
                </span>
              </FadeInStaggerItem>
            ))}
          </FadeInStagger>

          <FadeIn delay={0.3}>
            <Link
              href="/service-areas"
              className="mt-10 inline-block text-sm font-medium text-amber-600 underline underline-offset-2 hover:text-amber-700"
            >
              View our full coverage map &rarr;
            </Link>
          </FadeIn>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4">
          <FadeIn>
            <h2 className="text-center text-3xl font-semibold">
              Frequently Asked Questions
            </h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <Accordion className="mt-8 space-y-4">
              {faqs.map((faq) => (
                <AccordionItem key={faq.question} value={faq.question}>
                  <AccordionTrigger>{faq.question}</AccordionTrigger>
                  <AccordionPanel>{faq.answer}</AccordionPanel>
                </AccordionItem>
              ))}
            </Accordion>
          </FadeIn>
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      </section>

      <FadeIn>
        <section className="bg-amber-500 py-14 text-center text-slate-900">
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
