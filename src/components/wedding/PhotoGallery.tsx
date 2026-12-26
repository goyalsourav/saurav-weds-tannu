import { COUPLE_PHOTOS } from "@/lib/wedding";
import { useEffect, useState } from "react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { Ornament, SectionHeading } from "./Ornament";

export function PhotoGallery() {
  const [api, setApi] = useState<CarouselApi>();
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    if (!api) return;
    const update = () => setSelected(api.selectedScrollSnap());
    update();
    api.on("select", update);
    api.on("reInit", update);
    return () => {
      api.off("select", update);
      api.off("reInit", update);
    };
  }, [api]);
  return (
    <section id="our-moments" aria-label="Our moments" className="overflow-hidden bg-page px-5 py-20 sm:px-8 sm:py-28">
      <Reveal>
        <SectionHeading eyebrow="Two hearts, one beautiful journey" title="A little glimpse of us" />
        <p className="mx-auto mt-6 max-w-lg text-center font-display text-xl italic text-muted-foreground sm:text-2xl">
          A few moments to cherish, a lifetime to look forward to.
        </p>
      </Reveal>
      <Reveal className="mx-auto mt-10 max-w-3xl sm:mt-14">
        <Carousel setApi={setApi} opts={{ loop: true }} aria-label="Couple photos">
          <CarouselContent className="ml-0">
            {COUPLE_PHOTOS.map((photo, index) => (
              <CarouselItem key={photo.image} aria-label={`Photo ${index + 1} of ${COUPLE_PHOTOS.length}`} className="pl-0 px-3 py-5 sm:px-7">
                <figure className="border border-gold/60 bg-card p-2 pb-5 shadow-soft sm:p-3 sm:pb-7">
                  <div className="flex h-[400px] items-center justify-center overflow-hidden bg-secondary/30 sm:h-[540px]">
                    <img src={photo.image} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" className="block h-full w-full object-contain" />
                  </div>
                  <div aria-hidden="true" className="mx-auto mt-3 h-px w-8 bg-gold/60 sm:mt-4" />
                </figure>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="mt-3 flex items-center justify-center gap-3 sm:gap-5">
            <CarouselPrevious className="static size-10 translate-y-0 border-gold/60 text-primary" />
            <div className="flex items-center gap-1" aria-label="Choose a photo">
              {COUPLE_PHOTOS.map((photo, index) => (
                <Button key={photo.image} variant="ghost" size="icon-sm" aria-label={`Show photo ${index + 1}`} aria-pressed={selected === index} onClick={() => api?.scrollTo(index)} className="size-8 rounded-full">
                  <span className={cn("size-2 rounded-full transition-all", selected === index ? "w-5 bg-primary" : "bg-gold/60")} />
                </Button>
              ))}
            </div>
            <CarouselNext className="static size-10 translate-y-0 border-gold/60 text-primary" />
          </div>
        </Carousel>
      </Reveal>
      <Reveal className="mt-12 sm:mt-16">
        <Ornament />
      </Reveal>
    </section>
  );
}