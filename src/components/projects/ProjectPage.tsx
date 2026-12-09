import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectGallery } from "./ProjectGallery";
import { StartProjectCta } from "../StartProjectCta";
import { WorkTile } from "../WorkTile";
import { serviceDetails } from "../../data/copy";
import {
  findProject,
  projectHref,
  projectsFor,
  type Project,
} from "../../data/projects";
import { categoryLabels, type Work } from "../../data/works";

type Service = Project["service"];

/** Static params for a service's project route. */
export const projectParams = (service: Service) =>
  projectsFor(service).map((p) => ({ slug: p.slug }));

export function projectMetadata(service: Service, slug: string): Metadata {
  const project = findProject(service, slug);
  if (!project) return {};
  return {
    title: `${project.title} | ${project.kicker} | TFA Studios`,
    description: project.intro[0],
    openGraph: { images: [project.cover] },
  };
}

const tileCategory = { design: "design", "creative-direction": "strategy", photography: "photography" } as const;

/**
 * One project: a short header (title, a few lines, the facts), then the work
 * itself, full width. Case studies add a results band, brief sections and a
 * closing line, but stay short; the visuals carry the execution.
 */
export function ProjectPage({ service, slug }: { service: Service; slug: string }) {
  const project = findProject(service, slug);
  if (!project) notFound();
  const serviceInfo = serviceDetails.find((s) => s.slug === service)!;

  const more: Work[] = projectsFor(service)
    .filter((p) => p.slug !== slug)
    .map((p) => ({
      title: p.title,
      category: tileCategory[p.service],
      href: projectHref(p),
      poster: p.cover,
      src: null,
    }));

  return (
    <main>
      {/* Header */}
      <section className="pt-28 pb-8 md:pt-36 md:pb-12">
        <div className="container-wide">
          <Link
            href={`/work/${service}`}
            className="group inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted transition-colors hover:text-accent"
          >
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-x-1">
              ←
            </span>
            {serviceInfo.title}
          </Link>

          <p className="mt-8 text-xs uppercase tracking-[0.3em] text-accent">{project.kicker}</p>
          <h1 className="headline rise-in mt-4 max-w-5xl text-[clamp(2.25rem,6vw,5.5rem)] font-medium">
            {project.title}
          </h1>

          <div className="mt-8 grid gap-8 md:mt-10 md:grid-cols-12 md:gap-10">
            <div className="space-y-4 text-base leading-relaxed text-muted md:col-span-7 md:text-lg">
              {project.intro.map((para) => (
                <p key={para.slice(0, 32)}>{para}</p>
              ))}
            </div>
            <dl className="grid content-start gap-5 border-t-2 border-black pt-5 md:col-span-4 md:col-start-9">
              {project.facts.map((f) => (
                <div key={f.label}>
                  <dt className="text-[10px] uppercase tracking-[0.25em] text-muted">{f.label}</dt>
                  <dd className="mt-1 text-sm font-medium leading-snug md:text-base">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Results, as figures */}
      {project.stats && (
        <section className="bg-black py-12 text-white md:py-16" aria-labelledby="results-heading">
          <div className="container-wide">
            <h2 id="results-heading" className="text-xs uppercase tracking-[0.3em] text-accent">
              Results in Three Months
            </h2>
            <ul className="mt-8 grid gap-10 sm:grid-cols-3 sm:gap-6">
              {project.stats.map((s) => (
                <li key={s.label} className="border-t border-white/25 pt-5">
                  <p className="headline text-[clamp(3.5rem,9vw,7.5rem)] text-accent">{s.value}</p>
                  <p className="mt-4 text-base font-medium md:text-lg">{s.label}</p>
                  {s.note && <p className="mt-1 text-sm text-white/60">{s.note}</p>}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Brief supporting sections */}
      {project.sections && (
        <section className="py-10 md:py-14">
          <div className="container-wide grid gap-10 md:grid-cols-2 md:gap-x-14 md:gap-y-12">
            {project.sections.map((sec) => (
              <div key={sec.title}>
                <h2 className="headline flex items-center gap-3 text-xl md:text-2xl">
                  <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 bg-accent" />
                  {sec.title}
                </h2>
                {typeof sec.body === "string" ? (
                  <p className="mt-4 text-sm leading-relaxed text-muted md:text-base">{sec.body}</p>
                ) : (
                  <ul className="mt-4 divide-y divide-border border-y border-border">
                    {sec.body.map((item) => (
                      <li key={item.title} className="grid gap-1 py-3 sm:grid-cols-[11rem_1fr] sm:gap-4">
                        <span className="text-sm font-medium">{item.title}</span>
                        <span className="text-sm leading-relaxed text-muted">{item.text}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* The work */}
      <section className="px-2 pb-10 md:px-4 md:pb-14" aria-label={`${project.title}: the work`}>
        <ProjectGallery rows={project.gallery} title={project.title} />
      </section>

      {/* Videos hosted on Behance: they open there, as Behance can't embed them */}
      {project.videoLinks && (
        <section className="pb-12 md:pb-16" aria-labelledby="video-links">
          <div className="container-wide">
            <h2 id="video-links" className="headline flex items-center gap-3 text-xl md:text-2xl">
              <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 bg-accent" />
              Motion Design
            </h2>
            <ul className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
              {project.videoLinks.map((v) => (
                <li key={v.href}>
                  <a
                    href={v.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block"
                    aria-label={`Watch ${v.title} on Behance (opens in a new tab)`}
                  >
                    <div className="relative aspect-[4/5] w-full overflow-hidden bg-elevated">
                      <Image
                        src={v.poster}
                        alt=""
                        fill
                        sizes="(max-width: 768px) 50vw, 25vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                      <div className="absolute inset-0 bg-black/30 transition-colors duration-300 group-hover:bg-black/45" />
                      <span
                        aria-hidden="true"
                        className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent text-black transition-transform duration-300 group-hover:scale-110"
                      >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </span>
                    </div>
                    <p className="mt-2 text-sm font-medium leading-snug">{v.title}</p>
                    <p className="mt-1 flex items-center gap-2 text-[10px] uppercase text-muted tracking-[0.2em] transition-colors group-hover:text-accent">
                      Watch on Behance
                      <span aria-hidden="true">↗</span>
                    </p>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Closing line, roles, and the other side of the same client */}
      {(project.takeaway || project.roles || project.related) && (
        <section className="pb-12 md:pb-16">
          <div className="container-wide">
            {project.takeaway && (
              <blockquote className="font-serif-editorial max-w-4xl text-[clamp(1.6rem,3.6vw,2.8rem)] italic leading-tight">
                “{project.takeaway}”
              </blockquote>
            )}
            {project.roles && (
              <div className={project.takeaway ? "mt-10" : ""}>
                <h2 className="text-[10px] uppercase tracking-[0.25em] text-muted">Our Role</h2>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {project.roles.map((r) => (
                    <li key={r} className="border border-black px-3 py-1.5 text-xs uppercase tracking-[0.12em]">
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {project.related && (
              <Link
                href={project.related.href}
                className="group mt-10 inline-flex items-center gap-3 border border-border px-8 py-4 text-xs uppercase tracking-[0.2em] transition-colors hover:border-accent hover:text-accent"
              >
                {project.related.label}
                <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            )}
          </div>
        </section>
      )}

      {/* More from this discipline */}
      {more.length > 0 && (
        <section className="border-t border-border py-10 md:py-14" aria-labelledby="more-work">
          <div className="container-wide">
            <div className="flex items-baseline justify-between gap-6">
              <h2 id="more-work" className="headline text-xl md:text-2xl">
                More {categoryLabels[tileCategory[service]]}
              </h2>
              <Link
                href={`/work/${service}`}
                className="text-xs uppercase tracking-[0.2em] text-muted transition-colors hover:text-accent"
              >
                All {serviceInfo.title} →
              </Link>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
              {more.slice(0, 4).map((w) => (
                <div key={w.href}>
                  <WorkTile work={w} aspect="aspect-square" sizes="(max-width: 768px) 50vw, 25vw" />
                  <p className="mt-2 text-sm font-medium">{w.title}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <StartProjectCta />
    </main>
  );
}
