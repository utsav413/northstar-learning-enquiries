import { ArrowRight, CalendarCheck, Check } from "lucide-react";

import heroStudent from "@/assets/hero-student.webp";
import { Button } from "@/components/ui/button";
import { TRUST_POINTS } from "@/lib/site-data";

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-navy text-primary-foreground">
      <div aria-hidden className="hero-glow pointer-events-none absolute inset-0" />
      <div className="container-site relative grid items-center gap-14 pb-20 pt-12 lg:grid-cols-12 lg:gap-10 lg:pb-28 lg:pt-20">
        <div className="animate-rise lg:col-span-6">
          <p className="eyebrow flex items-center gap-3 text-gold">
            <span aria-hidden className="h-px w-8 bg-current" />
            Your future. Our guidance.
          </p>
          <h1 className="mt-6 text-[2.75rem] leading-[1.04] sm:text-6xl lg:text-[4.25rem]">
            Your Global Journey <em className="font-normal text-gold">Starts Here.</em>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-primary-foreground/75">
            Prepare with confidence, explore international opportunities and take the next step
            towards your dream university.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="gold" size="xl">
              <a href="#courses">
                Explore Our Courses
                <ArrowRight />
              </a>
            </Button>
            <Button asChild variant="onDark" size="xl">
              <a href="#contact">Book Free Counselling</a>
            </Button>
          </div>

          <ul className="mt-10 flex flex-col gap-3 border-t border-primary-foreground/15 pt-7 text-sm font-medium text-primary-foreground/85 sm:flex-row sm:flex-wrap sm:gap-x-7">
            {TRUST_POINTS.map((point) => (
              <li key={point} className="flex items-center gap-2.5">
                <span className="flex size-5 items-center justify-center rounded-full bg-gold/15 text-gold">
                  <Check className="size-3" strokeWidth={3} />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div
          className="relative mx-auto w-full max-w-md animate-rise lg:col-span-6 lg:ml-auto lg:mr-0 lg:max-w-[30rem]"
          style={{ animationDelay: "150ms" }}
        >
          <div
            aria-hidden
            className="absolute -bottom-4 -right-4 left-10 top-10 rounded-lg border border-gold/60"
          />
          <img
            src={heroStudent}
            alt="A student holding a notebook in a bright, modern university atrium"
            width={1000}
            height={1500}
            fetchPriority="high"
            decoding="async"
            className="relative aspect-[4/5] w-full rounded-lg object-cover object-top shadow-lift"
          />
          <div className="absolute -left-3 bottom-8 flex max-w-[15.5rem] items-center gap-3.5 rounded-lg bg-surface p-4 text-foreground shadow-lift sm:-left-10">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-md bg-navy text-gold">
              <CalendarCheck className="size-5" />
            </span>
            <span>
              <span className="block text-sm font-semibold leading-tight">
                Free counselling session
              </span>
              <span className="mt-1 block text-xs text-muted-foreground">
                One-to-one · Mon – Sat
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
