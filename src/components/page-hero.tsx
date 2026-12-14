import type { ReactNode } from "react";
import { FadeIn } from "@/components/motion-fade-in";

export function PageHero({
  title,
  description,
}: {
  title: string;
  description?: ReactNode;
}) {
  return (
    <div className="border-b bg-gradient-to-br from-amber-50 via-white to-white py-16">
      <div className="mx-auto max-w-6xl px-4">
        <FadeIn>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {title}
          </h1>
          {description && (
            <p className="mt-3 max-w-2xl text-muted-foreground">
              {description}
            </p>
          )}
        </FadeIn>
      </div>
    </div>
  );
}
