import { Target, Users, Calendar, Shield } from "lucide-react";

export const processData = {
  hero: {
    badge: "HOW IT WORKS",
    headline: "Simple Process, Powerful Results",
    description:
      "We've perfected a 4-step system that consistently fills aesthetic clinics with high-quality patients. No guesswork, no wasted ad spend—just predictable growth.",
  },

  funnel: {
    title: "Our Proven Marketing Funnel",
    subtitle: "From first click to confirmed booking—automated and optimized",
    steps: [
      {
        id: 1,
        icon: <Target size={32} strokeWidth={1.5} />,
        title: "Targeted Ads",
        subtitle: "Reach Your Ideal Patients",
        description:
          "We run precision-targeted campaigns on Meta & Google to attract patients actively searching for aesthetic treatments.",
        color: "#60a5fa",
      },
      {
        id: 2,
        icon: <Users size={32} strokeWidth={1.5} />,
        title: "Qualifying Leads",
        description:
          "Our medically trained team vets every inquiry, qualifying patients and filtering out tire-kickers.",
        color: "#a78bfa",
      },
      {
        id: 3,
        icon: <Calendar size={32} strokeWidth={1.5} />,
        title: "Confirm Booking Date",
        description:
          "Qualified leads are seamlessly booked into your calendar with automated confirmations and reminders.",
        color: "#34d399",
      },
      {
        id: 4,
        icon: <Shield size={32} strokeWidth={1.5} />,
        title: "Secure Deposit",
        description:
          "We collect deposits upfront to ensure serious patients and protect your calendar from no-shows.",
        color: "#fbbf24",
      },
    ],
  },

  detailedSteps: [
    {
      step: "01",
      title: "Targeted Ads",
      headline: "We Put Your Clinic in Front of Ready-to-Buy Patients",
      description:
        "We don't waste your budget on random clicks. Our campaigns target people actively searching for treatments like Botox, fillers, and laser services in your area.",
      features: [
        "Hyper-targeted audiences (age, location, interests, behavior)",
        "A/B tested ad creatives designed to convert",
        "Real-time campaign optimization",
        "Detailed performance tracking & reporting",
      ],
      result: "Average Cost Per Lead: 40% lower than industry standard",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    },
    {
      step: "02",
      title: "Qualifying Leads",
      headline: "Only Serious Patients Make It Through",
      description:
        "Our medically trained team personally vets every lead. We ask the right questions, verify interest, and ensure they're a good fit before they ever reach your calendar.",
      features: [
        "Dedicated team handles all inquiries",
        "Pre-consultation questionnaires",
        "Budget and treatment verification",
        "Immediate follow-up (no leads go cold)",
      ],
      result: "85%+ of booked consultations convert to treatments",
      image:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80",
    },
    {
      step: "03",
      title: "Confirm Booking Date",
      headline: "Appointments Flow Directly Into Your Calendar",
      description:
        "Once qualified, patients are booked instantly. Our system syncs with your calendar, sends automated confirmations, and follows up with reminders so no-shows become rare.",
      features: [
        "Calendar integration (Google Calendar, Calendly, custom CRM)",
        "Automated SMS & email confirmations",
        "Pre-appointment reminders (48hrs & 24hrs before)",
        "Easy rescheduling options",
      ],
      result: "No-show rate reduced by 60% with our reminder system",
      image:
        "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=800&q=80",
    },
    {
      step: "04",
      title: "Secure Deposit",
      headline: "Protect Your Time and Revenue",
      description:
        "We collect non-refundable deposits at booking to lock in serious patients. This step alone eliminates last-minute cancellations and ensures you're only seeing committed clients.",
      features: [
        "Automated deposit collection via Stripe/PayPal",
        "Customizable deposit amounts per treatment",
        "Deposits applied to final treatment cost",
        "Instant payment confirmations",
      ],
      result: "95% booking retention rate with deposit system",
      image:
        "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&q=80",
    },
  ],

  performanceModel: {
    badge: "PERFORMANCE-BASED",
    headline: "We Only Win When You Win",
    description:
      "Unlike traditional agencies that charge you regardless of results, our model is built on your success. We're invested in filling your calendar—not just running ads.",
    stats: [
      {
        number: "1400+",
        label: "Confirmed Bookings",
        description: "Delivered to clinics last year",
      },
      {
        number: "4+",
        label: "Years Experience",
        description: "Specializing in aesthetics",
      },
      {
        number: "85%",
        label: "Success Rate",
        description: "Qualified leads convert to treatments",
      },
      {
        number: "20/7",
        label: "Support Available",
        description: "Our team is always on call",
      },
    ],
    features: [
      "You only pay for confirmed, qualified bookings",
      "No long-term contracts—cancel anytime",
      "Full transparency with real-time dashboards",
      "Dedicated account manager assigned to your clinic",
    ],
  },
};
