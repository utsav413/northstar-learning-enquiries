import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react";

import { BRAND, CONTACT, COURSES, NAV_LINKS } from "@/lib/site-data";

import { Logo } from "./Logo";

const SOCIALS = [
  { label: "Instagram", icon: Instagram },
  { label: "Facebook", icon: Facebook },
  { label: "LinkedIn", icon: Linkedin },
  { label: "YouTube", icon: Youtube },
];

const linkClass =
  "text-sm text-primary-foreground/70 transition-colors hover:text-gold";

export function Footer() {
  return (
    <footer className="bg-navy text-primary-foreground">
      <div className="container-site grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10 lg:py-20">
        <div className="sm:col-span-2 lg:col-span-4">
          <a href="#home" aria-label="NORTHSTAR EDUCATION — back to top">
            <Logo />
          </a>
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-primary-foreground/70">
            {BRAND.description}
          </p>
          <ul className="mt-7 flex gap-3">
            {SOCIALS.map((social) => (
              <li key={social.label}>
                <a
                  href="#home"
                  aria-label={`${social.label} (placeholder link)`}
                  className="flex size-10 items-center justify-center rounded-full border border-primary-foreground/20 text-primary-foreground/80 transition-colors hover:border-gold hover:bg-gold hover:text-navy"
                >
                  <social.icon className="size-4" strokeWidth={1.7} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Quick links" className="lg:col-span-2">
          <h2 className="eyebrow font-sans text-gold">Quick links</h2>
          <ul className="mt-6 space-y-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={linkClass}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Courses" className="lg:col-span-3">
          <h2 className="eyebrow font-sans text-gold">Courses</h2>
          <ul className="mt-6 space-y-3">
            {COURSES.map((course) => (
              <li key={course.title}>
                <a href="#courses" className={linkClass}>
                  {course.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className="eyebrow font-sans text-gold">Contact</h2>
          <address className="mt-6 space-y-3 text-sm not-italic leading-relaxed text-primary-foreground/70">
            <p>
              {CONTACT.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
            <p>{CONTACT.phone}</p>
            <p className="break-all">{CONTACT.email}</p>
          </address>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10">
        <div className="container-site flex flex-col gap-2 py-6 text-xs text-primary-foreground/60 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} NORTHSTAR EDUCATION. All rights reserved.</p>
          <p>
            A portfolio concept by {BRAND.credit}. All names, figures, stories and contact details
            are fictional.
          </p>
        </div>
      </div>
    </footer>
  );
}
