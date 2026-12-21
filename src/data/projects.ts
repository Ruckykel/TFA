/**
 * Project pages: the design, creative-direction and photography work that
 * opens into its own page (/work/<service>/<slug>).
 *
 * A page is mostly its gallery. The gallery is a list of rows; each row puts
 * one to three pieces side by side at the same height, the way a Behance
 * project reads, and a video sits in a row like any picture and loops in
 * place. Copy is kept short on purpose: the visuals carry the work.
 *
 * Images live in /public/work and their sizes come from media-dims.ts.
 */
import { mediaDims } from "./media-dims";
import type { ServiceSlug } from "./copy";

export type Media =
  | { kind: "image"; src: string; alt: string; w: number; h: number }
  | {
      kind: "video";
      src: string;
      alt: string;
      w: number;
      h: number;
      poster?: string;
      /** The clip has a soundtrack worth offering: show an unmute control. */
      sound?: boolean;
    }
  | {
      /**
       * A pause in the sequence: a line of text set alone, centred on its
       * own panel, between two runs of pictures.
       */
      kind: "text";
      text: string;
      alt: string;
      w: number;
      h: number;
    }
  | {
      /** A YouTube video: the still shows first, the player loads on click. */
      kind: "youtube";
      id: string;
      alt: string;
      w: number;
      h: number;
      poster: string;
    };

export type Row = Media[];

export type Stat = { value: string; label: string; note?: string };

export type Project = {
  slug: string;
  service: Exclude<ServiceSlug, "video-film">;
  title: string;
  /** One line under the title, e.g. "Personal Brand Identity". */
  kicker: string;
  /** Tile image on the service page, and the page's social preview. */
  cover: string;
  /** Opening paragraphs: two or three at most. */
  intro: string[];
  /** Client / Project / Services and the like. */
  facts: { label: string; value: string }[];
  gallery: Row[];
  /** Results as visual figures (used by the marketing case study). */
  stats?: Stat[];
  /** Short supporting sections, each a heading and a paragraph or list. */
  sections?: { title: string; body: string | { title: string; text: string }[] }[];
  /** A closing line set as a pull quote. */
  takeaway?: string;
  /** Roles or services shown as chips at the foot of the page. */
  roles?: string[];
  /** Another page about the same client, e.g. the design side of a campaign. */
  related?: { label: string; href: string };
};

/** An image from /public/work, sized from the generated manifest. */
function img(src: string, alt: string): Media {
  const dims = mediaDims[src];
  if (!dims) throw new Error(`No size recorded for ${src}; re-run the image script.`);
  return { kind: "image", src, alt, w: dims[0], h: dims[1] };
}

function vid(
  src: string,
  alt: string,
  w: number,
  h: number,
  opts: { poster?: string; sound?: boolean } = {}
): Media {
  return { kind: "video", src, alt, w, h, ...opts };
}

const p = (dir: string) => (file: string, alt: string) => img(`/work/${dir}/${file}.webp`, alt);

/* ------------------------------------------------------------------ */
/*  DESIGN                                                             */
/* ------------------------------------------------------------------ */

const chanceImg = p("projects/chance");
const sama = p("projects/sama");
const morichArt = p("projects/morich");
const jamzArt = p("projects/jamz");

/** The two campaign shorts the client sent, on YouTube. */
const chanceShort1: Media = { kind: "youtube", id: "Ct9faLNNZa8", alt: "Chance by DrawMax vox pop short", w: 9, h: 16, poster: "/work/thumbs/chance-short-1.webp" };
const chanceShort2: Media = { kind: "youtube", id: "B7Pn4WuAvdY", alt: "Chance by DrawMax animated dice short", w: 9, h: 16, poster: "/work/thumbs/chance-short-2.webp" };

