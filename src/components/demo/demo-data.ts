// SAMPLE CONTENT ONLY. Every figure, project and client name below is a placeholder for the homepage demo.
// Replace it with the client's real information before this design goes live.

export const STATS = [
  { value: "10+", label: "Years of experience" },
  { value: "500+", label: "Business clients" },
  { value: "750+", label: "Products in catalogue" },
  { value: "24/7", label: "Technical support" },
];

export const SOLUTIONS = [
  { title: "ISP & FTTx", text: "OLT, ONU, splitters and fiber tools to build and grow an access network.", href: "/fttx-solution", icon: "M4 12a8 8 0 0116 0M7.5 12a4.5 4.5 0 019 0M12 12v8M9 20h6" },
  { title: "Office Networking", text: "Routing, switching and Wi-Fi planned around your floor, users and budget.", href: "/networking", icon: "M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4M6 16v-4h12v4" },
  { title: "Server Room & Data Center", text: "Servers, storage, racks and raised floor for a room that stays reliable.", href: "/server-and-storage", icon: "M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01" },
  { title: "Power Backup", text: "UPS, IPS and solar backup sized to keep your equipment running.", href: "/ups-and-ips", icon: "M13 2L4 14h7l-1 8 9-12h-7z" },
];

export const SERVICES = ["Network design", "Supply", "Installation", "Fiber splicing", "Configuration", "Maintenance (AMC)"];

export const INDUSTRIES = ["Internet Service Providers", "Banks & Finance", "Factories & RMG", "Education", "Government", "Healthcare", "Hotels", "Corporate Offices"];

export const STEPS = [
  { title: "Requirement", text: "We listen to what you need and visit the site if required." },
  { title: "Design", text: "Our engineers prepare a solution and a clear quotation." },
  { title: "Supply", text: "Genuine equipment is delivered with warranty." },
  { title: "Installation", text: "We install, configure and test the whole set-up." },
  { title: "Support", text: "We stay with you for maintenance and troubleshooting." },
];

export const PROJECTS = [
  { title: "Fiber backbone for a regional ISP", place: "Sample location, Dhaka", tag: "ISP & FTTx" },
  { title: "Campus Wi-Fi and switching", place: "Sample location, Gazipur", tag: "Networking" },
  { title: "Server room build and power backup", place: "Sample location, Chattogram", tag: "Data Center" },
];

export const CLIENTS = ["Client One", "Client Two", "Client Three", "Client Four", "Client Five", "Client Six"];

export const PHONE = "+8801844600030";
export const EMAIL = "info@dcores.net";
export const whatsapp = (text: string) => `https://wa.me/${PHONE.replace("+", "")}?text=${encodeURIComponent(text)}`;
