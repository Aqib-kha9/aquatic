// Career / Join Us data

export interface JobRole {
  id: string;
  title: string;
  type: "Full-time" | "Part-time" | "Contract" | "Internship";
  location: string;
  department: string;
  description: string;
  requirements: string[];
}

export const internships: JobRole[] = [
  {
    id: "i1",
    title: "Aquaculture Research Intern",
    type: "Internship",
    location: "Chhatarpur, MP",
    department: "Research & Development",
    description: "Join our R&D team to conduct research on sustainable aquaculture practices and bio-input development.",
    requirements: ["B.Sc/M.Sc in Aquaculture, Fisheries, or Marine Biology", "Research methodology knowledge", "6 months commitment", "Field work willingness"],
  },
  {
    id: "i2",
    title: "Aquarium Design Intern",
    type: "Internship",
    location: "Chhatarpur, MP",
    department: "Mahima ALF Enterprises",
    description: "Learn aquarium design, setup, and maintenance while working on real client projects.",
    requirements: ["Interest in aquatic life and design", "Basic knowledge of aquarium systems", "3-6 months commitment", "Creative aptitude"],
  },
  {
    id: "i3",
    title: "Agriculture Extension Intern",
    type: "Internship",
    location: "Multiple districts, MP",
    department: "AQUATIC AgriX",
    description: "Work directly with farmers to promote modern agricultural practices and bio-input adoption.",
    requirements: ["B.Sc Agriculture or related field", "Good communication skills", "Willingness to travel", "3 months commitment"],
  },
  {
    id: "i4",
    title: "Digital Marketing Intern",
    type: "Internship",
    location: "Remote / Chhatarpur, MP",
    department: "Marketing",
    description: "Support digital marketing initiatives, social media management, and content creation for all verticals.",
    requirements: ["Marketing/Communications background", "Social media savvy", "Content creation skills", "3 months commitment"],
  },
];

export const jobRoles: JobRole[] = [
  {
    id: "j1",
    title: "Senior Aquaculture Trainer",
    type: "Full-time",
    location: "Chhatarpur, MP",
    department: "Training & Development",
    description: "Lead aquaculture training programs and develop curriculum for rural capacity building initiatives.",
    requirements: ["5+ years aquaculture experience", "Training/teaching experience", "M.Sc in Fisheries or related", "Excellent communication skills"],
  },
  {
    id: "j2",
    title: "Field Staff - Aquaculture",
    type: "Full-time",
    location: "Multiple districts, MP",
    department: "Operations",
    description: "Provide on-field support to fish farmers, conduct demonstrations, and monitor project implementation.",
    requirements: ["B.Sc in Fisheries/Aquaculture", "2+ years field experience", "Two-wheeler with license", "Local language proficiency"],
  },
  {
    id: "j3",
    title: "Aquarium Maintenance Technician",
    type: "Full-time",
    location: "Chhatarpur, MP",
    department: "Mahima ALF Enterprises",
    description: "Perform aquarium installation, maintenance, and servicing for residential and commercial clients.",
    requirements: ["Experience in aquarium maintenance", "Knowledge of filtration systems", "Customer service skills", "Valid driving license"],
  },
  {
    id: "j4",
    title: "Consultancy Expert - Agriculture",
    type: "Contract",
    location: "Remote / On-site",
    department: "AQUACONS",
    description: "Provide expert consultancy on agriculture, rural development, and project evaluation for client organizations.",
    requirements: ["10+ years experience", "Post-graduation in Agriculture/Rural Development", "Proven consultancy track record", "Strong analytical skills"],
  },
  {
    id: "j5",
    title: "Bio-Input Production Manager",
    type: "Full-time",
    location: "Chhatarpur, MP",
    department: "Aquatic Nature Bio Input",
    description: "Manage bio-input manufacturing operations, quality control, and product development.",
    requirements: ["Microbiology/Biotechnology background", "Production management experience", "Quality control knowledge", "5+ years experience"],
  },
  {
    id: "j6",
    title: "Finance & SHG Coordinator",
    type: "Full-time",
    location: "Chhatarpur, MP",
    department: "Aquatic Finance Development",
    description: "Coordinate with Self-Help Groups, facilitate financial inclusion, and manage rural credit programs.",
    requirements: ["B.Com/BBA or related", "Experience with rural finance/SHGs", "Local language skills", "2+ years experience"],
  },
];

export const volunteerAreas = [
  "Community Outreach & Awareness",
  "Field Training Support",
  "Research & Documentation",
  "Event Management",
  "Content & Social Media",
  "Aquarium Care Assistance",
];