const chanceDesign: Project = {
  slug: "chance-by-drawmax",
  service: "design",
  title: "Chance by DrawMax",
  kicker: "Visual Identity & Campaign Design",
  cover: "/work/projects/chance/cover.webp",
  intro: [
    "Chance by DrawMax is a lottery and gaming brand that gives users the chance to take part in draws and win exciting rewards.",
    "We built a visual identity that moves away from the usual betting and gaming look. Instead, we took a clean, playful, illustration-led approach to make the brand feel approachable, engaging and memorable. Illustration became central to the brand: it gave Chance a recognisable personality and set it apart from others offering similar services.",
    "The result is a cohesive design system that balances fun and creativity with clarity and consistency across every touchpoint.",
  ],
  facts: [
    { label: "Client", value: "Chance by DrawMax" },
    { label: "Services", value: "Graphic Design, Illustration, Motion Design" },
    { label: "Duration", value: "3 Months" },
  ],
  gallery: [
    [chanceImg("cover", "Chance by DrawMax campaign visual: a man smiling at his phone beside the chancebydrawmax.com badge")],
    [
      chanceImg("we-are-live", "“We are live!” launch flyer with an illustrated paper plane"),
      chanceImg("tag-n-win-3", "Tag & Win campaign flyer, ten lucky winners"),
      chanceImg("phone", "Waitlist sign-up flyer showing the Chance app on a phone"),
    ],
    [chanceImg("newspaper", "Newspaper-style print ad: “Luck just got a new address”")],
    [chanceShort2, chanceImg("countdown-2", "Countdown flyer: one day to launch"), chanceShort1],
    [
      chanceImg("blue-winner", "Winner announcement flyer"),
      img("/work/covers/design.webp", "₦100K giveaway flyer for one lucky winner"),
    ],
  ],
  related: {
    label: "See the launch campaign and its results",
    href: "/work/creative-direction/chance-by-drawmax",
  },
};

const kingIsama: Project = {
  slug: "king-isama",
  service: "design",
  title: "King Isama",
  kicker: "Personal Brand Identity · Sama Inc.",
  cover: "/work/projects/sama/p01.webp",
  intro: [
    "A brand identity project to redefine the visual presence of Isama, a prominent figure in Nigeria’s music and entertainment industry. The aim was to go beyond conventional personal branding and build a distinctive identity that better reflects his influence, personality and position in the industry.",
    "The mark is drawn from the letter “a” at the heart of Sama Inc., shaped so that S, M and A merge into one form. A star in the bowl of the “a” and the curve around it make a moon-and-star, while the tail takes the curved stem of a quaver, tying the brand back to music.",
  ],
  facts: [
    { label: "Client", value: "Isama" },
    { label: "Project", value: "Personal Brand Identity" },
    { label: "Services", value: "Brand Identity Design, Graphic Design, Motion Graphics" },
  ],
  gallery: [
    [vid("/work/video/sama-logo-intro.mp4", "Sama Inc. logo animation", 1920, 1080, { poster: "/work/projects/sama/p01.webp", sound: true })],
    [sama("p03", "Logomark breakdown: a, moon and star, and quaver"), sama("p04", "Wordmark and icon logos")],
    [sama("p05", "Colour palette: dark blue, blue, peach cream and purple"), sama("p06", "Typeface: Cochin")],
    [vid("/work/video/sama-alt-logo-intro.mp4", "Sama Inc. alternate logo animation", 1920, 1080, { poster: "/work/projects/sama/p11.webp", sound: true })],
    [sama("p07", "Stationery: letterhead and business cards"), sama("p08", "Sama Inc. sign on a brick wall")],
    [sama("p09", "Sama Inc. logo on a boardroom wall")],
    [sama("p10", "Social media posts"), sama("p11", "Full-colour wordmark")],
  ],
};

const morichDesign: Project = {
  slug: "morich-delayed-not-denied",
  service: "design",
  title: "Delayed Not Denied",
  kicker: "EP Visual Design · Morich",
  cover: "/work/projects/morich/art-1.webp",
  intro: [
    "A visual design project for Delayed Not Denied, an EP by Morich, built around translating the themes and emotions of the music into a cohesive visual experience. The EP explores love, women, relationships and the passage of time, and those became the foundation for the creative direction.",
    "We built a visual language around red and yellow, using the colours to evoke warmth, passion, intimacy and the intensity of romance. Deliberate treatments, including lens flares, image warping and distortion, create a sense of movement, nostalgia and the fluidity of time.",
  ],
  facts: [
    { label: "Client", value: "Morich" },
    { label: "Project", value: "Delayed Not Denied (EP)" },
    { label: "Services", value: "Graphic Design, Visual Concept Development, Typography" },
  ],
  gallery: [
    [
      morichArt("art-1", "Delayed Not Denied cover art"),
      vid("/work/video/morich-spotify-loop.mp4", "Spotify Canvas loop", 608, 1080),
      vid("/work/video/morich-out-now.mp4", "“Out now” release video", 720, 1280, { sound: true }),
    ],
    [morichArt("tracklist", "Tracklist artwork"), morichArt("credits", "Credits artwork")],
    [morichArt("x-banner", "“Available on” banner for X")],
  ],
};

