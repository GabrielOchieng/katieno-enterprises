"use client";

import { Dialog } from "@base-ui/react/dialog";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { navLinks, siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b bg-white/90 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link
          href="/"
          className="flex items-center gap-2 font-bold tracking-tight text-slate-900"
        >
          <Image src="/logo-mark.png" alt="" width={28} height={28} />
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
        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className={cn(
              buttonVariants(),
              "hidden bg-gradient-to-r from-amber-400 to-orange-500 font-semibold text-slate-900 shadow-md shadow-amber-500/30 transition-transform hover:scale-105 hover:from-amber-300 hover:to-orange-400 md:inline-flex",
            )}
          >
            Request a Quote
          </Link>
          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger
              render={
                <Button
                  variant="outline"
                  size="icon"
                  className="md:hidden"
                  aria-label="Open menu"
                >
                  <Menu className="size-5" aria-hidden="true" />
                </Button>
              }
            />
            <Dialog.Portal>
              <Dialog.Backdrop className="fixed inset-0 z-50 bg-slate-950/50 transition-opacity duration-200 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
              <Dialog.Popup className="fixed inset-y-0 right-0 z-50 flex h-full w-72 flex-col bg-white px-6 py-6 shadow-xl transition-transform duration-200 data-[ending-style]:translate-x-full data-[starting-style]:translate-x-full">
                <div className="flex items-center justify-between">
                  <Dialog.Title className="flex items-center gap-2 font-bold tracking-tight text-slate-900">
                    <Image src="/logo-mark.png" alt="" width={24} height={24} />
                    {siteConfig.name}
                  </Dialog.Title>
                  <Dialog.Close
                    render={
                      <Button variant="ghost" size="icon" aria-label="Close menu">
                        <X className="size-5" aria-hidden="true" />
                      </Button>
                    }
                  />
                </div>
                <nav className="mt-8 flex flex-col gap-1">
                  {navLinks.map((link) => (
                    <Dialog.Close
                      key={link.href}
                      nativeButton={false}
                      render={
                        <Link
                          href={link.href}
                          className="rounded-lg px-3 py-2.5 text-base font-medium text-slate-700 transition-colors hover:bg-amber-50 hover:text-orange-600"
                        >
                          {link.label}
                        </Link>
                      }
                    />
                  ))}
                </nav>
                <Dialog.Close
                  nativeButton={false}
                  render={
                    <Link
                      href="/contact"
                      className={cn(
                        buttonVariants({ size: "lg" }),
                        "mt-6 w-full bg-gradient-to-r from-amber-400 to-orange-500 font-semibold text-slate-900 shadow-md shadow-amber-500/30",
                      )}
                    >
                      Request a Quote
                    </Link>
                  }
                />
              </Dialog.Popup>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
