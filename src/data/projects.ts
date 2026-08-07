// Projects & Programs Data
// Source: Official 28-Page Company Profile

export interface Project {
  id: string;
  title: string;
  category: "Agriculture" | "Fisheries" | "Monitoring & Evaluation" | "Skill Development" | "Consultancy" | "Community Outreach";
  status: "Completed" | "Ongoing" | "Proposal";
  location: string;
  beneficiaries: string;
  outcomes: string;
  description: string;
  highlights: string[];
  image: string;
}

export const projects: Project[] = [
  {
    id: "proj-1",
    title: "Kisan Seminar – Farmers' Awareness Program",
    category: "Agriculture",
    status: "Completed",
    location: "MP Villages (Statewide)",
    beneficiaries: "500+ Farmers",
    outcomes: "Improved crop management, soil health awareness, organic inputs application & direct market linkages.",
    description:
      "Conducted interactive Kisan Seminars educating farmers on crop diversification, soil health cards, organic input application, and direct market connections for sustainable and profitable agriculture.",
    highlights: [
      "500+ farmers trained in sustainable farming",
      "Interactive sessions on crop diversification",
      "Field demonstrations of bio-inputs & organic techniques",
      "Enhanced direct market connections for rural growers",
    ],
    image: "leaf",
  },
  {
    id: "proj-2",
    title: "SRLM Online Fisheries Training Program",
    category: "Fisheries",
    status: "Completed",
    location: "Statewide Madhya Pradesh",
    beneficiaries: "200+ Fisheries Trainees & Officials",
    outcomes: "Enhanced technical capacity in hatchery management, pond preparation, disease prevention & climate resilience.",
    description:
      "Specialized online training under State Rural Livelihoods Mission (SRLM) for fisheries officials and farmers covering seed production, water parameter management, and climate-resilient fish culture.",
    highlights: [
      "Hatchery management & quality seed production",
      "Pond preparation & water quality testing",
      "Fish healthcare, nutrition & disease prevention",
      "Income augmentation for rural fisheries households",
    ],
    image: "fish",
  },
  {
    id: "proj-3",
    title: "MGNREGA Rural Development & Field Oversight",
    category: "Monitoring & Evaluation",
    status: "Ongoing",
    location: "Chhatarpur, Satna, Panna, Alirajpur, Dewas, Jabalpur, Katni, Khandwa",
    beneficiaries: "Rural Laborers & Field Officials across 8 Districts",
    outcomes: "Enhanced execution quality, transparent monitoring, field coordination, and structured project planning.",
    description:
      "Partnered with MGNREGA administration for field coordination, project planning, capacity building, and monitoring of rural development works across 8 districts in Madhya Pradesh.",
    highlights: [
      "Field-level coordination & project oversight",
      "Capacity building for local rural workers",
      "Monitoring and evaluation report compilation",
      "Quality assurance in rural asset creation",
    ],
    image: "check",
  },
  {
    id: "proj-4",
    title: "Impact Assessment Study – Climate Change & Crop Management",
    category: "Consultancy",
    status: "Completed",
    location: "Abdullahganj, Raisen / Bhopal (M.P.)",
    beneficiaries: "200+ Farmers",
    outcomes: "Published comprehensive Impact Assessment Report on climate-smart agriculture and soil moisture conservation.",
    description:
      "In collaboration with HANS Society, Bhopal, AQUATIC Nature conducted field studies and capacity-building workshops assessing climate change impact on local crops and publishing strategic guides for adaptation.",
    highlights: [
      "200+ farmers trained in climate-smart agriculture",
      "Soil health improvement & water conservation",
      "Adaptive crop planning & resilient seed selection",
      "Formal Impact Assessment Report published",
    ],
    image: "sun",
  },
  {
    id: "proj-5",
    title: "Ministry of Health Sanitation Field Monitoring Visits",
    category: "Monitoring & Evaluation",
    status: "Completed",
    location: "Badamalehra, Chhatarpur (M.P.)",
    beneficiaries: "Rural Population of Badamalehra Block",
    outcomes: "Evaluated government sanitation infrastructure, hygiene practices, and provided action plan for sustainability.",
    description:
      "Carried out field monitoring visits for Ministry of Health (Sanitation) initiatives to assess sanitation infrastructure, community awareness programs, and local healthcare scheme implementation.",
    highlights: [
      "Field evaluation of rural sanitation assets",
      "Beneficiary and local health official surveys",
      "Assessed community hygiene adoption levels",
      "Feedback report submitted for scheme enhancement",
    ],
    image: "shield",
  },
  {
    id: "proj-6",
    title: "Fish Farmers' Meet & 10-District Training Program",
    category: "Fisheries",
    status: "Completed",
    location: "Narmadapuram, Katni, Pipariya, Chhatarpur, Rewa, Dindori, Umariya, Badamalehra, Matkuli, Gadimalehra",
    beneficiaries: "500 Fish Farmers (150 in Pipariya Meet)",
    outcomes: "Boosted fish yield productivity, improved pond maintenance, seed selection, and water testing skills.",
    description:
      "Organized intensive training workshops and fish farmers' meets across 10 MP districts to promote contemporary aquaculture, balanced feeding, disease control, and profitability.",
    highlights: [
      "500 fish culturists trained across 10 districts",
      "Hands-on demonstration of water testing kits",
      "Expert advice on high-yield fish seed selection",
      "Enhanced local livelihood security and income",
    ],
    image: "fish",
  },
  {
    id: "proj-7",
    title: "Cyber Security Awareness & Career Guidance Workshops",
    category: "Skill Development",
    status: "Completed",
    location: "Bhopal, Chhatarpur, Chitrakoot, Satna, Indore",
    beneficiaries: "Hundreds of Students & Rural Youth",
    outcomes: "Awareness of cyber security risks, digital safety, data privacy, and IT career guidance.",
    description:
      "Conducted interactive workshops for students and young jobseekers raising awareness on cyber safety, data protection, and emerging career opportunities in IT and digital technologies.",
    highlights: [
      "Online threat awareness & digital privacy tips",
      "Practical demonstrations of safe internet usage",
      "Career counseling in IT & cyber security",
      "Interactive Q&A and skill enhancement",
    ],
    image: "globe",
  },
  {
    id: "proj-8",
    title: "Satna NGO Community Outreach & Rural Development",
    category: "Community Outreach",
    status: "Ongoing",
    location: "Satna District, MP (30+ Villages)",
    beneficiaries: "30+ Rural Villages",
    outcomes: "Strengthened community outreach, MNREGA coordination, tribal welfare, and medical checkup camps.",
    description:
      "Collaborated with KARTIKEY Samaj Sewa Samadhan Samiti in Satna to execute grassroots community outreach, women empowerment drives, and rural asset creation.",
    highlights: [
      "30+ villages covered under outreach programs",
      "Tree plantation with Forest Department",
      "Medical & eye checkup camps organized",
      "MNREGA documentation & compliance support",
    ],
    image: "home",
  },
];
