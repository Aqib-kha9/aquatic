// Team Structure & Functional Units
// Source: Official profile page 26

export interface TeamUnit {
  role: string;
  responsibility: string;
  icon: string;
}

export const teamUnits: TeamUnit[] = [
  {
    role: "Project Management Team",
    responsibility: "Responsible for overall program planning, execution oversight, quality control, and multi-district administrative coordination.",
    icon: "briefcase",
  },
  {
    role: "Field Coordinators",
    responsibility: "Implement initiatives on the ground, engage local beneficiaries, coordinate village meetings, and collect empirical survey data.",
    icon: "map",
  },
  {
    role: "Technical Experts",
    responsibility: "Authorities in agronomy, aquaculture, hatchery techniques, climate-smart agriculture, soil testing, and public health sanitation.",
    icon: "research",
  },
  {
    role: "Training & Capacity Building Team",
    responsibility: "Organize interactive workshops, seminars, 3-month student internship modules, and online training sessions for farmers & youth.",
    icon: "training",
  },
  {
    role: "Monitoring & Evaluation (M&E) Team",
    responsibility: "Evaluate program effectiveness, perform baseline & endline studies, compile impact assessment reports, and provide policy feedback.",
    icon: "check",
  },
  {
    role: "Administrative & Support Staff",
    responsibility: "Facilitate seamless logistics, manage compliance, coordinate with government bodies, and maintain documentation across all state activities.",
    icon: "shield",
  },
];
