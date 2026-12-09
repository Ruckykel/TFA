import React from "react";
import Link from "next/link";
import Image from "next/image";
import { StartProjectCta } from "../StartProjectCta";
import { WorkTile } from "../WorkTile";
import { serviceDetails, type ServiceSlug } from "../../data/copy";
import { works, type Category } from "../../data/works";
import { ShortsGrid } from "../ShortsGrid";

/** Section headings when a page shows more than one category. */
const sectionTitle: Record<Category, string> = {
  film: "Videos",
  shorts: "Shorts",
  photography: "Photography",
  design: "Design",
  strategy: "Creative Direction",
};

/**
 * Shared template for the four service pages. Per the client meeting: a
 * cover image carrying only the essential text, then straight into the work
 * for that discipline. Tiles without media yet render as placeholders and
 * become links as soon as a project gets an `href` in data/works.ts.
 */
export function ServiceDetail({ slug }: { slug: ServiceSlug }) {
  const service = serviceDetails.find((s) => s.slug === slug);
  if (!service) return null;

  // One group per category, in the order the service lists them, so Film
  // and Shorts sit apart on the Film & Video page.
  const groups = service.categories
    .map((category) => ({ category, items: works.filter((w) => w.category === category) }))
    .filter((g) => g.items.length > 0);
  const others = serviceDetails.filter((s) => s.slug !== slug);

  return (
    <main>
      {/* Cover */}
      <section className="px-4 pt-24 md:px-6 md:pt-28">
        <div className="relative h-[62vh] min-h-[420px] w-full overflow-hidden border-2 border-black bg-elevated md:h-[72vh]">
          {service.image.portrait ? (
            /* Artwork shown whole on the right, over a blurred wash of itself */
            <>
              <Image
                src={service.image.src}
                alt=""
                fill
                priority
                sizes="100vw"
                className="object-cover object-[center_20%] md:scale-110 md:blur-2xl"
              />
              {/* Width follows from the height, so the artwork is never cropped */}
              <div className="absolute inset-y-10 right-10 hidden md:flex">
                <div className="relative aspect-[4/5] h-full shadow-elevated">
                  <Image
                    src={service.image.src}
                    alt={service.image.alt}
                    fill
                    priority
                    sizes="40vw"
                    className="object-contain"
                  />
                </div>
              </div>
            </>
          ) : (
            <Image
              src={service.image.src}
              alt={service.image.alt}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/0" />
          <div className="absolute inset-x-0 bottom-0 p-6 md:p-10">
            <p className="text-xs uppercase tracking-[0.3em] text-accent">
              {service.title}
            </p>
            <h1 className="headline rise-in mt-4 max-w-4xl text-[clamp(2rem,5vw,4.5rem)] font-medium text-white">
              {service.headline}
            </h1>
          </div>
        </div>
      </section>

      {/* One line — the cover carries the rest */}
      <section className="py-8 md:py-10">
        <div className="container-wide">
          <p className="max-w-2xl text-base leading-relaxed text-muted md:text-lg">
            {service.intro}
          </p>
        </div>
      </section>

      {/* The work, one section per category; shorts play on the page */}
      {groups.map(({ category, items }) => (
        <section
          key={category}
          className="border-t border-border py-10 md:py-14"
          aria-labelledby={`work-${category}`}
        >
          <div className="container-wide">
            <div className="flex items-baseline justify-between gap-6">
              <h2 id={`work-${category}`} className="headline flex items-center gap-3 text-2xl md:text-3xl">
                <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 bg-accent" />
                {groups.length > 1 ? sectionTitle[category] : "The Work"}
              </h2>
              <span className="text-xs tabular-nums text-muted">
                {items.length} {items.length === 1 ? "project" : "projects"}
              </span>
            </div>

            <div className="mt-6 md:mt-8">
              {category === "shorts" ? (
                <ShortsGrid shorts={items} />
              ) : (
                <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
                  {items.map((work, i) => (
                    <div key={`${work.category}-${work.title}-${i}`}>
                      <WorkTile
                        work={work}
                        /* Video stills are wide; artwork and portraits sit better square */
                        aspect={category === "film" ? "aspect-[4/3]" : "aspect-square"}
                        sizes="(max-width: 768px) 50vw, 33vw"
                      />
                      <p className="mt-2 text-sm font-medium">{work.title}</p>
                      {work.blurb && category !== "film" && (
                        <p className="text-xs text-muted">{work.blurb}</p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      ))}

      {/* Other services, as covers */}
      <section className="border-t border-border py-10 md:py-14" aria-labelledby="other-services">
        <div className="container-wide">
          <h2 id="other-services" className="headline text-xl md:text-2xl">
            Also From the Studio
          </h2>
          <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {others.map((s) => (
              <li key={s.slug}>
                <Link href={`/work/${s.slug}`} className="group block">
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-2 border-black bg-elevated">
                    <Image
                      src={s.image.src}
                      alt={s.image.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className={`object-cover transition-transform duration-700 group-hover:scale-[1.04] ${s.image.portrait ? "object-[center_20%]" : ""}`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0" />
                    <span className="absolute inset-x-0 bottom-0 flex items-center justify-between p-4 text-sm font-medium text-white">
                      {s.title}
                      <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                        →
                      </span>
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <StartProjectCta />
    </main>
  );
}
