// NGO & Institutional Collaborations Data
// Source: Official profile pages 10 & 11

export interface NGOPartner {
  id: string;
  name: string;
  location: string;
  ngoWork: string[];
  companyWork: string;
  tag: string;
}

export const ngoPartners: NGOPartner[] = [
  {
    id: "ngo-1",
    name: "Yug Purush Swami Vivekanand Educational & Social Welfare Society",
    location: "Khajuraho, Chhatarpur, MP",
    ngoWork: [
      "Samuhik vivah sammalan",
      "Skill development & training program with MSME department",
      "Project MOM collaboration with state government",
      "SHG promotion and livelihood activities",
      "Farmers training documentation & management work",
    ],
    companyWork: "Documentation & Management Work, Capacity Building",
    tag: "Social Welfare & MSME",
  },
  {
    id: "ngo-2",
    name: "KARTIKEY Samaj Sewa Samadhan Samiti",
    location: "Satna, MP",
    ngoWork: [
      "Tribes development & empowerment",
      "Women and child development initiatives",
      "Plantation drives in collaboration with forest department",
      "Medical camps, general health checkups & eye camps",
      "Rural development in collaboration with MNREGA",
    ],
    companyWork: "Documentation & Management Work, MNREGA Coordination",
    tag: "Tribal & Rural Development",
  },
  {
    id: "ngo-3",
    name: "Agriculture & Community Development Trust",
    location: "Chhatarpur, MP",
    ngoWork: [
      "Agriculture (Animal, Fishery, Poultry & Other Culture)",
      "Vermicompost culture & Education",
      "Labor, Employment, Health, Family Welfare",
      "Rural Development, Women Empowerment",
      "Waste Management & Eco-Restoration",
    ],
    companyWork: "Documentation & Technical Advisory Work",
    tag: "Agri & Eco Management",
  },
  {
    id: "ngo-4",
    name: "Rural Tribal Environmental Development & Conservation Team",
    location: "Patna, Bihar",
    ngoWork: [
      "Tribal Development Fund (TDF) implementation",
      "FPO Wadi project execution",
      "Skill development training",
      "Watershed Development Fund (WDF)",
      "Livelihood activities & community mobilization",
    ],
    companyWork: "NGO, WDF, FPO Documentation & Management Work",
    tag: "TDF & Watershed",
  },
  {
    id: "ngo-5",
    name: "Marghatnath Swami Rameshwaranand Seva Trust",
    location: "Satna, MP",
    ngoWork: [
      "Gosala, Gurukul & Dharmasala operations",
      "Training institute & skill development center",
      "Unemployment skill training and hiring drives",
      "Student scholarship & education loan assistance",
      "Women business training center & medical camps",
    ],
    companyWork: "Documentation & Program Management Work",
    tag: "Education & Skills",
  },
  {
    id: "ngo-6",
    name: "Vidhan Subhadra",
    location: "Uttar Pradesh",
    ngoWork: [
      "Tribal Development Fund (TDF)",
      "FPO Wadi project execution",
      "Skill development training",
      "Watershed Development Fund (WDF)",
      "Livelihood activities & community support",
    ],
    companyWork: "NGO, WDF, FPO Documentation & Management Work",
    tag: "FPO & Tribal Welfare",
  },
  {
    id: "ngo-7",
    name: "HANS Society",
    location: "Bhopal, MP",
    ngoWork: [
      "Field studies on climate change impact on local crops",
      "Capacity building for climate-resilient farming",
      "Soil health & water conservation workshops",
    ],
    companyWork: "Joint Impact Assessment Study & Report Publication",
    tag: "Climate Action",
  },
];