const jamzDesign: Project = {
  slug: "jamz-sober-artwork",
  service: "design",
  title: "Sober",
  kicker: "Debut Single Artwork · Jamz",
  cover: "/work/projects/jamz/sober-art-1.webp",
  intro: [
    "The creative direction centred on capturing the emotional atmosphere of Jamz’ debut release through a moody, cinematic visual language. Drawing on the aesthetic of Euphoria, the design explores melancholy, vulnerability and youthful expression, using atmospheric imagery, colour and composition to carry the emotional undertones of the song.",
    "The goal was artwork that feels personal, expressive and visually striking, and that establishes an identity for her first release.",
  ],
  facts: [
    { label: "Client", value: "Jamz" },
    { label: "Project", value: "Sober, Debut Single Artwork" },
    { label: "Services", value: "Art Direction, Graphic Design, Music Artwork Design" },
  ],
  gallery: [
    [jamzArt("sober-art-1", "Sober cover art"), jamzArt("sober-art-2", "Sober artwork, title at the top")],
    [jamzArt("sober-text", "The Sober wordmark")],
    [jamzArt("sober-art-3", "Sober artwork, close-up portrait"), jamzArt("sober-art-1-alt", "Alternate Sober cover")],
    [jamzArt("credits", "Sober credits artwork"), img("/work/photography/jamz/jamz-dsc07393.webp", "Jamz in the purple-lit Sober shoot")],
  ],
};

const liyaPage = p("projects/liya");
const rugerPage = p("projects/ruger");
const nj = p("projects/naijournal");

const liyaEpk: Project = {
  slug: "liya-epk-2026",
  service: "design",
  title: "Liya",
  kicker: "Electronic Press Kit 2026",
  cover: "/work/projects/liya/p01.webp",
  intro: [
    "Liya is a Nigerian Afro-fusion singer and songwriter celebrated for her soulful vocals, emotional honesty and distinct artistic presence.",
    "We designed a 2026 Electronic Press Kit that balances soft, atmospheric aesthetics with clean editorial structure, pairing monochrome portrait overlays, muted blush tones and bold typography to reflect her sonic evolution. The deck organises her biography, career milestones and press assets into a polished, scannable presentation built for media, booking agents and international industry partners.",
  ],
  facts: [
    { label: "Client", value: "Liya" },
    { label: "Project", value: "Electronic Press Kit 2026" },
    { label: "Services", value: "Editorial Design, Brand Presentation, Graphic Design" },
  ],
  gallery: [
    [liyaPage("p01", "EPK cover"), liyaPage("p02", "Biography"), liyaPage("p03", "Discography")],
    [liyaPage("p04", "Don’t Hold Me Back EP and tracklist"), liyaPage("p05", "Singles and releases"), liyaPage("p06", "Notable songs and collaborations")],
    [liyaPage("p09", "10,000,000 total streams"), liyaPage("p10", "6,000,000 milestone"), liyaPage("p11", "500,000+ followers across social platforms")],
    [liyaPage("p07", "Key features and media coverage"), liyaPage("p08", "Extended achievements"), liyaPage("p12", "Collaborators and upcoming projects")],
  ],
};

