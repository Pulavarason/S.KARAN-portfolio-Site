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
  videos?: {
    title: string;
    url: string;
    previewImage: string;
    aspect: "wide" | "vertical";
  }[];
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
    description: "Agalya plays the second lead in the upcoming film Adiyalam.",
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
    heroImage: "/images/projects/anna-preview-01.png",
    images: [],
    videos: [
      {
        title: "Anna serial promo",
        url: "https://youtu.be/mBvvCg5SiH4?si=ogCzh6Tz5RNrqMGc",
        previewImage: "/images/projects/anna-preview-01.png",
        aspect: "wide",
      },
      {
        title: "Anna | Ep - 809",
        url: "https://youtu.be/l6S_lC1gSRI?si=OSY5jgYXjglKR5m3",
        previewImage: "/images/projects/anna-preview-02.png",
        aspect: "wide",
      },
    ],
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
    heroImage: "/images/projects/budget-kudumbam-preview.png",
    images: [],
    videos: [
      {
        title: "Budget Kudumbam promo",
        url: "https://youtu.be/rLn1OaBCVls?si=xT1HE0UCfz5Mpt1Z",
        previewImage: "/images/projects/budget-kudumbam-preview.png",
        aspect: "wide",
      },
    ],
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
  {
    slug: "magalir-mattum",
    number: "06",
    title: "Magalir Mattum",
    year: "",
    role: "Actor",
    client: "Vertical series",
    category: "Vertical Series",
    description: "Agalya appears in the vertical series Magalir Mattum.",
    heroImage: "/images/projects/magalir-mattum-preview.png",
    images: [],
    videos: [
      {
        title: "Magalir Mattum vertical series",
        url: "https://www.instagram.com/reel/DeZObMpJ7Fg/?evlk=OXM4NzdvOGZsN3M5",
        previewImage: "/images/projects/magalir-mattum-preview.png",
        aspect: "vertical",
      },
    ],
    credits: [{ label: "Format", name: "Vertical series" }],
  },
  {
    slug: "laughing-therapy",
    number: "07",
    title: "Laughing Therapy",
    year: "",
    role: "Actor",
    client: "Adithya TV",
    category: "Television Show",
    description: "Agalya appears in Laughing Therapy, a show on Adithya TV.",
    heroImage: "/images/projects/laughing-therapy-preview.png",
    images: [],
    videos: [
      {
        title: "Laughing Therapy — Adithya TV",
        url: "https://www.instagram.com/reels/DCHEHoTNMEN/",
        previewImage: "/images/projects/laughing-therapy-preview.png",
        aspect: "wide",
      },
    ],
    credits: [
      { label: "Show", name: "Laughing Therapy" },
      { label: "Network", name: "Adithya TV" },
    ],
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
