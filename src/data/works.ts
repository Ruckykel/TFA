/**
 * TFA Studios project catalogue: every tile on the four service pages.
 *
 * - Videos and shorts are listed here. A video plays in a player on the site:
 *   from YouTube (`href`) or from a file in /public/work/video (`play.file`).
 * - Design, creative direction and photography tiles come from the project
 *   pages in data/projects.ts, so a project is added in one place.
 * - `poster` is the still; thumbnails live in /public/work/thumbs.
 */
import { projects, projectHref } from "./projects";

export type Category = "film" | "shorts" | "photography" | "design" | "strategy";

export type Work = {
  title: string;
  category: Category;
  /** Short line used on the homepage rail. Optional. */
  blurb?: string;
  /** YouTube link, or the project page for design, direction and photography. */
  href: string | null;
  /** Still frame — also the video poster. */
  poster: string | null;
  /** Silent looping clip. */
  src: string | null;
  /**
   * What plays on the page when there is no YouTube link: a YouTube
   * (Shorts) id, or a video file in /public/work/video.
   */
  play?: { youtubeId?: string; file?: string };
};

export const categoryLabels: Record<Category, string> = {
  film: "Videos",
  shorts: "Shorts",
  photography: "Photography",
  design: "Design",
  strategy: "Creative Direction",
};

/** Display order for filters and section headings. */
export const categoryOrder: Category[] = [
  "film",
  "shorts",
  "photography",
  "design",
  "strategy",
];

const yt = (id: string) => `https://img.youtube.com/vi/${id}/maxresdefault.jpg`;

const video = (title: string, href: string | null, thumb: string, extra: Partial<Work> = {}): Work => ({
  title,
  category: "film",
  href,
  poster: `/work/thumbs/${thumb}.webp`,
  src: null,
  ...extra,
});

const short = (title: string, thumb: string, play: Work["play"]): Work => ({
  title,
  category: "shorts",
  href: null,
  poster: `/work/thumbs/${thumb}.webp`,
  src: null,
  play,
});

const serviceCategory = {
  design: "design",
  "creative-direction": "strategy",
  photography: "photography",
} as const;

export const works: Work[] = [
  // ---- VIDEOS, in order of importance ----
  {
    title: "Mara Mania",
    category: "film",
    blurb: "A documentary film exploring the sound of Lagos' underground Mara movement.",
    href: "https://youtu.be/N2t_YyIgiQ8",
    poster: yt("N2t_YyIgiQ8"),
    src: null,
  },
  {
    title: "Google",
    category: "film",
    blurb: "A promotional campaign featuring Layi Wasabi.",
    href: "https://youtu.be/8fiNlWEeQuI",
    poster: yt("8fiNlWEeQuI"),
    src: null,
  },
  {
    title: "DelYork",
    category: "film",
    blurb: "A campaign highlighting the experiences, growth, and aspirations of Del-York Creative Academy participants.",
    href: "https://youtu.be/2q6PZJUGeKc",
    poster: yt("2q6PZJUGeKc"),
    src: null,
  },
  video("Yahshud", "https://youtu.be/Oa-Eg2ZUuas", "yashud"),
  video("NFL", "https://youtu.be/usu5wiLhaxw", "nfl"),
  video("Aproko Nation Fiesta", "https://youtu.be/LP-lylVHvVE", "aproko-nation-fiesta"),
  video("Solar United Neighbours", null, "solar-united-neighbours", {
    // A short silent cut loops in the tile; pressing it plays the film with sound.
    src: "/work/video/solar-united-neighbours-preview.mp4",
    play: { file: "/work/video/solar-united-neighbours.mp4" },
  }),
  video("HerVest", "https://youtu.be/N7PnGSc_bmA", "hervest"),
  video("ISO", "https://youtu.be/6_wvRUfE-XE", "iso"),
  video("Greatest Gbogbo", "https://youtu.be/FlHNc0kBOOU", "greatest-gbogbo"),
  video("I Never Left", "https://youtu.be/F_bjv0vWOwc", "i-never-left"),
  {
    title: "Sounds of Nollywood",
    category: "film",
    blurb: "A documentary spotlighting the sonic storytellers shaping the identity of Nollywood cinema.",
    href: "https://youtu.be/CDJulHBPYxE",
    poster: yt("CDJulHBPYxE"),
    src: null,
  },

  // ---- SHORTS ----
  short("Morich", "morich", { file: "/work/video/morich-short.mp4" }),
  short("Oroi", "oroi", { youtubeId: "iC2V7eZSRt8" }),
  short("Jamz", "jamz", { youtubeId: "OEblEhY7WT0" }),
  short("Taiye Lifestyle", "taiye-lifestyle", { youtubeId: "JjrI3uCSR8E" }),
  short("The Roots I Carry", "the-roots-i-carry", { youtubeId: "b72qNytcCrI" }),

  // ---- DESIGN, CREATIVE DIRECTION, PHOTOGRAPHY: one tile per project page ----
  ...projects.map(
    (p): Work => ({
      title: p.title,
      category: serviceCategory[p.service],
      blurb: p.kicker,
      href: projectHref(p),
      poster: p.cover,
      src: null,
    })
  ),
];

/** The films in the wide cells of the homepage grid, in this order. */
const homepageFilms = ["Mara Mania", "Google", "DelYork", "Yahshud"];
export const recentWorks: Work[] = homepageFilms
  .map((title) => works.find((w) => w.category === "film" && w.title === title))
  .filter((w): w is Work => w !== undefined);

export const worksByCategory = (category: Category) =>
  works.filter((w) => w.category === category);

/**
 * Photographs for the square cells of the homepage grid: the studio's own
 * "On Set" still, then pictures from the photography portfolio, each opening
 * its album.
 */
export const studioStills: Work[] = [
  { title: "On Set", category: "photography", href: null, poster: "/studio/on-set-red-room.jpg", src: null },
  { title: "Jamz", category: "photography", href: "/work/photography/jamz", poster: "/work/photography/jamz/jamz-dsc07355.webp", src: null },
  { title: "HerVest Value Up 2025", category: "photography", href: "/work/photography/hervest-value-up-2025", poster: "/work/photography/hervest/dsc02575.webp", src: null },
  { title: "Morich", category: "photography", href: "/work/photography/morich", poster: "/work/photography/morich/img-7989.webp", src: null },
  { title: "HerVest Value Up 2025", category: "photography", href: "/work/photography/hervest-value-up-2025", poster: "/work/photography/hervest/dsc03400.webp", src: null },
];

/** The video id from a YouTube link (youtu.be/ID, watch?v=ID, shorts/ID, embed/ID), else null. */
export function youtubeIdFrom(href: string | null): string | null {
  if (!href) return null;
  const m = href.match(
    /(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/))([\w-]{11})/
  );
  return m ? m[1] : null;
}
