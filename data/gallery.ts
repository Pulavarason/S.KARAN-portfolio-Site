// ============================================================
// GALLERY IMAGES
// Add images here. "category" controls which filter tab they
// appear under. "orientation" controls the masonry sizing.
// ============================================================

export type GalleryCategory =
  | "Portraits"
  | "Cinema"
  | "Behind the Scenes";

export type GalleryImage = {
  id: string;
  src: string;
  title: string;
  category: GalleryCategory;
  year: string;
  description: string;
  orientation: "portrait" | "landscape" | "square";
};

export const galleryImages: GalleryImage[] = [
  {
    id: "village-01",
    src: "/images/gallery/village1.png",
    title: "Village Look",
    category: "Portraits",
    year: "",
    description: "Agalya in a village-inspired look.",
    orientation: "portrait",
  },
  {
    id: "village-02",
    src: "/images/gallery/village2.png",
    title: "Village Look",
    category: "Portraits",
    year: "",
    description: "Agalya in a village-inspired look.",
    orientation: "portrait",
  },
  {
    id: "g01",
    src: "/images/gallery/gallery-01.svg",
    title: "Portfolio Photo 01",
    category: "Portraits",
    year: "",
    description: "Agalya's photo will be added soon.",
    orientation: "portrait",
  },
  {
    id: "g02",
    src: "/images/gallery/gallery-02.svg",
    title: "Portfolio Photo 02",
    category: "Cinema",
    year: "",
    description: "Agalya's photo will be added soon.",
    orientation: "landscape",
  },
  {
    id: "g03",
    src: "/images/gallery/gallery-03.svg",
    title: "Portfolio Photo 03",
    category: "Portraits",
    year: "",
    description: "Agalya's photo will be added soon.",
    orientation: "square",
  },
  {
    id: "g04",
    src: "/images/gallery/gallery-04.svg",
    title: "Portfolio Photo 04",
    category: "Cinema",
    year: "",
    description: "Agalya's photo will be added soon.",
    orientation: "landscape",
  },
  {
    id: "g05",
    src: "/images/gallery/gallery-05.svg",
    title: "Portfolio Photo 05",
    category: "Behind the Scenes",
    year: "",
    description: "Agalya's photo will be added soon.",
    orientation: "portrait",
  },
  {
    id: "g06",
    src: "/images/gallery/gallery-06.svg",
    title: "Portfolio Photo 06",
    category: "Behind the Scenes",
    year: "",
    description: "Agalya's photo will be added soon.",
    orientation: "square",
  },
  {
    id: "g07",
    src: "/images/gallery/gallery-07.svg",
    title: "Portfolio Photo 07",
    category: "Cinema",
    year: "",
    description: "Agalya's photo will be added soon.",
    orientation: "landscape",
  },
  {
    id: "g08",
    src: "/images/gallery/gallery-08.svg",
    title: "Portfolio Photo 08",
    category: "Cinema",
    year: "",
    description: "Agalya's photo will be added soon.",
    orientation: "portrait",
  },
  {
    id: "g09",
    src: "/images/gallery/gallery-09.svg",
    title: "Portfolio Photo 09",
    category: "Portraits",
    year: "",
    description: "Agalya's photo will be added soon.",
    orientation: "portrait",
  },
  {
    id: "g10",
    src: "/images/gallery/gallery-10.svg",
    title: "Portfolio Photo 10",
    category: "Portraits",
    year: "",
    description: "Agalya's photo will be added soon.",
    orientation: "square",
  },
  {
    id: "g11",
    src: "/images/gallery/gallery-11.svg",
    title: "Portfolio Photo 11",
    category: "Cinema",
    year: "",
    description: "Agalya's photo will be added soon.",
    orientation: "landscape",
  },
  {
    id: "g12",
    src: "/images/gallery/gallery-12.svg",
    title: "Portfolio Photo 12",
    category: "Behind the Scenes",
    year: "",
    description: "Agalya's photo will be added soon.",
    orientation: "portrait",
  },
];

export const galleryCategories: (GalleryCategory | "All")[] = [
  "All",
  "Portraits",
  "Cinema",
  "Behind the Scenes",
];
