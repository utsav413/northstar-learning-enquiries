import { ArrowUpRight } from "lucide-react";

import { prefillEnquiry } from "@/lib/enquiry";
import { DESTINATIONS } from "@/lib/site-data";
import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Destinations() {
  return (
    <section id="study-abroad" className="bg-navy py-20 text-primary-foreground lg:py-28">
      <div className="container-site">
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            onDark
            eyebrow="Study Abroad"
            title="Your Dream Destination Is Within Reach."
          />
          <p className="max-w-sm text-base leading-relaxed text-primary-foreground/75">
            Compare countries, courses and costs with a counsellor who helps you choose what is
            right for you.
          </p>
        </Reveal>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
          {DESTINATIONS.map((destination, index) => {
            const featured = index === 0;
            return (
              <li
                key={destination.name}
                className={cn(featured && "sm:col-span-2 lg:row-span-2")}
              >
                <Reveal delay={index * 70} className="h-full">
                  <a
                    href="#contact"
                    onClick={() => prefillEnquiry({ destination: destination.name })}
                    className={cn(
                      "group relative flex h-full min-h-80 flex-col justify-end overflow-hidden rounded-lg",
                      featured ? "lg:min-h-[41rem]" : "lg:min-h-0 lg:aspect-[4/5]",
                    )}
                  >
                    <img
                      src={destination.image}
                      alt={`University campus in ${destination.name}`}
                      width={720}
                      height={1080}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <span
                      aria-hidden
                      className="absolute inset-0 bg-linear-to-t from-navy via-navy/45 to-transparent"
                    />
                    <span className={cn("relative block p-6", featured && "lg:p-9")}>
                      <span
                        className={cn(
                          "block font-display",
                          featured ? "text-3xl lg:text-4xl" : "text-2xl",
                        )}
                      >
                        {destination.name}
                      </span>
                      <span
                        className={cn(
                          "mt-2 block text-sm leading-relaxed text-primary-foreground/80",
                          featured && "max-w-md lg:text-base",
                        )}
                      >
                        {destination.text}
                      </span>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-gold">
                        Learn More
                        <span className="sr-only"> about studying in {destination.name}</span>
                        <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </span>
                  </a>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
