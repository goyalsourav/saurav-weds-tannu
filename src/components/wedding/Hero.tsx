import { heroImage } from "@/lib/wedding";
import { ScratchDate } from "./ScratchDate";
import { Ornament } from "./Ornament";
import { Reveal } from "./Reveal";

export function Hero() {
  return (
    <section id="top" className="bg-page relative overflow-hidden px-5 pb-20 pt-10 sm:px-8 lg:pt-16">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal className="order-2 text-center lg:order-1">
          <p className="eyebrow text-gold-deep">Together with their families</p>
          <h1 className="mt-6 font-script text-6xl leading-[1.05] text-primary sm:text-7xl xl:text-8xl">
            <span className="font-display">Saurav</span> <span className="text-gold-gradient font-display text-4xl italic sm:text-5xl">&amp;</span>{" "}
            <span className="font-display">Tannu</span>
          </h1>
          <p className="mt-6 font-display text-xl italic text-foreground/80 sm:text-2xl">
            request the honour of your presence at their wedding celebrations
          </p>
          <Ornament className="mt-8" />
          <ScratchDate />
          <a
            href="#rsvp"
            className="eyebrow mt-10 inline-flex items-center justify-center rounded-full bg-primary px-9 py-4 text-primary-foreground shadow-soft transition-transform duration-300 hover:-translate-y-0.5 hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            RSVP
          </a>
        </Reveal>

        <Reveal className="order-1 lg:order-2" delay={150}>
          <div className="float-slow mx-auto w-full max-w-[19rem] sm:max-w-sm lg:max-w-md">
            <div className="arch border border-gold/70 p-2 shadow-soft sm:p-3">
              <div className="arch overflow-hidden border border-gold/40 bg-card">
                <img
                  src={heroImage}
                  alt="Illustration of Saurav and Tannu under a floral palace pavilion"
                  width={1000}
                  height={1333}
                  fetchPriority="high"
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
