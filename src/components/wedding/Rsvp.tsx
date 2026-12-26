import { RSVP_FORM_URL } from "@/lib/wedding";
import { Ornament, SectionHeading } from "./Ornament";
import { Reveal } from "./Reveal";

export function Rsvp() {
  return (
    <section id="rsvp" className="scroll-mt-20 bg-secondary/50 px-5 py-20 sm:px-8 sm:py-28">
      <Reveal>
        <SectionHeading eyebrow="We would love to see you" title="RSVP" />
      </Reveal>
      <Reveal delay={100}>
        <div className="mx-auto mt-10 grid max-w-5xl overflow-hidden rounded-2xl border border-gold/40 bg-card shadow-soft lg:grid-cols-[280px_minmax(0,1fr)]">
          <div className="flex flex-col justify-center border-b border-gold/30 bg-secondary/30 px-6 py-8 text-center sm:px-8 lg:border-r lg:border-b-0 lg:py-12">
            <p className="eyebrow text-gold-deep">A celebration of togetherness</p>
            <h3 className="mt-4 font-display text-3xl italic leading-tight text-primary sm:text-4xl">
              Your presence would mean the world to us.
            </h3>
            <Ornament className="my-6" />
            <p className="text-sm leading-relaxed text-muted-foreground">
              Kindly let us know if you’ll join our celebrations. Share your reply using the form here.
            </p>
            <p className="mt-5 font-script text-3xl text-primary">With love</p>
            <p className="mt-1 font-display text-xl text-primary">Saurav &amp; Tannu</p>
          </div>
          <div className="min-w-0 px-1 py-4 sm:px-4 sm:py-6">
            <p className="mb-3 px-4 text-center text-xs leading-relaxed text-muted-foreground">
              Scroll within the form and tap Submit to send your reply.
            </p>
            <iframe
              title="Wedding RSVP Google Form"
              src={`${RSVP_FORM_URL}?embedded=true`}
              className="h-[720px] w-full border-0 sm:h-[800px]"
              loading="lazy"
            />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
