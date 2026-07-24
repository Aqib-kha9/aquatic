// Media & Gallery data

export interface GalleryItem {
  id: string;
  type: "photo" | "video";
  title: string;
  category: string;
  description: string;
  thumbnail: string;
}

export const galleryItems: GalleryItem[] = [
  { id: "g1", type: "photo", title: "Aquarium Setup Workshop", category: "Events", description: "Hands-on training session for aquarium enthusiasts", thumbnail: "workshop" },
  { id: "g2", type: "photo", title: "Fish Breeding Facility", category: "Facilities", description: "Our state-of-the-art ornamental fish breeding center", thumbnail: "facility" },
  { id: "g3", type: "photo", title: "Rural Aquaculture Training", category: "Training", description: "Capacity building program for rural fish farmers", thumbnail: "training" },
  { id: "g4", type: "photo", title: "AQUA CONNect Conference", category: "Events", description: "Annual research and industry connect conference", thumbnail: "conference" },
  { id: "g5", type: "photo", title: "Bio-Input Manufacturing", category: "Facilities", description: "Production of eco-friendly bio-inputs", thumbnail: "bio-input" },
  { id: "g6", type: "photo", title: "Field Demonstration", category: "Training", description: "On-field demonstration of sustainable practices", thumbnail: "field" },
  { id: "g7", type: "photo", title: "Community Fish Pond", category: "Projects", description: "Rural community aquaculture pond development", thumbnail: "pond" },
  { id: "g8", type: "photo", title: "Ornamental Fish Collection", category: "Products", description: "Diverse collection of ornamental fish species", thumbnail: "fish" },
  { id: "g9", type: "photo", title: "Women SHG Meeting", category: "Events", description: "Self-help group formation and training", thumbnail: "shg" },
  { id: "g10", type: "photo", title: "Aquarium Exhibition", category: "Events", description: "Showcasing custom aquarium designs", thumbnail: "exhibition" },
  { id: "g11", type: "photo", title: "Water Quality Testing", category: "Training", description: "Training on water quality management", thumbnail: "water" },
  { id: "g12", type: "photo", title: "Partner Organization Meet", category: "Events", description: "Collaboration meeting with partner organizations", thumbnail: "partners" },
];

export const videoItems: GalleryItem[] = [
  { id: "v1", type: "video", title: "AQUATIC Nature - Company Overview", category: "Corporate", description: "Discover our journey, vision, and ecosystem", thumbnail: "overview" },
  { id: "v2", type: "video", title: "Aquaculture Training Session", category: "Training", description: "Complete aquaculture training walkthrough", thumbnail: "training-video" },
  { id: "v3", type: "video", title: "Aquarium Setup Tutorial", category: "Tutorial", description: "Step-by-step aquarium setup guide", thumbnail: "setup" },
  { id: "v4", type: "video", title: "Bio-Input Application Demo", category: "Tutorial", description: "How to apply bio-inputs effectively", thumbnail: "bio-demo" },
];

export const eventHighlights = [
  {
    id: "e1",
    title: "AQUA CONNect – Volume 10 (2026): Call for Research Papers",
    date: "July 22, 2026",
    description: "Climate Resilient Fisheries & Agriculture: Capacity Building, Gender Equality & Social Inclusion for Sustainable Rural Development.",
    tag: "Research",
  },
  {
    id: "e2",
    title: "Annual Aquaculture Training Program",
    date: "March 15, 2026",
    description: "Comprehensive training program for aspiring aquaculture professionals and rural entrepreneurs.",
    tag: "Training",
  },
  {
    id: "e3",
    title: "World Fisheries Day Celebration",
    date: "November 21, 2025",
    description: "Celebrating sustainable fisheries with community events, awareness drives, and knowledge sharing.",
    tag: "Event",
  },
  {
    id: "e4",
    title: "Bio-Input Awareness Campaign",
    date: "September 10, 2025",
    description: "Spreading awareness about eco-friendly bio-inputs among farmers and aquaculture practitioners.",
    tag: "Campaign",
  },
];
