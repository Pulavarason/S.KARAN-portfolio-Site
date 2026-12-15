// Agalya's screen credits. Replace the placeholder artwork with production
// stills or approved photos when they are provided.
export type Project = {
  slug: string;
  number: string;
  title: string;
  year: string;
  role: string;
  client: string;
  category: string;
  description: string;
  heroImage: string;
  images: string[];
  credits: { label: string; name: string }[];
};

const placeholderImages = (number: string) => ({
  heroImage: `/images/projects/project-${number}-hero.svg`,
  images: [
    `/images/projects/project-${number}-a.svg`,
    `/images/projects/project-${number}-b.svg`,
    `/images/projects/project-${number}-c.svg`,
  ],
});

export const projects: Project[] = [
  {
    slug: "vishwanath-and-sons",
    number: "01",
    title: "Vishwanath and Sons",
    year: "",
    role: "Merry",
    client: "Film",
    category: "Movie",
    description: "Agalya appears as Merry in the film Vishwanath and Sons.",
    heroImage: "/images/projects/vishwanath-sons-banner.png",
    images: [
      "/images/gallery/vishwanath-set-01.jpeg",
      "/images/gallery/vishwanath-set-02.jpeg",
      "/images/gallery/vishwanath-set-03.jpeg",
      "/images/gallery/vishwanath-set-04.jpeg",
    ],
    credits: [{ label: "Character", name: "Merry" }],
  },
  {
    slug: "adiyalam",
    number: "02",
    title: "Adiyalam",
    year: "",
    role: "Second lead",
    client: "Film",
    category: "Movie",
    description: "Agalya plays the second lead in Adiyalam.",
    ...placeholderImages("02"),
    credits: [{ label: "Role", name: "Second lead" }],
  },
  {
    slug: "anna",
    number: "03",
    title: "Anna",
    year: "",
    role: "Negative character",
    client: "Television",
    category: "Serial",
    description: "Agalya plays a negative character in the serial Anna.",
    ...placeholderImages("03"),
    credits: [{ label: "Character type", name: "Negative character" }],
  },
  {
    slug: "budget-kudumbam",
    number: "04",
    title: "Budget Kudumbam",
    year: "",
    role: "Sister character",
    client: "Television",
    category: "Serial",
    description: "Agalya appears as a sister character in Budget Kudumbam.",
    ...placeholderImages("04"),
    credits: [{ label: "Character", name: "Sister" }],
  },
  {
    slug: "mali",
    number: "05",
    title: "Mali",
    year: "",
    role: "Sister character",
    client: "Television",
    category: "Serial",
    description: "Agalya appears as a sister character in Mali.",
    ...placeholderImages("01"),
    credits: [{ label: "Character", name: "Sister" }],
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string) {
  const index = projects.findIndex((p) => p.slug === slug);
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  return { prev, next };
}
