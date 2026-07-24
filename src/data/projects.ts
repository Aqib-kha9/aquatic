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
    title: "Women Training Center, Airajpur",
    category: "Women & SHG Development",
    status: "Ongoing",
    startDate: "2025",
    description:
      "A dedicated women training center in Airajpur focused on skill development, entrepreneurship, and livelihood generation for rural women through aquaculture, food processing, and allied activities.",
    objectives: [
      "Train rural women in income-generating skills",
      "Promote women entrepreneurship and SHG formation",
      "Build capacity in food processing and aquaculture",
      "Create sustainable livelihood opportunities",
    ],
    location: "Airajpur, Madhya Pradesh",
    beneficiaries: "20+ SHGs & rural women",
    image: "women",
  },
  {
    id: "p2",
    title: "Jal Jeevan Mission – Bhabhra",
    category: "Infrastructure Development",
    status: "Ongoing",
    startDate: "2025",
    description:
      "Supporting the implementation of the Jal Jeevan Mission in Bhabhra through consultancy, monitoring, and capacity building to ensure safe and adequate drinking water to rural households.",
    objectives: [
      "Ensure tap water connection to rural households",
      "Provide consultancy and monitoring support",
      "Build local capacity for water management",
      "Promote sustainable water source development",
    ],
    location: "Bhabhra, Madhya Pradesh",
    beneficiaries: "Rural households",
    image: "water",
  },
  {
    id: "p3",
    title: "Atul Gramin Prakriti – Maihar",
    category: "Rural Development",
    status: "Ongoing",
    startDate: "2025",
    description:
      "A rural nature and environment initiative in Maihar focused on ecological restoration, community engagement, and sustainable natural resource management for rural communities.",
    objectives: [
      "Promote ecological restoration in rural areas",
      "Engage communities in conservation",
      "Develop sustainable natural resource models",
      "Strengthen rural-environment linkages",
    ],
    location: "Maihar, Madhya Pradesh",
    beneficiaries: "Rural communities",
    image: "rural",
  },
  {
    id: "p4",
    title: "Internship Certification Program",
    category: "Training & Internship",
    status: "Ongoing",
    startDate: "2024",
    description:
      "A structured internship and certification program that has trained 430+ students in fisheries, aquaculture, agriculture, consultancy, and rural development through hands-on field experience.",
    objectives: [
      "Provide practical field exposure to students",
      "Certify 430+ students across disciplines",
      "Bridge academia and industry",
      "Build a skilled future workforce",
    ],
    location: "Pan India",
    beneficiaries: "430+ Students",
    image: "training",
  },
  {
    id: "p5",
    title: "DPR Development Assignments",
    category: "Consultancy & Documentation",
    status: "Ongoing",
    startDate: "2024",
    description:
      "Delivering Detailed Project Reports (DPRs) for 10+ assignments across agriculture, fisheries, food processing, and rural infrastructure, supporting funding and implementation decisions.",
    objectives: [
      "Prepare 10+ Detailed Project Reports",
      "Support funding and scheme approvals",
      "Provide technical and financial feasibility",
      "Enable informed implementation decisions",
    ],
    location: "Multiple States, India",
    beneficiaries: "Government & private clients",
    image: "research",
  },
  {
    id: "p6",
    title: "Fisheries & Women Livelihood Impact Assessment",
    category: "Socio-Economic Research",
    status: "Ongoing",
    startDate: "2025",
    description:
      "A socio-economic impact assessment study evaluating fisheries development and women livelihood programs, measuring outcomes and informing policy for inclusive growth.",
    objectives: [
      "Assess fisheries development impact",
      "Evaluate women livelihood program outcomes",
      "Generate evidence-based insights",
      "Inform inclusive policy and programming",
    ],
    location: "Madhya Pradesh, India",
    beneficiaries: "1,000+ Farmers & women",
    image: "bio",
  },
];
