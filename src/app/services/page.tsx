import type { Metadata } from "next";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { services } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Services",
};

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-3xl font-bold tracking-tight">Our Services</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        From single pallets to full truckloads, we tailor our fleet and
        routes to what your cargo actually needs.
      </p>
      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {services.map((service) => (
          <Card key={service.slug}>
            <CardHeader>
              <CardTitle>{service.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{service.summary}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
