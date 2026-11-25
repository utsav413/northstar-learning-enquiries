import { REASONS } from "@/lib/site-data";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-background py-20 lg:py-28">
      <div className="container-site">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Why Choose Us"
            title="Thoughtful guidance, from first class to final offer."
          >
            Six commitments that shape how we teach, counsel and support every student.
          </SectionHeading>
        </Reveal>

        <Reveal className="mt-14">
          <ul className="grid gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {REASONS.map((reason, index) => (
              <li
                key={reason.title}
                className="group bg-surface p-8 transition-colors duration-300 hover:bg-navy lg:p-10"
              >
                <div className="flex items-center justify-between">
                  <reason.icon
                    className="size-7 text-royal transition-colors duration-300 group-hover:text-gold"
                    strokeWidth={1.4}
                  />
                  <span className="font-display text-sm text-muted-foreground transition-colors duration-300 group-hover:text-primary-foreground/50">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-8 text-xl transition-colors duration-300 group-hover:text-primary-foreground">
                  {reason.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground transition-colors duration-300 group-hover:text-primary-foreground/75">
                  {reason.text}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
