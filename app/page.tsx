import Link from "next/link";
import Image from "next/image";
import { ForkKnife, NavigationArrow, ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { site } from "@/lib/site";
import { heroPhoto, gallery } from "@/lib/gallery";
import { SectionHeading } from "@/components/SectionHeading";
import { HoursLocation } from "@/components/HoursLocation";
import { FeatureRail } from "@/components/FeatureRail";
import { DarkAgaveBar } from "@/components/DarkAgaveBar";
import { Reveal } from "@/components/Reveal";
import { RestaurantJsonLd } from "@/components/JsonLd";

const sauces = ["Tomatillo", "Chili", "Jalapeño", "Pipian", "Habanero"];

export default function HomePage() {
  return (
    <>
      <RestaurantJsonLd />

      {/* MASTHEAD HERO - asymmetric split, full-bleed photo, crossing-letter type */}
      <section className="relative -mt-[76px] overflow-hidden">
        {/* desktop right photo, bled to edge */}
        <div className="absolute inset-y-0 right-0 hidden w-[44%] lg:block">
          <Image src={heroPhoto.src} alt={heroPhoto.alt} fill priority sizes="44vw" className="object-cover" />
          <span className="absolute inset-y-0 left-0 w-px bg-line/70" aria-hidden />
        </div>

        {/* vertical folio in far-left margin */}
        <span
          className="absolute left-3 top-1/2 hidden -translate-y-1/2 -rotate-90 text-[0.66rem] font-semibold uppercase tracking-[0.35em] text-ink-soft lg:block"
          aria-hidden
        >
          Pedro&rsquo;s &middot; Est. Alexandria
        </span>

        <div className="wrap-wide relative flex min-h-[86vh] items-center pt-[76px] md:min-h-[92vh]">
          <div className="w-full lg:w-[56%]">
            {/* mobile photo band */}
            <div className="relative -mx-6 mb-8 h-[42vh] overflow-hidden sm:-mx-10 lg:hidden">
              <Image src={heroPhoto.src} alt={heroPhoto.alt} fill priority sizes="100vw" className="object-cover" />
            </div>

            <p className="eyebrow">Issue No.01 &middot; Cocina Mexicana + Tequila Bar</p>

            {/* Right-aligned to the seam on desktop so the terracotta terminal letter
                overhangs onto the photo (the crossing-letter masthead). */}
            <h1 className="relative z-20 mt-4 text-[clamp(3.25rem,11vw,8.5rem)] leading-[0.88] text-ink lg:-mr-[4%] lg:text-right xl:-mr-[7%]">
              <span className="relative inline-block">
                <span
                  className="pointer-events-none absolute right-2 top-1/2 -z-10 hidden h-[135%] w-52 -translate-y-1/2 translate-x-1/4 rounded-full bg-[radial-gradient(closest-side,rgba(46,64,52,0.6),transparent)] blur-md lg:block"
                  aria-hidden
                />
                Pedro<span className="text-terracotta">&rsquo;s</span>
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-[1.5] text-ink-soft">
              A Mexican kitchen and agave bar in Alexandria, Louisiana. We grill, simmer, and
              pour everything in-house.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link href="/menu" className="btn btn-primary">
                <ForkKnife weight="fill" size={16} />
                View the Menu
              </Link>
              <a
                href={site.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-slide inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-ink"
              >
                <NavigationArrow weight="fill" size={16} className="text-terracotta" />
                Get Directions
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* THE EDITOR'S NOTE - about teaser */}
      <section className="border-t border-line py-20 md:py-28">
        <div className="wrap-wide grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
          <Reveal>
            <div className="flex items-start gap-5">
              <span className="numeral shrink-0 text-7xl md:text-8xl" aria-hidden>01</span>
              <div>
                <p className="text-xl leading-snug text-ink md:text-2xl">
                  <span className="font-display text-3xl md:text-4xl">Walk through our doors</span>{" "}
                  and you have entered new-wave Mexico. Our Chicano ambience, modern plates, and
                  made-here sauces are what make Pedro&rsquo;s worth the trip.
                </p>
                <p className="mt-5 max-w-xl leading-relaxed text-ink-soft">
                  Since our humble roots as a taqueria, we have brought our vision of Mexico to
                  Alexandria with flair, artistry, and service where everyone remembers your name.
                </p>
                <Link
                  href="/about"
                  className="link-slide mt-7 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-terracotta-deep"
                >
                  Read our story
                  <ArrowRight weight="bold" size={15} />
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <figure>
              <div className="overflow-hidden border border-line">
                <Image
                  src="/photos/interior-sign.jpg"
                  alt="A fresh drink in front of the Pedro's wall sign."
                  width={900}
                  height={1100}
                  sizes="(max-width: 1024px) 100vw, 34vw"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
              <figcaption className="plate-tag mt-3">Pl.01 &middot; The house</figcaption>
              <p className="mt-6 border-l border-agave/50 pl-5 font-display text-2xl italic leading-snug text-ink md:text-[1.75rem]">
                We grill, simmer, and pour everything in-house.
              </p>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* LAS FAVORITAS - zig-zag feature rail */}
      <section className="border-t border-line py-20 md:py-28">
        <div className="wrap-wide">
          <Reveal>
            <SectionHeading numeral="02" title="Las Favoritas" intro="The plates Alexandria keeps coming back for." />
          </Reveal>
          <FeatureRail />
          <div className="mt-16 text-center">
            <Link href="/menu" className="btn btn-ghost">
              See the Full Menu
              <ArrowRight weight="bold" size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* THE AGAVE BAR - dark immersive */}
      <DarkAgaveBar />

      {/* MARTES + SALSAS - light typographic band */}
      <section className="relative overflow-hidden border-t border-line py-20 md:py-28">
        <div className="pointer-events-none absolute -left-10 bottom-0 hidden h-2/3 w-[36%] opacity-[0.07] lg:block">
          <Image src="/photos/fajitas-skillet.jpg" alt="" fill sizes="36vw" className="object-cover" />
        </div>
        <div className="wrap-wide relative grid gap-12 md:grid-cols-2 md:gap-16">
          <div className="md:border-r md:border-line md:pr-16">
            <span className="numeral text-3xl">04</span>
            <h2 className="mt-2 text-6xl leading-[0.9] text-ink md:text-8xl">
              Martes
            </h2>
            <p className="mt-3 text-2xl text-ink-soft">Taco Tuesday at Pedro&rsquo;s</p>
            <p className="mt-5 max-w-sm leading-relaxed text-ink-soft">
              Bring the table. Every plate is finished with one of our five signature sauces,
              made fresh here every single day.
            </p>
          </div>

          <div>
            <p className="plate-tag">Salsas de la Casa</p>
            <ul className="mt-6">
              {sauces.map((s, i) => (
                <li key={s} className="flex items-baseline gap-4 border-b border-line py-4 first:border-t">
                  <span className="numeral text-xl">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-display text-2xl text-ink md:text-3xl">{s}</span>
                  <span className="ml-auto h-px w-8 bg-terracotta" aria-hidden />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* THE GALLERY - editorial masonry */}
      <section className="border-t border-line py-20 md:py-28">
        <div className="wrap-wide">
          <Reveal>
            <SectionHeading numeral="05" title="Plates &amp; Places" intro="A taste of the food, the bar, and the room." />
          </Reveal>
          <div className="mt-12 columns-1 gap-4 sm:columns-2 md:columns-3 [&>figure]:mb-4">
            {gallery.map((p, i) => (
              <figure key={p.src} className="group break-inside-avoid">
                <div className="overflow-hidden border border-line transition-[transform,box-shadow] duration-300 group-hover:-translate-y-1 group-hover:shadow-soft">
                  <Image
                    src={p.src}
                    alt={p.alt}
                    width={700}
                    height={i % 3 === 0 ? 900 : 600}
                    sizes="(max-width: 768px) 50vw, 30vw"
                    className="w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="plate-tag mt-2">Pl.{String(i + 1).padStart(2, "0")}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* VISITA - hours + map */}
      <section className="border-t border-line py-20 md:py-28">
        <div className="wrap-wide">
          <SectionHeading numeral="06" title="Come see us" intro="On N MacArthur Drive in Alexandria. Dine in, take out, or call ahead." />
          <div className="mt-12">
            <HoursLocation />
          </div>
        </div>
      </section>
    </>
  );
}
