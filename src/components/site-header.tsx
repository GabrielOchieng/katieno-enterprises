import Link from "next/link";
import { Truck } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { navLinks, siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b bg-white/90 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link
          href="/"
          className="flex items-center gap-2 font-bold tracking-tight text-slate-900"
        >
          <Truck className="size-5 text-orange-500" aria-hidden="true" />
          {siteConfig.name}
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-orange-600"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/contact"
          className={cn(
            buttonVariants(),
            "bg-gradient-to-r from-amber-400 to-orange-500 font-semibold text-slate-900 shadow-md shadow-amber-500/30 transition-transform hover:scale-105 hover:from-amber-300 hover:to-orange-400",
          )}
        >
          Request a Quote
        </Link>
      </div>
    </header>
  );
}