const rugerEpk: Project = {
  slug: "ruger-epk",
  service: "design",
  title: "Ruger",
  kicker: "Electronic Press Kit",
  cover: "/work/projects/ruger/p01.webp",
  intro: [
    "Ruger is a chart-topping Nigerian Afrobeats and dancehall artist known for his bold sound and unmistakable visual identity.",
    "We designed an Electronic Press Kit that captures his signature swagger, translating his music, career milestones and press assets into a cohesive, high-impact digital presentation. Clean editorial layouts, striking typography and structured storytelling give media outlets, booking agents and industry partners easy access to his brand story.",
  ],
  facts: [
    { label: "Client", value: "Ruger" },
    { label: "Project", value: "Electronic Press Kit" },
    { label: "Services", value: "Editorial Design, Brand Presentation, Graphic Design" },
  ],
  gallery: [
    [rugerPage("p01", "EPK cover"), rugerPage("p02", "Biography"), rugerPage("p03", "Discography")],
    [rugerPage("p04", "Key features: press coverage"), rugerPage("p05", "Achievements"), rugerPage("p06", "Awards")],
    [rugerPage("p07", "Love Again Tour"), rugerPage("p08", "7,000,000+ followers"), rugerPage("p09", "900,000,000+ streams")],
  ],
};

const naijournal: Project = {
  slug: "naijournal",
  service: "design",
  title: "Naijournal",
  kicker: "Visual Direction & Content Design",
  cover: "/work/projects/naijournal/landscape.webp",
  intro: [
    "Naijournal is a storytelling platform exploring Nigeria’s history, culture and heritage.",
    "We developed a nostalgic visual direction inspired by Nigeria’s past, creating a distinctive identity for its flagship content. The work included reusable design templates and illustrations that keep the content visually consistent, with creative production running continuously.",
  ],
  facts: [
    { label: "Client", value: "Naijournal" },
    { label: "Services", value: "Graphic Design, Illustration" },
    { label: "Duration", value: "1 Year" },
  ],
  gallery: [
    [nj("landscape", "Illustration: “Mọ́lẹ́ pẹ̀lú change è”, Lagos buses and keke in front of the National Theatre")],
    [nj("did-you-know", "Did You Know: M.K.O. Abiola"), nj("on-this-day-slide", "On This Day slide"), nj("portrait", "Portrait version of the Lagos illustration")],
    [nj("on-this-day-1", "On This Day, 1993, mint"), nj("on-this-day-2", "On This Day, 1993, dark green"), nj("on-this-day-3", "On This Day, 1993, cream")],
    [nj("lost-files", "Lost Files: Nigerian Universities cover"), nj("lost-files-2", "Lost Files slide"), nj("final-cta", "Follow and subscribe slide"), nj("follow", "Follow and subscribe card")],
  ],
};

/* ------------------------------------------------------------------ */
/*  CREATIVE DIRECTION & MARKETING                                     */
/* ------------------------------------------------------------------ */

const aproko = p("projects/aproko");
const xplode = p("projects/xplode");
const blackish = p("projects/blackish");

