// Fish Farmers Training Program Breakdown
// Source: Official profile page 20 (Total 500 Farmers Trained)

export interface DistrictFishTraining {
  sNo: number;
  location: string;
  farmersTrained: number;
  keyTopics: string[];
}

export const fishTrainingData: DistrictFishTraining[] = [
  { sNo: 1, location: "Narmadapuram", farmersTrained: 50, keyTopics: ["Pond management", "Hatchery seed selection", "Water quality"] },
  { sNo: 2, location: "Katni", farmersTrained: 60, keyTopics: ["Disease prevention", "Nutritional management", "Feeding practices"] },
  { sNo: 3, location: "Matkuli", farmersTrained: 40, keyTopics: ["Contemporary fish culture", "Water testing", "Stock density"] },
  { sNo: 4, location: "Pipariya", farmersTrained: 50, keyTopics: ["Balanced feeding", "Market linkages", "Pond maintenance"] },
  { sNo: 5, location: "Badamalehra", farmersTrained: 50, keyTopics: ["Climate-resilient aquaculture", "Seed quality", "Bio-inputs"] },
  { sNo: 6, location: "Gadimalehra", farmersTrained: 40, keyTopics: ["Fish healthcare", "Water parameter monitoring", "Growth optimization"] },
  { sNo: 7, location: "Chhatarpur", farmersTrained: 60, keyTopics: ["Pond preparation", "Organic feeds", "Harvesting techniques"] },
  { sNo: 8, location: "Rewa", farmersTrained: 50, keyTopics: ["Integrated fish farming", "Disease control", "Income generation"] },
  { sNo: 9, location: "Umariya", farmersTrained: 25, keyTopics: ["Tribal aquaculture support", "Water quality maintenance", "Seed rearing"] },
  { sNo: 10, location: "Dindori", farmersTrained: 25, keyTopics: ["Livelihood development", "Balanced nutrition", "Local fish species"] },
];

export const totalFishFarmersTrained = 500;
