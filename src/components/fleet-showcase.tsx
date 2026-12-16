import { iconMap } from "@/lib/icon-map";
import { fleetCategories } from "@/lib/site-config";
import { FadeInStagger, FadeInStaggerItem } from "@/components/motion-fade-in";

export function FleetShowcase() {
  return (
    <FadeInStagger className="grid gap-6 sm:grid-cols-2">
      {fleetCategories.map((category) => {
        const Icon = iconMap[category.icon];
        return (
          <FadeInStaggerItem
            key={category.title}
            className="overflow-hidden rounded-lg border transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-amber-500/10"
          >
            <div className="flex aspect-video items-center justify-center bg-gradient-to-br from-amber-100 via-amber-50 to-orange-100">
              <Icon className="size-14 text-amber-600" aria-hidden="true" />
            </div>
            <div className="p-5">
              <p className="font-semibold">{category.title}</p>
              <p className="mt-1 text-sm text-muted-foreground">
                {category.description}
              </p>
            </div>
          </FadeInStaggerItem>
        );
      })}
    </FadeInStagger>
  );
}