const chanceCampaign: Project = {
  slug: "chance-by-drawmax",
  service: "creative-direction",
  title: "Chance by DrawMax",
  kicker: "Creative Marketing & Brand Launch Campaign",
  cover: "/work/projects/chance/cover.webp",
  intro: [
    "Chance by DrawMax is a digital sweepstakes platform giving Nigerians access to cash prizes and rewards through online draws. We led a three-month integrated campaign to introduce it to the market, build awareness, drive sign-ups and earn trust.",
  ],
  facts: [
    { label: "Agency", value: "TFA Studios" },
    { label: "Duration", value: "Dec 2025 – Feb 2026" },
    { label: "Market", value: "Nigeria" },
  ],
  stats: [
    { value: "1,100+", label: "New Instagram followers" },
    { value: "867", label: "Facebook followers", note: "From zero" },
    { value: "853", label: "Waitlist registrations", note: "85.3% of the initial target" },
  ],
  sections: [
    {
      title: "The Challenge",
      body: "Nigerians are sceptical of online prize draws. Regulatory delays, restrictions on promotional channels and limited creator partnerships added to that. The job wasn’t just to get attention but to build enough credibility to turn curiosity into participation.",
    },
    {
      title: "Our Approach",
      body: [
        { title: "Audience Education", text: "Content explaining how sweepstakes work, clearing up misconceptions and building confidence." },
        { title: "Community & Engagement", text: "Recurring formats: Vox Pops, meme marketing, interactive campaigns and the Book of Chance series." },
        { title: "Social Proof", text: "Winner announcements, testimonials and user-generated content showing the platform is real." },
        { title: "Performance Marketing", text: "Targeted paid campaigns to amplify content and drive registrations." },
        { title: "Campaign Activations", text: "Daily cash draws, a Valentine’s campaign and a ₦2 million Grand Draw." },
      ],
    },
    {
      title: "Creative Execution",
      body: [
        { title: "50+ Videos", text: "Vox Pops, testimonials, promos, educational content, activations and winner announcements." },
        { title: "150+ Designed Flyers", text: "Static creatives, promotional artwork, educational graphics, carousels and announcements." },
      ],
    },
    {
      title: "Beyond the Numbers",
      body: [
        { title: "Repeat participation", text: "Users came back to play again and began advocating for the platform on their own." },
        { title: "What worked best", text: "Vox Pops and authentic user testimonials were the strongest-performing content." },
      ],
    },
  ],
  takeaway:
    "Where trust is the biggest barrier to adoption, transparency can be as powerful as promotion.",
  roles: [
    "Creative Direction",
    "Marketing Strategy",
    "Campaign Development",
    "Content Strategy",
    "Video Production",
    "Design Direction",
    "Production Oversight",
  ],
  gallery: [
    [chanceShort1, chanceImg("blue-winner", "Winner announcement flyer"), chanceShort2],
    [
      chanceImg("phone", "Waitlist sign-up flyer showing the Chance app on a phone"),
      chanceImg("countdown-2", "Countdown flyer: one day to launch"),
      chanceImg("we-are-live", "“We are live!” launch flyer"),
    ],
    [chanceImg("newspaper", "Newspaper-style print ad: “Luck just got a new address”")],
    [
      chanceImg("tag-n-win-3", "Tag & Win campaign flyer"),
      img("/work/covers/design.webp", "₦100K giveaway flyer"),
    ],
  ],
  related: { label: "See the brand’s design system", href: "/work/design/chance-by-drawmax" },
};

const aprokoDoctor: Project = {
  slug: "aproko-doctor-global",
  service: "creative-direction",
  title: "Aproko Doctor Global",
  kicker: "Brand Identity · 2025 Edition",
  cover: "/work/projects/aproko/p23.webp",
  intro: [
    "Aproko Doctor Global is building a public health equity movement that goes beyond content to drive social change. Through storytelling, advocacy and culturally relevant platforms, it informs, shifts perceptions and inspires healthier lives.",
    "We built the brand to match its voice: funny, street-smart, accessible and expert. It speaks to Nigerians aged mostly 25 to 34 who value health but put daily survival first, distrust formal healthcare and get most of their information from WhatsApp, YouTube, Instagram and Facebook.",
  ],
  facts: [
    { label: "Client", value: "Aproko Doctor Global" },
    { label: "Project", value: "Brand Identity & Logo System" },
    { label: "Services", value: "Creative Direction, Brand Strategy, Visual Identity, Logo Design, Iconography, Merchandise" },
  ],
  sections: [
    {
      title: "The Mark",
      body: "A cross, a person and an arrow merge into one form. The rounded cross speaks of healthcare with warmth, the dot at its corner reads as a person, and together they make an arrow for advocacy: care, people and communication in a single symbol.",
    },
    {
      title: "One Family of Brands",
      body: "As Aproko Doctor grows into a multi-platform health ecosystem, we gave each platform its own identity, including The Doctor’s Office, Unclog and Aproko Nation Fiesta, tied to the parent brand by tone, colour and type.",
    },
  ],
  gallery: [
    [aproko("p01", "Aproko Doctor Global brand identity cover")],
    [aproko("p04", "Brand essence"), aproko("p16", "Target audience")],
    [aproko("p23", "The Aproko Doctor Global logo over a medic in scrubs")],
    [aproko("p24", "Logomark: cross, person and arrow"), aproko("p25", "Primary logo on light and dark backgrounds")],
    [aproko("p19", "Colour palette"), aproko("p20", "Primary colour and gradients")],
    [aproko("p27", "Colour variations and rules"), aproko("p28", "Iconography system")],
    [aproko("p33", "Brand patterns")],
    [aproko("p30", "Logo on a building facade"), aproko("p31", "Logo at a reception desk")],
    [aproko("p32", "Merchandise: cap, hoodie, bottle and packaging")],
    [aproko("p35", "The Doctor’s Office identity"), aproko("p36", "Unclog with Aproko Doctor identity")],
    [aproko("p37", "Aproko Nation Fiesta identity"), aproko("p38", "Aproko Nation Fiesta brand applications")],
    [aproko("p39", "This is Aproko Doctor Global")],
  ],
};

