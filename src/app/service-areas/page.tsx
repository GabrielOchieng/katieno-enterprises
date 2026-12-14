import type { Metadata } from "next";
import { Card, CardContent } from "@/components/ui/card";
import { serviceAreas } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Service Areas",
};

export default function ServiceAreasPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-3xl font-bold tracking-tight">Service Areas</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        We operate out of major regional hubs and extend routes into
        surrounding areas on request.
      </p>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {serviceAreas.map((area) => (
          <Card key={area}>
            <CardContent className="py-6 text-center font-medium">
              {area}
            </CardContent>
          </Card>
        ))}
      </div>
      <p className="mt-6 text-sm text-muted-foreground">
        Don&apos;t see your location?{" "}
        <a href="/contact" className="underline underline-offset-2">
          Contact us
        </a>{" "}
        &mdash; we frequently route beyond this list.
      </p>
    </div>
  );
}
