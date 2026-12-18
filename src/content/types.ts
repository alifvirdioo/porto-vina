export type Locale = "id" | "en";

/** A piece of text in both site languages. */
export type L = { id: string; en: string };

export type ImageRef = {
  src: string;
  alt: L;
  caption?: L;
  width: number;
  height: number;
};

export type LinkRef = {
  label: L;
  href: string;
};

export type Fact = {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: L;
};

export type RoleFit = {
  role: L;
  proof: L;
  evidence: L[];
};

export type Skill = {
  name: L;
  icon: string;
  usedIn?: L;
};

export type Experience = {
  org: string;
  role: L;
  period: L;
  location: L;
  summary: L;
  /** Bullet points. Wrap words in **double asterisks** to highlight them. */
  bullets: L[];
  results: L[];
  logo?: ImageRef;
  gallery: ImageRef[];
  proof?: { kicker: L; title: string; meta: L; href?: string };
  badge?: L;
};

export type Activity = {
  id: string;
  tab: L;
  org: L;
  role: L;
  year: L;
  bullets: L[];
  stories: ImageRef[];
};

export type Project = {
  kicker: L;
  title: L;
  venue: L;
  bullets: L[];
  result: L;
  image: ImageRef;
  link?: LinkRef;
  variant: "speaker" | "podcast" | "trainer";
};

export type Publication = {
  index: string;
  title: string;
  journal: L;
  year: string;
  note: L;
  href: string;
  cover: ImageRef;
};

export type Certificate = {
  title: L;
  issuer: L;
  year: string;
  detail?: L;
  image: ImageRef;
};
