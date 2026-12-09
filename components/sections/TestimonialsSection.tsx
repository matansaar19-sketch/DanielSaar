"use client";

import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useState } from "react";
import { figma } from "@/lib/figma-assets";
import { siteOperator } from "@/lib/legal/site-operator";
import { AnimatedButton } from "@/components/AnimatedButton";
import { WHATSAPP_MESSAGES, whatsappUrl } from "@/lib/whatsapp";
import { useEmblaAutoplayPlugin, useEmblaAutoplaySync } from "@/lib/use-embla-autoplay";
import { useEmblaKeyboard } from "@/lib/use-embla-keyboard";

export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  role: string;
  initial: string;
};

function QuoteCard({ t }: { t: Testimonial }) {
  return (
    <article className="flex h-full min-h-[220px] w-full max-w-[310px] flex-col items-end gap-4 rounded-lg border border-ink/20 bg-white p-4 shadow-[0px_4px_2px_rgba(0,0,0,0.25)] transition-shadow duration-300 hover:shadow-[0px_12px_28px_rgba(233,140,0,0.2)]">
      <div className="size-[45px] shrink-0">
        <picture>
          <source media="(min-width: 1024px)" srcSet={figma.quote.desktop} />
          <img src={figma.quote.mobile} alt="" className="size-full object-contain" />
        </picture>
      </div>
      <blockquote className="text-right text-lg text-ink lg:text-xl">
        <p>{t.quote}</p>
      </blockquote>
      <footer className="mt-auto flex w-full items-start justify-end gap-4">
        <div className="text-right">
          <p className="font-semibold text-ink">{t.name}</p>
          <p className="text-xs text-ink">{t.role}</p>
        </div>
        <div className="flex size-12 shrink-0 items-center justify-center rounded-full border border-ink/30 text-xl font-bold text-ink-soft" aria-hidden>
          {t.initial}
        </div>
      </footer>
    </article>
  );
}

/** Mobile-only carousel — centered card with peek of neighbors, loop + dots. */
function MobileTestimonialsCarousel({ items }: { items: Testimonial[] }) {
  const autoplay = useEmblaAutoplayPlugin({ delay: 4500 });
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { align: "center", loop: true, direction: "rtl", containScroll: "trimSnaps" },
    [autoplay],
  );
  useEmblaAutoplaySync(emblaApi);
  const [selected, setSelected] = useState(0);
  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelected(emblaApi.selectedScrollSnap());
  }, [emblaApi]);
  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  useEmblaKeyboard(emblaApi);

  return (
    <div
      className="-mx-4 w-[calc(100%+2rem)] sm:-mx-8 sm:w-[calc(100%+4rem)] lg:hidden"
      role="region"
      aria-roledescription="carousel"
      aria-label="חוות דעת"
      tabIndex={0}
    >
      <div className="overflow-hidden px-1 py-2" ref={emblaRef}>
        <div className="flex touch-pan-y items-stretch">
          {items.map((t, i) => (
            <div
              className={`flex min-w-0 shrink-0 grow-0 basis-[88%] px-1 transition-opacity duration-300 sm:basis-[86%] ${
                selected === i ? "opacity-100" : "opacity-50"
              }`}
              key={t.id}
            >
              <div className="flex h-full w-full justify-center py-1">
                <QuoteCard t={t} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mx-4 mt-4 flex justify-center gap-2 sm:mx-8" role="tablist" aria-label="מעבר בין חוות דעת">
        {items.map((_, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={selected === i}
            className={`h-2.5 rounded-full transition-all duration-300 ${selected === i ? "w-6 bg-[#e98c00]" : "w-2.5 bg-slate-300"}`}
            onClick={() => emblaApi?.scrollTo(i)}
            aria-label={`מעבר לחוות דעת ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

export function TestimonialsSection({ items }: { items: Testimonial[] }) {
  return (
    <section aria-labelledby="testimonials-heading" className="relative overflow-hidden bg-white px-4 py-16 sm:px-8 lg:py-[140px]">
      {/* Decorative oversized quote mark */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-6 right-[6%] select-none text-[220px] font-extrabold leading-none text-accent opacity-[0.08] lg:-top-10 lg:text-[520px]"
      >
        &rdquo;
      </span>
      <div className="relative mx-auto flex max-w-[1920px] flex-col gap-10 lg:gap-16">
        <h2 id="testimonials-heading" className="text-center text-3xl font-bold text-ink lg:text-[42px]">
          חוות דעת
        </h2>
        <MobileTestimonialsCarousel items={items} />
        <div className="hidden flex-wrap items-stretch justify-center gap-8 lg:flex lg:gap-10">
          {items.map((t) => (
            <div key={t.id} className="flex w-full max-w-[310px]">
              <QuoteCard t={t} />
            </div>
          ))}
        </div>
        <a
          href={siteOperator.googleReviewsUrl}
          className="inline-flex items-center justify-center gap-2 text-xl font-semibold text-ink transition-opacity hover:opacity-80"
          target="_blank"
          rel="noopener noreferrer"
        >
          <picture>
            <source media="(min-width: 1024px)" srcSet={figma.linkOut.desktop} />
            <img src={figma.linkOut.mobile} alt="" width={24} height={24} className="size-6" />
          </picture>
          צפו בכל הביקורות בגוגל
        </a>
        {/* Second WhatsApp entry point: the lower half of the page had none */}
        <AnimatedButton
          href={whatsappUrl(WHATSAPP_MESSAGES.hero)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="ליצירת קשר בוואטסאפ"
          className="mx-auto inline-flex h-12 w-full max-w-[340px] items-center justify-center gap-1 rounded-lg px-5 py-3 text-lg font-semibold"
        >
          <span>ליצירת קשר בוואטסאפ</span>
          <img src={figma.waHeroButton} alt="" width={24} height={24} className="size-6 shrink-0" aria-hidden />
        </AnimatedButton>
      </div>
    </section>
  );
}
