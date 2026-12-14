import type { Metadata } from "next";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { PageHero } from "@/components/page-hero";
import { serviceAreas } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Service Areas",
};

export default function ServiceAreasPage() {
  return (
    <div>
      <PageHero
        title="Service Areas"
        description="We operate out of major regional hubs and extend routes into surrounding areas on request."
      />
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {serviceAreas.map((area) => (
            <Card key={area} className="border-t-4 border-t-amber-500">
              <CardContent className="flex items-center justify-center gap-2 py-6 font-medium">
                <MapPin className="size-4 text-amber-500" aria-hidden="true" />
                {area}
              </CardContent>
            </Card>
          ))}
        </div>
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
