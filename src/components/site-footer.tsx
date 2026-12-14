import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { navLinks, siteConfig } from "@/lib/site-config";

// Static (not Date.now()) so this page can be fully prerendered; bump yearly.
const COPYRIGHT_YEAR = 2026;

export function SiteFooter() {
  return (
    <footer className="bg-amber-600 text-slate-900">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
        <div>
          <p className="flex items-center gap-2 text-lg font-semibold text-slate-900">
            <Image src="/logo-mark.svg" alt="" width={28} height={28} />
            {siteConfig.name}
          </p>
          <p className="mt-2 text-sm text-slate-900/80">{siteConfig.tagline}</p>
        </div>
        <div>
          <p className="text-sm font-medium text-slate-900">Navigate</p>
          <ul className="mt-2 space-y-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-slate-900/80 hover:text-slate-900"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-medium text-slate-900">Contact</p>
          <ul className="mt-2 space-y-2 text-sm text-slate-900/80">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0 text-slate-900" aria-hidden="true" />
              {siteConfig.address}
            </li>
            <li className="flex items-center gap-2">
              <Phone className="size-4 shrink-0 text-slate-900" aria-hidden="true" />
              {siteConfig.phone}
            </li>
            <li className="flex items-center gap-2">
              <Mail className="size-4 shrink-0 text-slate-900" aria-hidden="true" />
              {siteConfig.email}
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-900/15 py-4 text-center text-xs text-slate-900/70">
        &copy; {COPYRIGHT_YEAR} {siteConfig.name}. All rights reserved.
      </div>
    </footer>
  );
}
