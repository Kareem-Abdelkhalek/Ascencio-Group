import {
  Instagram,
  Linkedin,
  Facebook,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

export const footerData = {
  logo: "ASCENCIO",
  tagline:
    "Strategic marketing for Aesthetic Clinics ready to scale beyond word-of-mouth.",
  sections: [
    {
      title: "Quick Links",
      links: [
        { text: "Home", path: "/" },
        { text: "Services", path: "/services" },
        { text: "How It Works", path: "/how-it-works" },
        { text: "Contact", path: "/contact" },
      ],
    },
    {
      title: "Services",
      links: [
        { text: "Lead Generation", path: "/services#lead-generation" },
        { text: "Social Media Management", path: "/services#social-media" },
        { text: "Marketing Automations", path: "/services#automations" },
        { text: "Website Design", path: "/services#website" },
      ],
    },
    {
      title: "Contact",
      links: [
        {
          text: "hello@ascencio.com",
          path: "mailto:hello@ascencio.com",
          icon: <Mail size={16} />,
        },
        {
          text: "+44 123 456 7890",
          path: "tel:+441234567890",
          icon: <Phone size={16} />,
        },
        {
          text: "London, UK",
          path: "#",
          icon: <MapPin size={16} />,
        },
      ],
    },
  ],
  social: [
    {
      name: "Instagram",
      url: "https://www.instagram.com/ascencio.group/",
      icon: <Instagram size={20} strokeWidth={1.5} />,
    },
    {
      name: "LinkedIn",
      url: "https://linkedin.com",
      icon: <Linkedin size={20} strokeWidth={1.5} />,
    },
    {
      name: "Facebook",
      url: "https://facebook.com",
      icon: <Facebook size={20} strokeWidth={1.5} />,
    },
  ],
  copyright: "© 2025 ASCENCIO Group. All rights reserved.",
  legal: [
    { text: "Privacy Policy", path: "/privacy" },
    { text: "Terms of Service", path: "/terms" },
  ],
};
