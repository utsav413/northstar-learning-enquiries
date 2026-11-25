import { ArrowRight } from "lucide-react";

import campusEvening from "@/assets/campus-evening.webp";
import { Button } from "@/components/ui/button";

import { Reveal } from "./Reveal";

export function CallToAction() {
  return (
    <section className="relative isolate overflow-hidden bg-navy text-primary-foreground">
      <img
        src={campusEvening}
        alt=""
        width={1536}
        height={1024}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-10 size-full object-cover"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-navy/80" />
      <Reveal className="container-site py-24 text-center lg:py-32">
        <p className="eyebrow text-gold">Free counselling</p>
        <h2 className="mx-auto mt-6 max-w-3xl text-4xl leading-[1.08] sm:text-5xl lg:text-6xl">
          Your Next Chapter Begins Today.
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-primary-foreground/80">
          Let’s create a plan that brings your international education goals closer.
        </p>
        <Button asChild variant="gold" size="xl" className="mt-10 h-14 px-8 text-base">
          <a href="#contact">
            Book Your Free Counselling Session
            <ArrowRight />
          </a>
        </Button>
      </Reveal>
    </section>
  );
}
