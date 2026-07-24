// Admin Dashboard mock data

export const dashboardStats = {
  orderValue: "₹ 4,85,000",
  products: 48,
  trainings: 12,
  orders: 156,
  applications: 89,
  homeProducts: 6,
  homeTrainings: 4,
};

export const dashboardMenu = [
  { label: "Home", href: "/admin", icon: "home" },
  { label: "Products", href: "/admin/products", icon: "product" },
  { label: "Trainings", href: "/admin/trainings", icon: "training" },
  { label: "Orders", href: "/admin/orders", icon: "order" },
  { label: "Applications", href: "/admin/applications", icon: "application" },
  { label: "Trainers", href: "/admin/trainers", icon: "trainer" },
  { label: "Student Registrations", href: "/admin/students", icon: "student" },
  { label: "Contacts", href: "/admin/contacts", icon: "contact" },
  { label: "Jobs", href: "/admin/jobs", icon: "job" },
  { label: "Franchises", href: "/admin/franchises", icon: "franchise" },
  { label: "Consultancy Bookings", href: "/admin/consultancy", icon: "consultancy" },
  { label: "Research Papers", href: "/admin/research", icon: "research" },
  { label: "Internal Publications", href: "/admin/publications", icon: "publication" },
  { label: "News and Events", href: "/admin/events", icon: "event" },
  { label: "Gallery", href: "/admin/gallery", icon: "gallery" },
];

export const recentOrders = [
  { id: "ORD-001", customer: "Rajesh Kumar", product: "Premium Aquarium Set", amount: "₹ 12,500", status: "Completed", date: "2026-07-22" },
  { id: "ORD-002", customer: "Priya Sharma", product: "Ornamental Fish (10)", amount: "₹ 3,200", status: "Pending", date: "2026-07-21" },
  { id: "ORD-003", customer: "Mohammed Ali", product: "Bio-Input Pack", amount: "₹ 4,800", status: "Completed", date: "2026-07-20" },
  { id: "ORD-004", customer: "Sunita Devi", product: "Aquarium Maintenance", amount: "₹ 2,500", status: "Processing", date: "2026-07-19" },
  { id: "ORD-005", customer: "Arjun Singh", product: "Fish Feed Supplement", amount: "₹ 1,800", status: "Completed", date: "2026-07-18" },
];

export const recentApplications = [
  { id: "APP-001", name: "Vikram Patel", role: "Aquaculture Research Intern", status: "Reviewed", date: "2026-07-22" },
  { id: "APP-002", name: "Anjali Gupta", role: "Aquarium Design Intern", status: "Pending", date: "2026-07-21" },
  { id: "APP-003", name: "Deepak Yadav", role: "Field Staff - Aquaculture", status: "Shortlisted", date: "2026-07-20" },
  { id: "APP-004", name: "Meena Kumari", role: "Finance & SHG Coordinator", status: "Pending", date: "2026-07-19" },
];

export const products = [
  { id: "PRD-001", name: "Premium Glass Aquarium 3ft", category: "Aquarium", price: "₹ 8,500", stock: 24, status: "Active" },
  { id: "PRD-002", name: "Ornamental Fish - Guppy Pair", category: "Fish", price: "₹ 150", stock: 320, status: "Active" },
  { id: "PRD-003", name: "Aquaculture Probiotics 1L", category: "Bio-Input", price: "₹ 650", stock: 85, status: "Active" },
  { id: "PRD-004", name: "Aquarium Filter System", category: "Equipment", price: "₹ 2,200", stock: 45, status: "Active" },
  { id: "PRD-005", name: "Fish Feed Supplement 5kg", category: "Feed", price: "₹ 1,200", stock: 60, status: "Active" },
  { id: "PRD-006", name: "Bio-Fertilizer 10kg", category: "Bio-Input", price: "₹ 480", stock: 120, status: "Active" },
];

export const trainings = [
  { id: "TRN-001", title: "Aquaculture Fundamentals", duration: "3 months", enrolled: 45, status: "Active" },
  { id: "TRN-002", title: "Aquarium Setup & Maintenance", duration: "1 month", enrolled: 28, status: "Active" },
  { id: "TRN-003", title: "Bio-Input Application", duration: "2 weeks", enrolled: 62, status: "Active" },
  { id: "TRN-004", title: "Rural Fisheries Development", duration: "6 months", enrolled: 18, status: "Active" },
];

export const trainers = [
  { id: "TR-001", name: "Dr. Suresh Nair", specialization: "Aquaculture", experience: "12 years", rating: 4.9 },
  { id: "TR-002", name: "Dr. Kavita Reddy", specialization: "Fish Health", experience: "8 years", rating: 4.8 },
  { id: "TR-003", name: "Prof. Ramesh Iyer", specialization: "Agriculture", experience: "15 years", rating: 5.0 },
  { id: "TR-004", name: "Mr. Anil Verma", specialization: "Aquarium Design", experience: "6 years", rating: 4.7 },
];
