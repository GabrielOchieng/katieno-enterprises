import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-3xl font-bold tracking-tight">
        About {siteConfig.name}
      </h1>
      <div className="mt-6 space-y-4 text-muted-foreground">
        <p>
          {siteConfig.name} is a freight and haulage company moving cargo
          reliably across the region. Our fleet and team are built around one
          goal: getting your goods where they need to be, on time and
          intact.
        </p>
        <p>
          Placeholder copy &mdash; replace with the company&apos;s real
          history, fleet size, certifications, and values once available.
        </p>
      </div>
    </div>
  );
}
