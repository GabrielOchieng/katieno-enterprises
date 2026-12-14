import Link from "next/link";
import { navLinks, siteConfig } from "@/lib/site-config";

// Static (not Date.now()) so this page can be fully prerendered; bump yearly.
const COPYRIGHT_YEAR = 2026;

export function SiteFooter() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-3">
        <div>
          <p className="text-lg font-semibold">{siteConfig.name}</p>
          <p className="mt-2 text-sm text-muted-foreground">{siteConfig.tagline}</p>
        </div>
        <div>
          <p className="text-sm font-medium">Navigate</p>
          <ul className="mt-2 space-y-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-muted-foreground hover:text-foreground"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-medium">Contact</p>
          <p className="mt-2 text-sm text-muted-foreground">{siteConfig.address}</p>
          <p className="text-sm text-muted-foreground">{siteConfig.phone}</p>
          <p className="text-sm text-muted-foreground">{siteConfig.email}</p>
        </div>
      </div>
      <div className="border-t py-4 text-center text-xs text-muted-foreground">
        &copy; {COPYRIGHT_YEAR} {siteConfig.name}. All rights reserved.
      </div>
    </footer>
  );
}
