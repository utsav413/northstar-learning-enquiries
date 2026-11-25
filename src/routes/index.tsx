import { createFileRoute } from "@tanstack/react-router";

import { About } from "@/components/site/About";
import { CallToAction } from "@/components/site/CallToAction";
import { Contact } from "@/components/site/Contact";
import { Courses } from "@/components/site/Courses";
import { Destinations } from "@/components/site/Destinations";
import { Footer } from "@/components/site/Footer";
import { Hero } from "@/components/site/Hero";
import { Navbar } from "@/components/site/Navbar";
import { Stats } from "@/components/site/Stats";
import { Stories } from "@/components/site/Stories";
import { WhyChooseUs } from "@/components/site/WhyChooseUs";

const TITLE = "NORTHSTAR EDUCATION — IELTS, PTE & Study Abroad Counselling";
const DESCRIPTION =
  "Your global journey starts here. IELTS and PTE coaching, spoken English and study abroad counselling with personalised guidance. Book a free counselling session.";

// No og:image here: the hero is a bundled asset, so hosting supplies the share preview.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-gold focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-navy"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Stats />
        <About />
        <Courses />
        <Destinations />
        <WhyChooseUs />
        <Stories />
        <CallToAction />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
