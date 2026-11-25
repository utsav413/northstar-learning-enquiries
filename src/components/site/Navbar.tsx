import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { NAV_LINKS } from "@/lib/site-data";
import { cn } from "@/lib/utils";

import { Logo } from "./Logo";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b bg-navy text-primary-foreground transition-shadow duration-300",
        scrolled ? "border-primary-foreground/10 shadow-nav" : "border-transparent",
      )}
    >
      <div className="container-site flex h-[4.5rem] items-center justify-between gap-6">
        <a href="#home" aria-label="NORTHSTAR EDUCATION — home" onClick={() => setOpen(false)}>
          <Logo />
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="relative py-2 text-sm font-medium text-primary-foreground/80 transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-gold after:transition-transform after:duration-300 hover:text-primary-foreground hover:after:scale-x-100"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild variant="gold" className="hidden h-10 px-5 sm:inline-flex">
            <a href="#contact">Book Free Counselling</a>
          </Button>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-md text-primary-foreground transition-colors hover:bg-primary-foreground/10 lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={cn(
          "grid overflow-hidden border-primary-foreground/10 transition-[grid-template-rows] duration-300 ease-out lg:hidden",
          open ? "grid-rows-[1fr] border-t" : "grid-rows-[0fr]",
        )}
      >
        <div className="min-h-0" inert={!open}>
          <nav aria-label="Mobile" className="container-site pb-6 pt-2">
            <ul>
              {NAV_LINKS.map((link) => (
                <li key={link.href} className="border-b border-primary-foreground/10">
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between py-4 font-display text-xl text-primary-foreground"
                  >
                    {link.label}
                    <span aria-hidden className="text-gold">
                      →
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <Button asChild variant="gold" size="xl" className="mt-6 w-full">
              <a href="#contact" onClick={() => setOpen(false)}>
                Book Free Counselling
              </a>
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}