const xplodeLost: Project = {
  slug: "xplode-lost-and-panic",
  service: "creative-direction",
  title: "Lost & Panic",
  kicker: "Music Release Creative Direction · Xplode",
  cover: "/work/projects/xplode/lost-1.webp",
  intro: [
    "A visual art direction project for Xplode’s release, LOST & PANIC, centred on building a distinctive visual world that captures the mood, energy and personality of the music. We wanted the visuals to feel like an extension of the music, not just promotional graphics.",
  ],
  facts: [
    { label: "Client", value: "Xplode" },
    { label: "Project", value: "LOST & PANIC" },
    { label: "Services", value: "Creative Direction, Art Direction, Graphic Design, Typography" },
  ],
  // LOST, then a pause that explains the variations, then PANIC.
  gallery: [
    [xplode("lost-1", "LOST cover art"), xplode("lost-4", "LOST, serif type variation")],
    [xplode("lost-2", "LOST, blurred type variation"), xplode("lost-3", "LOST, flame type variation"), xplode("lost-5", "LOST, centred type variation")],
    [xplode("lost-6", "LOST, small type variation"), xplode("lost-7", "LOST, minimal variation")],
    [
      {
        kind: "text",
        text: "Rather than settling on one artwork, we explored different creative directions: bold typography, expressive portraits, warm reds and oranges, dramatic lighting, texture and experimental image treatments. Intense, unconventional and slightly chaotic.",
        alt: "On the variations",
        w: 16,
        h: 7,
      },
    ],
    [xplode("panic", "PANIC cover art"), xplode("panic-2", "PANIC alternate artwork")],
    [xplode("out-now", "PANIC “out now” artwork"), xplode("credits", "Release credits artwork")],
  ],
};

const jamzDirection: Project = {
  slug: "jamz-artist-identity",
  service: "creative-direction",
  title: "Jamz",
  kicker: "Artist Creative Direction & Brand Identity",
  cover: "/work/photography/jamz/jamz-dsc07454.webp",
  intro: [
    "A creative direction and artist branding project for Jamz ahead of her debut single, Sober. The aim was a distinctive visual identity that reflects her artistic personality and speaks to hope, self-confidence, belief and creative expression.",
    "The identity centres on a custom, expressive wordmark and a playful fairy-wing symbol that became its defining element. A vibrant palette of coral red, sage green, violet and beige ties each colour to Jamz’s personality, cultural influences and music. We carried the identity into the release itself, from the promotional artwork for Sober to a custom Boomplay wallpaper, keeping the brand consistent on every platform.",
  ],
  facts: [
    { label: "Client", value: "Jamz" },
    { label: "Project", value: "Artist Brand Identity & Creative Direction" },
    {
      label: "Services",
      value:
        "Creative Direction, Brand Identity, Logo Design, Art Direction, Colour Development, Music Release Artwork, Digital Promotional Design",
    },
  ],
  gallery: [
    [
      jamzArt("sober-art-1", "Sober cover art"),
      { kind: "youtube", id: "OEblEhY7WT0", alt: "Jamz short film", w: 9, h: 16, poster: "/work/thumbs/jamz.webp" },
    ],
    [jamzArt("sober-art-2", "Sober artwork"), jamzArt("sober-art-3", "Sober artwork, close-up")],
    [jamzArt("sober-text", "The Sober wordmark")],
    [
      img("/work/photography/jamz/jamz-dsc07645.webp", "Jamz in the green look"),
      img("/work/photography/jamz/jamz-dsc07454.webp", "Jamz in the purple look"),
      img("/work/photography/jamz/jamz-dsc07518ii.webp", "Jamz portrait in low light"),
    ],
    [jamzArt("credits", "Sober credits artwork"), jamzArt("sober-art-1-alt", "Alternate Sober cover")],
  ],
};

