// ============================================================
// GALLERY IMAGES
// Add images here. "category" controls which filter tab they
// appear under. "orientation" controls the masonry sizing.
// ============================================================

export type GalleryCategory =
  | "Traditional"
  | "Casual"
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
    id: "casual-01",
    src: "/images/gallery/casual-01.jpeg",
    title: "Casual Portrait",
    category: "Casual",
    year: "",
    description: "Agalya in a casual look.",
    orientation: "landscape",
  },
  {
    id: "casual-02",
    src: "/images/gallery/casual-02.jpeg",
    title: "Casual Look",
    category: "Casual",
    year: "",
    description: "Agalya in a casual look.",
    orientation: "landscape",
  },
  {
    id: "casual-03",
    src: "/images/gallery/casual-03.jpeg",
    title: "Casual Portrait",
    category: "Casual",
    year: "",
    description: "Agalya in a casual look.",
    orientation: "landscape",
  },
  {
    id: "casual-04",
    src: "/images/gallery/casual-04.jpg",
    title: "Casual Portrait",
    category: "Casual",
    year: "",
    description: "Agalya in a casual look.",
    orientation: "portrait",
  },
  {
    id: "casual-05",
    src: "/images/gallery/casual-05.jpg",
    title: "Casual Portrait",
    category: "Casual",
    year: "",
    description: "Agalya in a casual look.",
    orientation: "portrait",
  },
  {
    id: "casual-06",
    src: "/images/hero/home-portrait.jpg",
    title: "Casual Portrait",
    category: "Casual",
    year: "",
    description: "Agalya in a casual look.",
    orientation: "portrait",
  },
  {
    id: "traditional-01",
    src: "/images/gallery/traditional-01.png",
    title: "Traditional Look",
    category: "Traditional",
    year: "",
    description: "Agalya in traditional attire.",
    orientation: "portrait",
  },
  {
    id: "traditional-02",
    src: "/images/gallery/traditional-02.png",
    title: "Traditional Portrait",
    category: "Traditional",
    year: "",
    description: "Agalya in traditional attire.",
    orientation: "portrait",
  },
  {
    id: "village-01",
    src: "/images/gallery/village1.png",
    title: "Village Look",
    category: "Casual",
    year: "",
    description: "Agalya in a village-inspired look.",
    orientation: "portrait",
  },
  {
    id: "village-02",
    src: "/images/gallery/village2.png",
    title: "Village Look",
    category: "Casual",
    year: "",
    description: "Agalya in a village-inspired look.",
    orientation: "portrait",
  },
  {
    id: "vishwanath-set-01",
    src: "/images/gallery/vishwanath-set-01.jpeg",
    title: "Vishwanath Sons · On Set",
    category: "Behind the Scenes",
    year: "2025",
    description: "Agalya on the shooting set of Vishwanath Sons.",
    orientation: "square",
  },
  {
    id: "vishwanath-set-02",
    src: "/images/gallery/vishwanath-set-02.jpeg",
    title: "Vishwanath Sons · Scene",
    category: "Behind the Scenes",
    year: "2025",
    description: "A still from Vishwanath Sons.",
    orientation: "landscape",
  },
  {
    id: "vishwanath-set-03",
    src: "/images/gallery/vishwanath-set-03.jpeg",
    title: "Vishwanath Sons · Scene",
    category: "Behind the Scenes",
    year: "2025",
    description: "A still from Vishwanath Sons.",
    orientation: "portrait",
  },
  {
    id: "vishwanath-set-04",
    src: "/images/gallery/vishwanath-set-04.jpeg",
    title: "Vishwanath Sons · On Set",
    category: "Behind the Scenes",
    year: "2025",
    description: "Agalya on the shooting set of Vishwanath Sons.",
    orientation: "portrait",
  },
];

export const galleryCategories: (GalleryCategory | "All")[] = [
  "All",
  "Traditional",
  "Casual",
  "Behind the Scenes",
];
