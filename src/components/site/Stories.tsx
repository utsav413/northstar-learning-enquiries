import { Quote } from "lucide-react";

import { STORIES } from "@/lib/site-data";
import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Stories() {
  return (
    <section id="success" className="border-y bg-surface py-20 lg:py-28">
      <div className="container-site">
        <Reveal>
          <SectionHeading
            eyebrow="Student Success"
            title="Stories that begin with one conversation."
          >
            A glimpse of the journeys we hope to make possible.
          </SectionHeading>
        </Reveal>

        <ul className="mt-14 grid gap-5 lg:grid-cols-2 lg:grid-rows-2">
          {STORIES.map((story, index) => {
            const featured = index === 0;
            return (
              <li key={story.name} className={cn(featured && "lg:row-span-2")}>
                <Reveal delay={index * 90} className="h-full">
                  <figure
                    className={cn(
                      "flex h-full flex-col justify-between rounded-lg p-8 lg:p-10",
                      featured
                        ? "bg-navy text-primary-foreground shadow-lift"
                        : "border bg-background",
                    )}
                  >
                    <div>
                      <Quote
                        aria-hidden
                        className={cn("size-8", featured ? "text-gold" : "text-royal")}
                        strokeWidth={1.4}
                      />
                      <blockquote
                        className={cn(
                          "mt-6 font-display leading-snug",
                          featured ? "text-2xl sm:text-3xl lg:text-[2rem]" : "text-xl",
                        )}
                      >
                        “{story.quote}”
                      </blockquote>
                    </div>
                    <figcaption className="mt-9 flex items-center gap-4">
                      <img
                        src={story.portrait}
                        alt={`Portrait of ${story.name}`}
                        width={240}
                        height={240}
                        loading="lazy"
                        decoding="async"
                        className={cn(
                          "size-14 rounded-full object-cover ring-2 ring-offset-2",
                          featured
                            ? "ring-gold ring-offset-navy"
                            : "ring-border ring-offset-background",
                        )}
                      />
                      <span>
                        <span className="block font-semibold">{story.name}</span>
                        <span
                          className={cn(
                            "mt-0.5 block text-sm",
                            featured ? "text-primary-foreground/70" : "text-muted-foreground",
                          )}
                        >
                          {story.detail}
                        </span>
                      </span>
                    </figcaption>
                  </figure>
                </Reveal>
              </li>
            );
          })}
        </ul>

        <p className="mt-8 text-xs text-muted-foreground">
          Illustrative stories for this portfolio concept. The students, portraits and quotes are
          fictional and are not genuine reviews.
        </p>
      </div>
    </section>
  );
}
