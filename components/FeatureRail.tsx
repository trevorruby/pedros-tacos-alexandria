import Image from "next/image";
import { featureRail } from "@/lib/gallery";
import { Reveal } from "@/components/Reveal";

/** Las Favoritas: full-width zig-zag photo feature rows (not a card grid). */
export function FeatureRail() {
  return (
    <div className="mt-14 flex flex-col gap-16 md:gap-24">
      {featureRail.map((f, i) => {
        const flip = i % 2 === 1;
        return (
          <Reveal key={f.name}>
            <article className="group grid items-center gap-8 md:grid-cols-2 md:gap-14">
              <div className={`overflow-hidden rounded-card border border-line transition-[transform,box-shadow] duration-300 group-hover:-translate-y-1.5 group-hover:shadow-lift ${flip ? "md:order-2" : ""}`}>
                <Image
                  src={f.src}
                  alt={f.alt}
                  width={1200}
                  height={f.portrait ? 1500 : 900}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className={`w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${
                    f.portrait ? "aspect-[4/5]" : "aspect-[4/3]"
                  }`}
                />
              </div>

              <div className={flip ? "md:order-1 md:pr-6" : "md:pl-6"}>
                <span className="plate-tag">{f.n} / 04</span>
                <h3 className="mt-2 inline-block text-4xl md:text-5xl">
                  <span className="bg-gradient-to-r from-terracotta to-terracotta bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-300 group-hover:bg-[length:100%_1px]">
                    {f.name}
                  </span>
                </h3>
                <p className="mt-3 max-w-md leading-relaxed text-ink-soft">{f.desc}</p>
                <div className="mt-5 flex items-center gap-3">
                  <span className="h-px w-10 bg-agave" aria-hidden />
                  {f.price ? (
                    <span className="tabular text-sm font-semibold uppercase tracking-[0.14em] text-terracotta-deep">
                      from ${f.price}
                    </span>
                  ) : (
                    <span className="text-sm font-semibold uppercase tracking-[0.14em] text-ink-soft">
                      Ask your server
                    </span>
                  )}
                </div>
              </div>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}
