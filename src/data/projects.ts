// Projects & Programs data

export interface Project {
  id: string;
  title: string;
  category: string;
  status: "Ongoing" | "Completed" | "Upcoming";
  startDate: string;
  description: string;
  objectives: string[];
  location: string;
  beneficiaries: string;
  image: string;
}

export const projects: Project[] = [
  {
    id: "p1",
    title: "Climate Resilient Fisheries & Agriculture",
    category: "Capacity Building",
    status: "Ongoing",
    startDate: "July 22, 2026",
    description:
      "A comprehensive capacity building program focused on gender equality and social inclusion for sustainable rural development in fisheries and agriculture sectors.",
    objectives: [
      "Build climate resilience in fisheries communities",
      "Promote gender equality and social inclusion",
      "Train 500+ rural participants in sustainable practices",
      "Develop adaptive aquaculture techniques",
    ],
    location: "Madhya Pradesh, India",
    beneficiaries: "500+ rural participants",
    image: "climate",
  },
  {
    id: "p2",
    title: "AQUA CONNect – Volume 10 (2026)",
    category: "Research Publication",
    status: "Ongoing",
    startDate: "2026",
    description:
      "Call for Research Papers for the 10th volume of AQUA CONNect, our flagship research publication covering fisheries, aquaculture, and aquatic ecosystem management.",
    objectives: [
      "Publish peer-reviewed research papers",
      "Connect researchers and practitioners",
      "Disseminate knowledge on aquatic sciences",
      "Promote evidence-based aquaculture practices",
    ],
    location: "Pan India",
    beneficiaries: "Research community & industry",
    image: "research",
  },
  {
    id: "p3",
    title: "Rural Aquaculture Development Initiative",
    category: "Rural Development",
    status: "Ongoing",
    startDate: "January 2025",
    description:
      "Empowering rural communities through sustainable aquaculture development, providing training, inputs, and market linkage for fish farmers.",
    objectives: [
      "Establish 50+ community fish ponds",
      "Train 300+ rural fish farmers",
      "Create sustainable livelihood opportunities",
      "Build market linkage networks",
    ],
    location: "Chhatarpur, Madhya Pradesh",
    beneficiaries: "300+ fish farmers",
    image: "rural",
  },
  {
    id: "p4",
    title: "Ornamental Fish Breeding Program",
    category: "Aquaculture",
    status: "Completed",
    startDate: "2024",
    description:
      "A successful breeding program for ornamental fish species, supporting the aquarium industry and promoting biodiversity conservation.",
    objectives: [
      "Breed 120+ ornamental fish species",
      "Reduce wild capture dependency",
      "Supply to 700+ aquarium clients",
      "Develop breeding protocols",
    ],
    location: "Madhya Pradesh, India",
    beneficiaries: "Aquarium industry",
    image: "ornamental",
  },
  {
    id: "p5",
    title: "Bio-Input Adoption Drive",
    category: "Sustainability",
    status: "Ongoing",
    startDate: "March 2025",
    description:
      "Promoting adoption of eco-friendly bio-inputs in aquaculture and agriculture to reduce chemical dependency and improve sustainability.",
    objectives: [
      "Convert 100+ farms to bio-inputs",
      "Reduce chemical usage by 60%",
      "Train farmers on bio-input application",
      "Monitor and document impact",
    ],
    location: "Multiple districts, MP",
    beneficiaries: "100+ farms",
    image: "bio",
  },
  {
    id: "p6",
    title: "Women SHG Aquaculture Empowerment",
    category: "Social Inclusion",
    status: "Upcoming",
    startDate: "2026",
    description:
      "An upcoming initiative to empower women through Self-Help Groups engaged in aquaculture and allied activities for financial independence.",
    objectives: [
      "Form 25+ women SHGs",
      "Provide aquaculture skill training",
      "Facilitate microfinance access",
      "Create sustainable income sources",
    ],
    location: "Rural Madhya Pradesh",
    beneficiaries: "500+ women",
    image: "women",
  },
];
