export const personalInfo = {
  name: "Mohit",
  title: "Full-Stack Developer",
  tagline: "Building scalable web apps & integrating GenAI into real products.",
  location: "Faridabad, Haryana, India",
  email: "itsmohittdev@gmail.com",
  github: "https://github.com/MegaClaw",
  linkedin: "https://www.linkedin.com/in/mohit01082003/",
  bio: `Full-stack developer focused on building real-world products and shipping fast. My primary stack is React, Node.js, Express, and MongoDB, and I build modern web applications that combine solid engineering with thoughtful product design.`,
  bio2: `I integrate GenAI into applications to create smarter software, from AI-powered features to intelligent workflows that improve how users interact with products. I care about writing clean, scalable code while also paying attention to user experience, because great software isn’t just about functionality, it’s about how it feels to use`,
  bio3: `My work is driven by a builder mindset. I enjoy turning ideas into working systems, experimenting with new technologies, and continuously improving the way products are designed and developed.Currently exploring agentic AI and autonomous systems, focusing on how intelligent agents can extend traditional software and enable more adaptive, capable applications.`
};

// needsWhiteBg: true = dark icon, show white overlay background
export const skills = {
  frontend: [
    { name: "React",      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
    { name: "Tailwind",   icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
    { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
    { name: "HTML5",      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
    { name: "CSS3",       icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
    { name: "Vite",       icon: "https://vitejs.dev/logo.svg" },
  ],
  backend: [
    { name: "Node.js",   icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
    { name: "Express",   icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg", needsWhiteBg: true },
    { name: "MongoDB",   icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
    { name: "Supabase",  icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg" },
    { name: "Firebase",  icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-original.svg" },
    { name: "REST API",  icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg" },
  ],
  tools: [
    { name: "Git",        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
    { name: "GitHub",     icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg", needsWhiteBg: true },
    { name: "VS Code",    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" },
    { name: "Vercel",     icon: "https://assets.vercel.com/image/upload/v1588805858/repositories/vercel/logo.png", needsWhiteBg: true },
    { name: "Railway",    icon: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/railway.svg", needsWhiteBg: true },
    { name: "Render",     icon: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/render.svg", needsWhiteBg: true },
    { name: "Cloudinary", icon: "https://res.cloudinary.com/demo/image/upload/cloudinary_icon_blue.png" },
    { name: "GenAI",      icon: "https://www.gstatic.com/lamda/images/gemini_sparkle_v002_d4735304ff6292a690345.svg" },
  ],
  learning: [
    { name: "Python",     icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
    { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
    { name: "Agentic AI", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg" },
  ],
};

export const projects = [
  {
    id: 1,
    title: "JoynerStore",
    description: "Full-stack Valorant account marketplace built for a client. Browse accounts, view details, and purchase via WhatsApp — all backed by an admin dashboard with bulk upload capabilities.",
    tags: ["React", "Node.js", "Express", "MongoDB", "Cloudinary", "Vercel", "Railway"],
    liveUrl: "https://www.joynerstore.com/",
    githubUrl: "",
    image: "/joyner-project-image.png",
    highlight: "Client Project · Live",
    color: "#3b9eff",
  },
  {
    id: 2,
    title: "Smart India Hackathon — Mentoring Platform",
    description: "Mentoring platform built for SIH with mentor-student interaction, calendar booking, video call integration, analytics, and microservices architecture.",
    tags: ["React", "Node.js", "Microservices", "Analytics"],
    liveUrl: "",
    githubUrl: "",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80",
    highlight: "Hackathon · Smart India Hackathon",
    color: "#fb923c",
  },
  {
  id: 3,
  title: "AI Resume & Job Matching Platform",
  description: "Full-stack platform that uses AI to parse resumes, match them against job descriptions, and provide detailed compatibility scores with skill gap analysis and actionable suggestions.",
  tags: ["React", "Node.js", "Express", "MongoDB", "Gemini AI", "JWT", "Vercel", "Render"],
  liveUrl: "https://ai-resume-job-platform.vercel.app/",
  githubUrl: "",
  image: "/Airesumeplatform.png",
  highlight: "AI · Resume Screening · Job Matching",
  color: "#7c6af7",
 },
];
