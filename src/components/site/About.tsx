import aboutCounselling from "@/assets/about-counselling.webp";
import { ABOUT_POINTS } from "@/lib/site-data";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function About() {
  return (
    <section id="about" className="bg-background py-20 lg:py-28">
      <div className="container-site grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal className="relative lg:col-span-5">
          <div
            aria-hidden
            className="absolute -left-4 -top-4 h-28 w-28 border-l-2 border-t-2 border-gold"
          />
          <img
            src={aboutCounselling}
            alt="A counsellor talking a student through university brochures at her desk"
            width={900}
            height={1350}
            loading="lazy"
            decoding="async"
            className="relative aspect-[4/5] w-full rounded-lg object-cover shadow-card"
          />
          <figure className="relative -mt-16 ml-auto mr-0 max-w-[19rem] rounded-lg bg-navy p-6 text-primary-foreground shadow-lift sm:-mr-6">
            <blockquote className="font-display text-lg leading-snug">
              “Every student deserves advice that is honest, personal and unhurried.”
            </blockquote>
            <figcaption className="mt-3 text-xs uppercase tracking-[0.18em] text-gold">
              Our counselling promise
            </figcaption>
          </figure>
        </Reveal>

        <div className="lg:col-span-7">
          <Reveal>
            <SectionHeading eyebrow="About Us" title="Guiding Ambition. Creating Opportunities.">
              NORTHSTAR EDUCATION is a student-focused education and overseas counselling centre. We
              prepare students for English proficiency tests and guide them, step by step, from the
              first conversation about studying abroad to the day they receive their offer.
            </SectionHeading>
          </Reveal>

          <ul className="mt-12 grid gap-x-10 gap-y-9 sm:grid-cols-2">
            {ABOUT_POINTS.map((point, index) => (
              <li key={point.title}>
                <Reveal delay={index * 80} className="border-t pt-6">
                  <point.icon className="size-6 text-royal" strokeWidth={1.5} />
                  <h3 className="mt-4 font-sans text-base font-semibold tracking-normal">
                    {point.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{point.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
