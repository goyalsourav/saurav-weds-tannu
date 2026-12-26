import { FAMILIES } from "@/lib/wedding";
import { SectionHeading } from "./Ornament";
import { Reveal } from "./Reveal";

export function Families() {
  return (
    <section id="families" className="scroll-mt-20 px-5 py-20 sm:px-8 sm:py-28">
      <Reveal>
        <SectionHeading eyebrow="With the blessings of" title="Our Families" />
      </Reveal>
      <div className="mx-auto mt-14 grid max-w-5xl gap-8 md:grid-cols-2">
        {FAMILIES.map((f, i) => (
          <Reveal key={f.name} delay={i * 150}>
            <article className="relative isolate h-full overflow-hidden rounded-t-[10rem] border border-gold/60 bg-card px-6 pb-12 pt-20 text-center shadow-soft transition-transform duration-500 hover:-translate-y-1 sm:px-10">
              <img
                src={f.watermark}
                alt=""
                aria-hidden="true"
                loading="lazy"
                width={512}
                height={768}
                className="pointer-events-none absolute bottom-4 left-1/2 z-0 h-[72%] w-auto max-w-none -translate-x-1/2 object-contain opacity-[0.12]"
              />
              <div className="relative z-10">
                <h3 className="font-display text-6xl text-primary">{f.name}</h3>
                <p className="eyebrow mt-8 text-gold-deep">{f.relation}</p>
                <ul className="mt-3 space-y-1 font-display text-xl text-foreground sm:text-2xl">
                  {f.parents.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <span className="mx-auto mt-8 block h-px w-16 bg-gold/70" aria-hidden />
                <p className="eyebrow mt-8 text-gold-deep">{f.grandRelation}</p>
                <ul className="mt-3 space-y-1 font-display text-lg text-foreground/85 sm:text-xl">
                  {f.grandparents.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
