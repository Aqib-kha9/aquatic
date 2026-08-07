// Geographical Footprint & District Coverage Data
// Total 49 Districts across 5 States

export interface StateCoverage {
  sNo: number;
  state: string;
  districtCount: number;
  workAreas: string;
  remarks: string;
  highlightDistricts?: string[];
  gradient: string;
}

export const stateCoverages: StateCoverage[] = [
  {
    sNo: 1,
    state: "Madhya Pradesh",
    districtCount: 18,
    workAreas: "Agriculture, Fisheries, Nutrition, R&D Training, Student Internship Programs",
    remarks: "Full state coverage for Govt departments. Ground-level Monitoring and Impact Assessment Report writing for state & central schemes.",
    highlightDistricts: ["Chhatarpur", "Satna", "Bhopal", "Raisen", "Narmadapuram", "Katni", "Rewa", "Umariya", "Dindori", "Panna", "Alirajpur", "Dewas", "Jabalpur", "Khandwa", "Chitrakoot", "Indore"],
    gradient: "from-blue-600 to-cyan-500",
  },
  {
    sNo: 2,
    state: "Uttar Pradesh",
    districtCount: 10,
    workAreas: "Agri Infrastructure, Dairy & Livestock, Farmers Capacity Building, Water Conservation Work in Bundelkhand Areas",
    remarks: "Special focus on Bundelkhand water security, dairy development, and farmers training.",
    highlightDistricts: ["Chitrakoot", "Banda", "Mahoba", "Jhansi", "Lalitpur"],
    gradient: "from-emerald-600 to-teal-500",
  },
  {
    sNo: 3,
    state: "Chhattisgarh",
    districtCount: 8,
    workAreas: "Fish Farm Development, Organic Farming, Tribal Family Training & Livelihood Activity Support",
    remarks: "Dedicated support for tribal family empowerment, sustainable aquaculture, and organic inputs.",
    highlightDistricts: ["Raipur", "Durg", "Bastar", "Bilaspur"],
    gradient: "from-purple-600 to-indigo-500",
  },
  {
    sNo: 4,
    state: "Rajasthan",
    districtCount: 6,
    workAreas: "Water Resources Management, Agri Extension, Rural Skill Development",
    remarks: "Empowering dryland farmers with water management techniques and skill acquisition.",
    highlightDistricts: ["Jaipur", "Kota", "Udaipur"],
    gradient: "from-amber-600 to-orange-500",
  },
  {
    sNo: 5,
    state: "Maharashtra",
    districtCount: 7,
    workAreas: "Fisheries Farming Support in Tribal Farmers & Other Livelihood Activity",
    remarks: "Technical guidance, water body utilization, and market linkage for tribal aqua culturists.",
    highlightDistricts: ["Nagpur", "Gondia", "Gadchiroli"],
    gradient: "from-rose-600 to-pink-500",
  },
];

export const totalDistricts = 49;
export const totalStates = 5;
