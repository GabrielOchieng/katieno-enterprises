import type { ReactNode } from "react";

export function PageHero({
  title,
  description,
}: {
  title: string;
  description?: ReactNode;
}) {
  return (
    <div className="bg-slate-900 py-16 text-white">
      <div className="mx-auto max-w-6xl px-4">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          {title}
        </h1>
        {description && (
          <p className="mt-3 max-w-2xl text-slate-300">{description}</p>
        )}
      </div>
    </div>
  );
}