const blackishIdentity: Project = {
  slug: "blackish",
  service: "creative-direction",
  title: "Blackish",
  kicker: "Artist Brand Identity & Creative Direction",
  cover: "/work/projects/blackish/cover.webp",
  intro: [
    "A full creative direction and brand identity project for Blackish, an Afrobeats artist whose music blends upbeat sounds with themes of love and success and a deeper emotional expression.",
    "We built an identity that balances confidence, luxury and masculinity with warmth, playfulness and emotional depth: a custom wordmark around an expressive letterform that captures his personality, and a rich palette of deep gold, chocolate brown, peach, black and white. Typography, imagery and art direction were chosen to reinforce that position.",
  ],
  facts: [
    { label: "Client", value: "Blackish" },
    { label: "Project", value: "Artist Brand Identity & Creative Direction" },
    {
      label: "Services",
      value:
        "Creative Direction, Brand Strategy, Logo Design, Visual Identity, Typography, Colour Direction, Social Media Design, Merchandise Design",
    },
  ],
  gallery: [
    [blackish("cover", "The gold Blackish wordmark")],
    [
      blackish("process/99a86a76-02a8-4a0e-9670-3006d525705e", "Early wordmark sketch"),
      blackish("process/4825e3e8-0f6a-4b46-9b14-86aad71a06eb", "Sketch of the cursive B wordmark"),
      blackish("process/e36db33a-16ef-4532-bd36-8abfd75cac45", "Sketch of a block-letter wordmark"),
    ],
    [
      blackish("process/5d3ae734-ff3d-4f0f-9fb5-aae564aef3af", "Sketch combining script and block letters"),
      blackish("process/8e4a3acb-13ad-4ffb-b2f4-a97326c27c5e", "Sketch of the icon and wordmark"),
    ],
    [blackish("concept", "Concept and target audience"), blackish("logo", "The final logo and its letterform")],
    [blackish("logo-varaiation", "Logo variations")],
    [blackish("color-1", "Colour palette"), blackish("color-2", "Using the colours")],
    [blackish("typography", "Typography: Butler and Caviar Dreams"), blackish("use-of-logos", "The logo on merchandise")],
  ],
};

/* ------------------------------------------------------------------ */
/*  PHOTOGRAPHY                                                        */
/* ------------------------------------------------------------------ */

const hv = p("photography/hervest");
const jp = p("photography/jamz");
const mp = p("photography/morich");

const hervestPhotos: Project = {
  slug: "hervest-value-up-2025",
  service: "photography",
  title: "HerVest Value Up 2025",
  kicker: "Event Photography",
  cover: "/work/photography/hervest/dsc03400.webp",
  intro: [
    "Coverage of HerVest Value Up 2025, from registration and the exhibition floor to the keynote, the pitch and the people in between.",
  ],
  facts: [
    { label: "Client", value: "HerVest" },
    { label: "Project", value: "Value Up 2025" },
    { label: "Services", value: "Event Photography" },
  ],
  gallery: [
    [hv("dsc03400", "A guest poses in front of the Value Up 2025 backdrop")],
    [hv("dsc00055", "The Value Up 2025 stage"), hv("dsc00200", "Keynote speaker at the podium")],
    [hv("dsc01463", "A packed hall of attendees")],
    [hv("dsc00479", "Guests listening in the audience"), hv("dsc01419", "Two guests in conversation"), hv("dsc02123", "Attendees taking a selfie")],
    [hv("dsc00207", "Keynote speaker in black and white"), hv("dsc00250", "The keynote seen over the audience")],
    [hv("dsc01112", "The HerVest registration desk"), hv("dsc00379", "Two guests at the Meristem stand")],
    [hv("dsc00150", "Group photo with sponsors")],
    [hv("dsc02165", "A guest speaks from the floor"), hv("dsc02288", "A pitch contestant makes a heart with her hands"), hv("dsc02252", "Pitch contestants on stage")],
    [hv("dsc02575", "The host laughing on stage"), hv("dsc02618", "The host addresses the room")],
    [hv("dsc00980", "Two guests embrace on stage"), hv("dsc01047", "A guest asks a question")],
    [hv("dsc03310", "Everyone on stage celebrating")],
    [hv("dsc03090", "Speakers on stage in black and white"), hv("dsc03210", "Closing remarks")],
    [hv("dsc00521", "Two speakers on stage"), hv("dsc02151", "A guest smiling in the crowd")],
  ],
};

