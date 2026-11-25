import { Clock, Mail, MapPin, Phone } from "lucide-react";
import type { ReactNode } from "react";

import { CONTACT } from "@/lib/site-data";

import { EnquiryForm } from "./EnquiryForm";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

function Detail({
  icon,
  label,
  children,
}: {
  icon: ReactNode;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="flex gap-4">
      <span className="flex size-11 shrink-0 items-center justify-center rounded-md border bg-surface text-royal [&_svg]:size-5">
        {icon}
      </span>
      <div>
        <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
          {label}
        </dt>
        <dd className="mt-1.5 text-[0.95rem] leading-relaxed text-foreground">{children}</dd>
      </div>
    </div>
  );
}

export function Contact() {
  return (
    <section id="contact" className="bg-background py-20 lg:py-28">
      <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Reveal>
            <SectionHeading eyebrow="Contact" title="Let’s talk about your plans.">
              Visit the centre, call us, or send an enquiry and a counsellor will get back to you.
            </SectionHeading>
          </Reveal>

          <Reveal delay={80}>
            <dl className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-1">
              <Detail icon={<Phone strokeWidth={1.6} />} label="Phone">
                {CONTACT.phone}
              </Detail>
              <Detail icon={<Mail strokeWidth={1.6} />} label="Email">
                <span className="break-all">{CONTACT.email}</span>
              </Detail>
              <Detail icon={<MapPin strokeWidth={1.6} />} label="Address">
                {CONTACT.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </Detail>
              <Detail icon={<Clock strokeWidth={1.6} />} label="Opening hours">
                {CONTACT.hours.map((slot) => (
                  <span key={slot.days} className="flex justify-between gap-6">
                    <span>{slot.days}</span>
                    <span className="text-muted-foreground">{slot.time}</span>
                  </span>
                ))}
              </Detail>
            </dl>
            <p className="mt-6 text-xs text-muted-foreground">
              Placeholder contact details for this portfolio concept.
            </p>
          </Reveal>

          <Reveal delay={140}>
            <div
              role="img"
              aria-label="Map placeholder showing the centre’s location"
              className="map-grid relative mt-8 h-56 overflow-hidden rounded-lg border"
            >
              <span
                aria-hidden
                className="absolute left-0 top-[58%] h-3 w-full -rotate-6 bg-surface"
              />
              <span
                aria-hidden
                className="absolute left-[34%] top-0 h-full w-3 rotate-12 bg-surface"
              />
              <span className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-full flex-col items-center">
                <span className="rounded-md bg-navy px-3 py-1.5 text-xs font-semibold text-primary-foreground shadow-card">
                  NORTHSTAR EDUCATION
                </span>
                <MapPin className="mt-1 size-8 fill-gold text-navy" strokeWidth={1.4} />
              </span>
              <span className="absolute bottom-3 left-3 rounded bg-surface/90 px-2 py-1 text-[0.7rem] text-muted-foreground">
                Map placeholder
              </span>
            </div>
          </Reveal>
        </div>

        <Reveal delay={100} className="lg:col-span-7">
          <EnquiryForm />
        </Reveal>
      </div>
    </section>
  );
}
