import ganesha from "@/assets/ganesha.webp.asset.json";

export function Blessing() {
  return (
    <div className="bg-page px-5 pb-2 pt-8 text-center sm:pt-10">
      <img src={ganesha.url} alt="Lord Ganesha" width={320} height={320} className="mx-auto size-20 object-contain mix-blend-darken sm:size-24" />
      <p className="mt-2 font-display text-lg tracking-wide text-gold-deep sm:text-xl">Om Ganeshay Namah</p>
      <div aria-hidden="true" className="mx-auto mt-4 h-px w-16 bg-gold/50" />
    </div>
  );
}