const jamzPhotos: Project = {
  slug: "jamz",
  service: "photography",
  title: "Jamz",
  kicker: "Artist Photography · Sober",
  cover: "/work/photography/jamz/jamz-dsc07355.webp",
  intro: [
    "Two looks for Jamz’ debut single, Sober: a clean, daylight green look and a moody, neon-lit purple one that fed straight into the release artwork.",
  ],
  facts: [
    { label: "Client", value: "Jamz" },
    { label: "Project", value: "Sober Press Photos" },
    { label: "Services", value: "Photography, Art Direction" },
  ],
  gallery: [
    [jp("jamz-dsc07355", "Jamz under pink and blue light"), jp("jamz-dsc07393", "Jamz looking over her shoulder"), jp("jamz-dsc07366", "Jamz with eyes closed")],
    [jp("jamz-dsc07645", "Jamz in a green puffer jacket"), jp("jamz-dsc07654", "Jamz with arms crossed"), jp("jamz-dsc07726", "Jamz posing with crossed hands")],
    [jp("jamz-dsc07447", "Close-up under purple light"), jp("jamz-dsc07454", "Close-up, hand over her brow"), jp("jamz-dsc07472", "Close-up with eye jewels")],
    [jp("jamz-dsc07787", "Jamz, hands on hips"), jp("jamz-dsc07839", "Jamz, half-length portrait"), jp("jamz-dsc07851", "Jamz, head-on portrait")],
    [jp("jamz-dsc07518", "Black and white portrait"), jp("jamz-dsc07518ii", "Warm low-light portrait")],
  ],
};

const morichPhotos: Project = {
  slug: "morich",
  service: "photography",
  title: "Morich",
  kicker: "Press Photos · Delayed Not Denied",
  cover: "/work/photography/morich/img-7990.webp",
  intro: [
    "Press photos for Morich’s EP, Delayed Not Denied: warm red sets for the release world, and a darker, moodier set alongside.",
  ],
  facts: [
    { label: "Client", value: "Morich" },
    { label: "Project", value: "Delayed Not Denied Press Photos" },
    { label: "Services", value: "Photography" },
  ],
  gallery: [
    [mp("img-7990", "Morich holding a clock"), mp("img-7989", "Morich with a red rose"), mp("img-7998", "Morich close-up")],
    [mp("morich-1", "Morich seated on a red set"), mp("morich-8", "Morich seated, leaning forward"), mp("img-7991", "Morich seated, wide")],
    [mp("b-h00841", "Morich against a teal projection"), mp("b-h01264", "Morich in sunglasses, arms crossed"), mp("b-h01269", "Morich with a pipe")],
    [mp("b-h01184", "Full-length portrait in a dark studio"), mp("b-h01191", "Standing portrait in a dark studio"), mp("img-7996", "Morich standing on the red set")],
    [mp("morich-7", "Full-length portrait on the red set")],
  ],
};

export const projects: Project[] = [
  // Design
  chanceDesign,
  kingIsama,
  morichDesign,
  jamzDesign,
  liyaEpk,
  rugerEpk,
  naijournal,
  // Creative direction & marketing
  chanceCampaign,
  aprokoDoctor,
  xplodeLost,
  jamzDirection,
  blackishIdentity,
  // Photography
  hervestPhotos,
  jamzPhotos,
  morichPhotos,
];

export const projectHref = (p: Project) => `/work/${p.service}/${p.slug}`;

export const projectsFor = (service: Project["service"]) =>
  projects.filter((p) => p.service === service);

export const findProject = (service: Project["service"], slug: string) =>
  projects.find((p) => p.service === service && p.slug === slug);
