// Ecosystem data - the core interactive tree model with 6 branch verticals

export interface Branch {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  overview: string;
  color: string;
  gradient: string;
  icon: string;
  services: string[];
  features: string[];
  impact: { label: string; value: string }[];
  achievements: string[];
}

export const branches: Branch[] = [
  {
    slug: "aquacons",
    name: "AQUACONS",
    shortName: "AQUACONS",
    tagline: "Aquatic Nature Consultancy Services",
    description:
      "A leading consultancy and advisory firm in India, offering specialized services in agriculture, food processing, animal husbandry, climate change, socio-economic research, and infrastructure development.",
    overview:
      "AQUACONS, a subsidiary of AQUATIC Nature Pvt. Ltd., is a leading consultancy and advisory firm in India, offering specialized services in agriculture, food processing, animal husbandry, climate change, socio-economic research, and infrastructure development. With a strong track record of delivering over 20 successful projects, AQUACONS is backed by a multidisciplinary team of experts. Its consistent financial growth and expert-driven approach reflect its credibility and commitment to sustainable, forward-thinking solutions.",
    color: "#0369a1",
    gradient: "from-sky-500 to-blue-700",
    icon: "consultancy",
    services: [
      "Agriculture & Rural Development Advisory",
      "Food Processing Consultancy",
      "Animal Husbandry & Fisheries Planning",
      "Climate Change & Sustainability Strategy",
      "Socio-Economic Research & Studies",
      "Infrastructure Development Planning",
      "Project Monitoring & Evaluation",
      "Policy Advocacy & Documentation",
    ],
    features: [
      "Multidisciplinary team of certified experts",
      "20+ successfully delivered projects",
      "Data-driven and research-backed approach",
      "End-to-end project lifecycle support",
      "Strong network with government & research bodies",
    ],
    impact: [
      { label: "Projects Delivered", value: "20+" },
      { label: "Expert Team", value: "15+" },
      { label: "Sectors Covered", value: "6" },
      { label: "Client Satisfaction", value: "98%" },
    ],
    achievements: [
      "Delivered 20+ consultancy projects across India",
      "Recognized for sustainable development advisory",
      "Partnered with NABARD, NFDB, and ICAR institutes",
      "Consistent year-on-year financial growth",
    ],
  },
  {
    slug: "aquatic-agrix",
    name: "AQUATIC AgriX",
    shortName: "AgriX",
    tagline: "Modern Agriculture Solutions",
    description:
      "Empowering farmers with modern agricultural inputs, smart farming techniques, and sustainable agri-tech solutions for higher productivity.",
    overview:
      "AQUATIC AgriX is the agricultural technology vertical of AQUATIC Nature Pvt. Ltd., dedicated to transforming traditional farming through modern inputs, smart techniques, and sustainable practices. We supply quality seeds, fertilizers, and tools while promoting precision farming that increases yield and protects soil health for future generations.",
    color: "#16a34a",
    gradient: "from-green-500 to-emerald-700",
    icon: "leaf",
    services: [
      "Quality Seed Supply",
      "Organic & Bio Fertilizers",
      "Modern Farming Equipment",
      "Precision Agriculture Advisory",
      "Soil Testing & Health Cards",
      "Crop Protection Solutions",
      "Irrigation System Design",
      "Post-Harvest Management",
    ],
    features: [
      "Certified and tested agricultural inputs",
      "Soil-health focused approach",
      "Direct-to-farmer supply chain",
      "Technical support & field demonstrations",
      "Affordable pricing for rural communities",
    ],
    impact: [
      { label: "Farmers Reached", value: "500+" },
      { label: "Acres Covered", value: "2000+" },
      { label: "Yield Improvement", value: "35%" },
      { label: "Villages Served", value: "40+" },
    ],
    achievements: [
      "Supplied quality inputs to 500+ farmers",
      "Improved average crop yield by 35%",
      "Promoted organic farming in 40+ villages",
      "Established 5 model demonstration farms",
    ],
  },
  {
    slug: "aquatic-bio-input",
    name: "Aquatic Nature Bio Input",
    shortName: "Bio Input",
    tagline: "Sustainable Bio Solutions",
    description:
      "Manufacturing and supplying eco-friendly bio-inputs, probiotics, and natural supplements for fisheries, aquaculture, and agriculture.",
    overview:
      "Aquatic Nature Bio Input is the bio-technology vertical focused on manufacturing eco-friendly biological inputs for aquaculture and agriculture. We produce probiotics, bio-fertilizers, feed supplements, and water treatment solutions that enhance productivity while maintaining ecological balance and reducing chemical dependency.",
    color: "#0891b2",
    gradient: "from-cyan-500 to-teal-700",
    icon: "bio",
    services: [
      "Aquaculture Probiotics",
      "Bio-Fertilizers & Bio-Pesticides",
      "Fish Feed Supplements",
      "Water Quality Treatment Products",
      "Soil Microbe Formulations",
      "Composting Accelerators",
      "Immunity Boosters for Aquatic Life",
      "Custom Bio-Input Formulations",
    ],
    features: [
      "100% eco-friendly and non-toxic formulations",
      "Lab-tested for safety and efficacy",
      "Reduces chemical usage by up to 60%",
      "Improves water and soil health naturally",
      "Suitable for organic certification programs",
    ],
    impact: [
      { label: "Products Developed", value: "12+" },
      { label: "Chemical Reduction", value: "60%" },
      { label: "Ponds Treated", value: "300+" },
      { label: "Survival Rate Boost", value: "25%" },
    ],
    achievements: [
      "Developed 12+ proprietary bio-input products",
      "Reduced chemical dependency by 60% in partner farms",
      "Improved fish survival rates by 25%",
      "Certified for organic aquaculture use",
    ],
  },
  {
    slug: "aquatic-finance",
    name: "Aquatic Finance Development",
    shortName: "Finance",
    tagline: "Financial Empowerment",
    description:
      "Facilitating access to finance, credit, and development funding for rural communities, farmers, and aquatic entrepreneurs.",
    overview:
      "Aquatic Finance Development is the financial inclusion vertical that bridges the gap between rural communities and formal financial systems. We facilitate access to credit, government schemes, microfinance, and development funding for farmers, fishers, and aquatic entrepreneurs, enabling sustainable livelihoods and business growth.",
    color: "#d97706",
    gradient: "from-amber-500 to-orange-700",
    icon: "finance",
    services: [
      "Rural Credit Facilitation",
      "Government Scheme Linkage",
      "Microfinance Advisory",
      "Entrepreneur Loan Support",
      "Financial Literacy Programs",
      "Self-Help Group (SHG) Development",
      "Insurance & Risk Management",
      "Investment Planning for Agri-Business",
    ],
    features: [
      "Partnerships with banks & NBFCs",
      "Government scheme navigation support",
      "Tailored financial products for aquaculture",
      "SHG and FPO formation assistance",
      "Transparent and ethical advisory",
    ],
    impact: [
      { label: "Funds Facilitated", value: "₹2.5Cr+" },
      { label: "Beneficiaries", value: "800+" },
      { label: "SHGs Formed", value: "25+" },
      { label: "Loan Approval Rate", value: "85%" },
    ],
    achievements: [
      "Facilitated ₹2.5 Crore+ in rural credit",
      "Empowered 800+ beneficiaries with finance access",
      "Formed 25+ Self-Help Groups",
      "85% loan approval rate for assisted applications",
    ],
  },
  {
    slug: "mahima-alf",
    name: "Mahima ALF Enterprises",
    shortName: "Mahima ALF",
    tagline: "Aquarium Products & Services",
    description:
      "Manufacturing and servicing premium aquarium products, equipment, and ornamental fish for hobbyists and commercial setups.",
    overview:
      "Mahima ALF Enterprises is the aquarium products and services vertical of AQUATIC Nature Pvt. Ltd. We manufacture and supply premium aquariums, equipment, ornamental fish, and accessories while offering professional setup and maintenance services. From small home aquariums to large commercial installations, we bring aquatic dreams to life.",
    color: "#7c3aed",
    gradient: "from-violet-500 to-purple-700",
    icon: "aquarium",
    services: [
      "Aquarium Design & Manufacturing",
      "Ornamental Fish Supply",
      "Aquarium Equipment & Accessories",
      "Installation & Setup Services",
      "Maintenance & Cleaning Contracts",
      "Custom Theme Aquariums",
      "Commercial Aquarium Solutions",
      "Aquascaping & Decoration",
    ],
    features: [
      "950+ aquariums delivered",
      "Custom design for any space",
      "Premium quality glass & equipment",
      "Professional maintenance team",
      "Wide variety of ornamental fish species",
    ],
    impact: [
      { label: "Aquariums Delivered", value: "950+" },
      { label: "Happy Clients", value: "700+" },
      { label: "Fish Species", value: "120+" },
      { label: "Service Contracts", value: "150+" },
    ],
    achievements: [
      "Delivered 950+ aquariums across India",
      "Served 700+ satisfied clients",
      "Stocked 120+ ornamental fish species",
      "150+ active maintenance contracts",
    ],
  },
  {
    slug: "aquatic-aquacare",
    name: "AQUATIC AquaCare",
    shortName: "AquaCare",
    tagline: "Fish Health & Care",
    description:
      "Comprehensive fish health management, disease diagnosis, treatment, and aquaculture care services for sustainable fisheries.",
    overview:
      "AQUATIC AquaCare is the dedicated fish health and aquaculture care vertical. We provide comprehensive health management, disease diagnosis, treatment protocols, and care services for fisheries and aquaculture farms. Our expert team ensures healthy aquatic life through preventive care, timely intervention, and sustainable management practices.",
    color: "#dc2626",
    gradient: "from-rose-500 to-red-700",
    icon: "health",
    services: [
      "Fish Disease Diagnosis",
      "Health Assessment & Checkups",
      "Treatment Protocol Design",
      "Water Quality Management",
      "Vaccination Programs",
      "Quarantine Management",
      "Nutrition & Feed Planning",
      "Emergency Care Services",
    ],
    features: [
      "On-site diagnostic services",
      "Expert veterinary team",
      "Preventive health programs",
      "24/7 emergency support",
      "Sustainable treatment methods",
    ],
    impact: [
      { label: "Farms Served", value: "150+" },
      { label: "Disease Cases Resolved", value: "500+" },
      { label: "Survival Rate", value: "92%" },
      { label: "Emergency Response", value: "24/7" },
    ],
    achievements: [
      "Served 150+ aquaculture farms",
      "Resolved 500+ disease cases",
      "Achieved 92% average survival rate",
      "24/7 emergency care response system",
    ],
  },
];

export const getBranchBySlug = (slug: string): Branch | undefined =>
  branches.find((b) => b.slug === slug);
