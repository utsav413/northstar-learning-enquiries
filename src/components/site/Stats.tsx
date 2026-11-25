import { STATS } from "@/lib/site-data";

import { Reveal } from "./Reveal";

export function Stats() {
  return (
    <section aria-label="NORTHSTAR at a glance" className="border-b bg-surface">
      <div className="container-site py-12 lg:py-14">
        <Reveal>
          <dl className="grid grid-cols-2 gap-y-10 lg:grid-cols-4 lg:divide-x">
            {STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse px-2 text-center lg:px-8">
                <dt className="mt-2 text-sm font-medium text-muted-foreground">{stat.label}</dt>
                <dd className="font-display text-4xl font-medium text-foreground sm:text-5xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-9 text-center text-xs text-muted-foreground">
            Sample figures shown for this portfolio concept — not verified claims.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
