// index.js
import analysisDashboard from "../assets/analysisDashboard.png";
import aiEmail from "../assets/Aiemail.png";
import storeIt from "../assets/storeit.png";


export const servicesData = [
  {
    title: "Frontend Development",
    description:
      "Pixel-perfect, performant interfaces are my craft. I build scalable React and Next.js applications with clean component architecture, optimized rendering, and seamless API integrations — turning Figma designs into production-grade web experiences.",
    items: [
      {
        title: "React & Next.js",
        description: "(SSR, CSR, Server Components, App Router)",
      },
      {
        title: "UI Engineering",
        description: "(TypeScript, Tailwind CSS, Responsive Design)",
      },
      {
        title: "Performance Optimization",
        description:
          "(Virtualization, Memoization, Lazy Loading, Code Splitting)",
      },
    ],
  },
  {
    title: "Full-Stack Web Apps",
    description:
      "From authentication to deployment, I own the full product lifecycle. I architect end-to-end web applications with robust backends, scalable databases, and CI/CD pipelines — delivering reliable software that scales.",
    items: [
      {
        title: "API Development",
        description: "(REST, GraphQL, WebSockets, OpenAI API)",
      },
      {
        title: "Backend & Database",
        description: "(Node.js, PostgreSQL, Prisma, AWS Lambda)",
      },
      {
        title: "Auth & Security",
        description: "(JWT, Protected Routes, Session Management)",
      },
    ],
  },
  {
    title: "Mobile Development",
    description:
      "A single codebase, two platforms, zero compromise. I build cross-platform mobile apps with React Native and Expo — delivering smooth, native-feel experiences for iOS and Android with persistent state and clean UI components.",
    items: [
      {
        title: "React Native & Expo",
        description: "(Cross-platform iOS & Android apps)",
      },
      {
        title: "State Management",
        description: "(Redux, Zustand, Context API, Custom Hooks)",
      },
      {
        title: "Mobile UI/UX",
        description: "(Responsive layouts, Gesture handling, Animations)",
      },
    ],
  },
  {
    title: "Analytics & Data Visualization",
    description:
      "Raw data is useless without clarity. I build interactive dashboards and real-time analytics interfaces using Chart.js and D3.js — giving teams the visibility they need to make faster, smarter decisions.",
    items: [
      {
        title: "Dashboard Engineering",
        description: "(Chart.js, D3.js, Drag-and-drop layouts via React DnD)",
      },
      {
        title: "Real-Time Data",
        description: "(WebSockets, Streaming, Multi-parameter filtering)",
      },
      {
        title: "Large-Scale Rendering",
        description:
          "(3,700+ location data, clustered markers, virtualization)",
      },
    ],
  },
];

export const projects = [
  {
    id: 1,
    name: "Enterprise Analytics Dashboard",
    description:
      "Scalable analytics dashboard visualizing data for 3,700+ restaurant locations with real-time multi-parameter filtering across 6+ REST APIs. Optimized rendering by 95% through virtualization and memoization.",
    href: "",
    image: analysisDashboard,
    bgImage: analysisDashboard,
    frameworks: [
      { id: 1, name: "Next.js 14" },
      { id: 2, name: "React.js" },
      { id: 3, name: "TypeScript" },
      { id: 4, name: "Tailwind CSS" },
      { id: 5, name: "REST APIs" },
    ],
  },
  {
    id: 2,
    name: "AI Email Client SaaS",
    description:
      "AI-powered email client generating 10+ contextual GPT-4 suggestions per query with Stripe subscription billing and webhook-based premium feature access control.",
    href: "https://g-drive-clone-storeit.vercel.app",
    image: aiEmail,
    bgImage: aiEmail,
    frameworks: [
      { id: 1, name: "Next.js 14" },
      { id: 2, name: "TypeScript" },
      { id: 3, name: "OpenAI API" },
      { id: 4, name: "Prisma" },
      { id: 5, name: "PostgreSQL" },
      { id: 6, name: "Stripe" },
    ],
  },
  {
    id: 3,
    name: "Cloud Storage Platform",
    description:
      "Full-stack file management platform with OTP authentication, drag-and-drop multi-file uploads (50MB+), and global search indexing 1,000+ files with real-time storage analytics.",
    href: "https://g-drive-clone-storeit.vercel.app",
    image: storeIt,
    bgImage: storeIt,
    frameworks: [
      { id: 1, name: "Next.js" },
      { id: 2, name: "TypeScript" },
      { id: 3, name: "React.js" },
      { id: 4, name: "Tailwind CSS" },
      { id: 5, name: "Appwrite" },
    ],
  },
];

export const socials = [
  { name: "LinkedIn", href: "https://linkedin.com/in/vedant-vyas-00ba10285" },
  { name: "GitHub", href: "https://github.com/Vedant7211" },
  { name: "LeetCode", href: "https://leetcode.com/vyasvedant" },
];

export const contactInfo = [
  {email : "vyasvedant29@gmail.com"},
  {phone : "+91 9079889060"},
  

  

]
