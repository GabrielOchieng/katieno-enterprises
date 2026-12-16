import Image from "next/image";
import { fleetCategories } from "@/lib/site-config";
import { FadeInStagger, FadeInStaggerItem } from "@/components/motion-fade-in";

export function FleetShowcase() {
  return (
    <FadeInStagger className="grid gap-6 sm:grid-cols-2">
      {fleetCategories.map((category) => (
        <FadeInStaggerItem
          key={category.title}
          className="overflow-hidden rounded-lg border transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-amber-500/10"
        >
          <div className="relative aspect-video">
            <Image
              src={category.image}
              alt={category.imageAlt}
              fill
              sizes="(min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="p-5">
            <p className="font-semibold">{category.title}</p>
            <p className="mt-1 text-sm text-muted-foreground">
              {category.description}
            </p>
          </div>
        </FadeInStaggerItem>
      ))}
    </FadeInStagger>
  );
}
