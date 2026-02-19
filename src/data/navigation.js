import { Users, Calendar, Workflow, Globe } from "lucide-react";

export const navigationData = {
  logo: "ASCENCIO",
  links: [
    { text: "Home", path: "/" },
    {
      text: "Services",
      path: "/services",
      hasDropdown: true,
      submenu: [
        {
          text: "Lead Generation",
          path: "/services#lead-generation",
          icon: <Users size={20} strokeWidth={1.5} />,
        },
        {
          text: "Social Media & Calendar",
          path: "/services#social-media",
          icon: <Calendar size={20} strokeWidth={1.5} />,
        },
        {
          text: "Automations",
          path: "/services#automations",
          icon: <Workflow size={20} strokeWidth={1.5} />,
        },
        {
          text: "Website Design",
          path: "/services#website",
          icon: <Globe size={20} strokeWidth={1.5} />,
        },
      ],
    },
    { text: "How It Works", path: "/#how-it-works" },
    { text: "Contact", path: "/contact" }, // ADDED THIS
  ],
  ctaButton: {
    text: "Get Started",
    path: "/contact", // UPDATED THIS to go to contact page
  },
};
