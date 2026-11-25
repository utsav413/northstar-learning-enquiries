import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { prefillEnquiry } from "@/lib/enquiry";
import { COURSES } from "@/lib/site-data";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Courses() {
  return (
    <section id="courses" className="border-y bg-surface py-20 lg:py-28">
      <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <Reveal className="lg:sticky lg:top-28">
            <SectionHeading eyebrow="Courses" title="Preparation that fits your goal.">
              Four focused programmes, taught in small batches and built around regular feedback.
            </SectionHeading>
            <Button asChild variant="navy" size="xl" className="mt-8">
              <a href="#contact">Talk to a counsellor</a>
            </Button>
          </Reveal>
        </div>

        <ul className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
          {COURSES.map((course, index) => (
            <li key={course.title}>
              <Reveal delay={(index % 2) * 90} className="h-full">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-lg border bg-background p-7 transition-all duration-300 hover:-translate-y-1 hover:border-transparent hover:bg-surface hover:shadow-lift sm:p-8">
                  <span
                    aria-hidden
                    className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100"
                  />
                  <div className="flex items-start justify-between">
                    <span className="flex size-12 items-center justify-center rounded-md bg-navy text-gold">
                      <course.icon className="size-5" strokeWidth={1.6} />
                    </span>
                    <span className="font-display text-sm text-muted-foreground">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-7 text-2xl">{course.title}</h3>
                  <p className="mt-2 text-sm font-semibold text-royal">{course.summary}</p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {course.text}
                  </p>
                  <a
                    href="#contact"
                    onClick={() => prefillEnquiry({ course: course.title })}
                    className="mt-7 inline-flex items-center gap-1.5 self-start border-b border-foreground/25 pb-1 text-sm font-semibold transition-colors hover:border-gold-deep hover:text-gold-deep"
                  >
                    Learn More
                    <span className="sr-only"> about {course.title}</span>
                    <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
