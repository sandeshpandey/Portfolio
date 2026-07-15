export type ProjectIcon = "health" | "chart" | "flag" | "phone";

export type Project = {
  id: string;
  name: string;
  company: string;
  description: string;
  tech: string[];
  coverGradient: string;
  icon: ProjectIcon;
  url?: string;
};

export type Experience = {
  id: string;
  company: string;
  role: string;
  period: string;
  achievements: string[];
  current?: boolean;
};

export type Stat = {
  value: string;
  label: string;
};

export type SkillGroup = {
  category: string;
  skills: string[];
};

export const personal = {
  name: "Sandesh Pandey",
  title: "Frontend Developer — React & React Native",
  summary:
    "Experienced Software Developer with a proven track record in developing and delivering high-quality mobile and web applications. Proficient in React Native, React, and TypeScript, with a strong foundation in frontend development.",
  email: "sandeshpandey98@gmail.com",
  phone: "+977-9845295221",
  phoneHref: "tel:+9779845295221",
  github: "https://github.com/sandeshpandey",
  linkedin: "https://linkedin.com/in/sandeshpandey98",
  githubHandle: "sandeshpandey",
  linkedinHandle: "sandeshpandey98",
  resumePdf: "/Sandesh_Pandey_Resume.pdf",
  location: "Nepal",
  spokenLanguages: ["English", "Nepali", "Hindi"],
};

export const stats: Stat[] = [
  { value: "7+", label: "Years experience" },
  { value: "6", label: "Companies" },
  { value: "10+", label: "Apps shipped" },
  { value: "2", label: "Platforms (iOS & Android)" },
];

export const education = {
  degree: "BSc (Hons) Computing",
  school: "London Metropolitan University",
  year: "2019",
};

export const projects: Project[] = [
  {
    id: "healthcare",
    name: "Healthcare Management App",
    company: "Logictive Solutions",
    description:
      "User-facing features for managing patients, caregivers, and staff — built with HIPAA compliance and secure handling of sensitive health data.",
    tech: ["React", "TypeScript", "Responsive UI"],
    coverGradient: "from-sky-500/20 via-blue-500/10 to-indigo-500/5",
    icon: "health",
  },
  {
    id: "crypto",
    name: "Bamboo — Crypto Micro-Investing",
    company: "Bamboo 61 Pty Ltd",
    description:
      "Round-up micro-investing app that turns everyday spending into crypto and precious metals savings. Contributed to the React Native redesign and feature work for a product with 100k+ downloads on iOS and Android.",
    tech: ["React Native", "App Center", "iOS", "Android"],
    coverGradient: "from-emerald-500/20 via-teal-500/10 to-cyan-500/5",
    icon: "chart",
    url: "https://www.getbamboo.io/",
  },
  {
    id: "fia",
    name: "FIA Driving License Platform",
    company: "Race 107",
    description:
      "Web application for FIA driving license issuance with a focus on UX, regulatory compliance, and automated testing.",
    tech: ["React", "Tailwind CSS", "Cypress"],
    coverGradient: "from-orange-500/20 via-amber-500/10 to-yellow-500/5",
    icon: "flag",
  },
  {
    id: "cross-platform",
    name: "Custom Cross-Platform App",
    company: "Virtuosway Software",
    description:
      "End-to-end React Native delivery for iOS and Android, integrating React Maps and Socket.io for real-time features.",
    tech: ["React Native", "Socket.io", "React Maps"],
    coverGradient: "from-violet-500/20 via-purple-500/10 to-fuchsia-500/5",
    icon: "phone",
  },
];

export const experience: Experience[] = [
  {
    id: "logictive",
    company: "Logictive Solutions",
    role: "Frontend Developer",
    period: "September 2025 – Present",
    current: true,
    achievements: [
      "Built user-facing features for a HIPAA-compliant healthcare app managing patients, caregivers, and staff.",
      "Delivered scalable, reusable components with cross-browser and mobile responsiveness.",
      "Fixed bugs and iterated on features from user feedback across multiple frontend projects.",
    ],
  },
  {
    id: "bamboo",
    company: "Bamboo 61 Pty Ltd",
    role: "Frontend Developer (React Native)",
    period: "July 2023 – April 2025",
    achievements: [
      "Developed a crypto investment app with an international team — redesign, new features, and performance work.",
      "Managed App Store and Google Play releases via Visual Studio App Center.",
      "Maintained GatsbyJS + GraphQL frontend components and kept React Native, packages, and SDKs current.",
    ],
  },
  {
    id: "race107",
    company: "Race 107",
    role: "React Developer",
    period: "November 2022 – April 2023",
    achievements: [
      "Designed a web app for FIA driving license issuance with strong UX and compliance focus.",
      "Implemented Tailwind CSS styling and Cypress automated testing.",
      "Optimized performance and scalability across devices and browsers.",
    ],
  },
  {
    id: "virtuosway",
    company: "Virtuosway Software Pvt. Ltd",
    role: "React Native Developer",
    period: "July 2022 – July 2023",
    achievements: [
      "Spearheaded end-to-end development of a custom cross-platform mobile app for iOS and Android.",
      "Collaborated with internal and external teams to resolve delivery challenges.",
      "Integrated React Maps and Socket.io for enhanced app capabilities.",
    ],
  },
  {
    id: "8byte",
    company: "8Byte Creative Studio",
    role: "React / React Native Developer",
    period: "December 2019 – June 2022",
    achievements: [
      "Managed multiple projects — new web apps and updates to existing applications.",
      "Built React component-based features with a focus on rendering performance.",
      "Integrated external APIs and led user training sessions.",
    ],
  },
  {
    id: "mdev",
    company: "mDev Solutions Pvt. Ltd",
    role: "Software Developer",
    period: "September 2018 – July 2019",
    achievements: [
      "Architected a Parking Management System covering both backend and frontend.",
      "Designed UI/UX for client websites from concept through delivery.",
    ],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: "Frontend",
    skills: [
      "React",
      "React Native",
      "Next.js",
      "Redux",
      "MobX",
      "Tailwind CSS",
      "Bootstrap",
    ],
  },
  {
    category: "Languages",
    skills: ["TypeScript", "JavaScript"],
  },
  {
    category: "Tools",
    skills: ["Cypress", "App Center", "Jira", "Asana", "Visual Studio"],
  },
  {
    category: "Practices",
    skills: [
      "Agile",
      "API Integration",
      "Cross-Platform Development",
      "Code Reviews",
    ],
  },
];

export const navLinks = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
] as const;
