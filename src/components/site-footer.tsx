import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import { navLinks, siteConfig } from "@/lib/site-config";

// Static (not Date.now()) so this page can be fully prerendered; bump yearly.
const COPYRIGHT_YEAR = 2026;

export function SiteFooter() {
  return (
    <footer className="bg-amber-600 text-slate-900">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
        <div>
          <p className="flex items-center gap-2 text-lg font-semibold text-slate-900">
            <Image src="/logo-mark.png" alt="" width={28} height={28} />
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
              <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="hover:text-slate-900">
                {siteConfig.phone}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <WhatsAppIcon className="size-4 shrink-0 text-slate-900" />
              <a
                href={`https://wa.me/${siteConfig.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-slate-900"
              >
                WhatsApp
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="size-4 shrink-0 text-slate-900" aria-hidden="true" />
              <a href={`mailto:${siteConfig.email}`} className="hover:text-slate-900">
                {siteConfig.email}
              </a>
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
