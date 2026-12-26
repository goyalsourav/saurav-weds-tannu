import { CalendarDays, Clock, MapPin } from "lucide-react";
import { EVENTS } from "@/lib/wedding";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./Ornament";
import { Reveal } from "./Reveal";

export function Events() {
  return (
    <section id="events" className="scroll-mt-20 bg-secondary/50 px-5 py-20 sm:px-8 sm:py-28">
      <Reveal>
        <SectionHeading eyebrow="Five days of celebration" title="The Celebrations" />
      </Reveal>
      <div className="mx-auto mt-16 max-w-5xl space-y-20 sm:space-y-28">
        {EVENTS.map((e, i) => (
          <article
            key={e.id}
            className="grid items-center gap-8 md:grid-cols-2 md:gap-16"
          >
            <Reveal className={cn(i % 2 === 1 && "md:order-2")}>
              <div className="float-slow mx-auto w-full max-w-[17rem] sm:max-w-xs" style={{ animationDelay: `${-i * 1.2}s` }}>
                <div className="arch border border-gold/70 p-2 shadow-soft">
                  <div className="arch overflow-hidden bg-card">
                    <img
                      src={e.image}
                      alt={e.alt}
                      width={1000}
                      height={1250}
                      loading="lazy"
                      className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                </div>
              </div>
            </Reveal>
            <Reveal delay={150} className="text-center md:text-left">
              <h3 className="font-display text-4xl font-medium text-primary sm:text-5xl">
                {e.name}
              </h3>
              <p className="mt-4 font-display text-xl italic text-foreground/80">{e.tagline}</p>
              <dl className="mt-7 inline-flex flex-col gap-3 text-left text-base text-foreground">
                <div className="flex items-center gap-3">
                  <CalendarDays className="size-4 shrink-0 text-gold-deep" aria-hidden />
                  <dd>
                    {e.weekday}, {e.date}
                  </dd>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="size-4 shrink-0 text-gold-deep" aria-hidden />
                  <dd>{e.time}</dd>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="size-4 shrink-0 text-gold-deep" aria-hidden />
                  <dd>{e.venue}</dd>
                </div>
              </dl>
            </Reveal>
          </article>
        ))}
      </div>
    </section>
  );
}
