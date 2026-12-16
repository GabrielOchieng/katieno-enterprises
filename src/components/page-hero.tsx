import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { FadeIn } from "@/components/motion-fade-in";

export function PageHero({
  title,
  description,
  breadcrumbs,
}: {
  title: string;
  description?: ReactNode;
  /** Trail shown above the title. The last entry (the current page) renders as plain text. */
  breadcrumbs?: { label: string; href?: string }[];
}) {
  return (
    <div className="border-b bg-gradient-to-br from-amber-50 via-white to-white py-16">
      <div className="mx-auto max-w-6xl px-4">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
              {breadcrumbs.map((crumb, index) => (
                <li key={crumb.label} className="flex items-center gap-1.5">
                  {index > 0 && (
                    <ChevronRight className="size-3.5 shrink-0" aria-hidden="true" />
                  )}
                  {crumb.href ? (
                    <Link href={crumb.href} className="hover:text-amber-600 hover:underline">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-slate-900">
                      {crumb.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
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
