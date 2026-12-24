// All the text on the site lives here. Edit this file, then run: npm run build

export const EMAIL = "adaparohith29@gmail.com";
export const PHONE = "7731983447";

export const intro = {
  name: "Rohith",
  role: "Full-stack developer from Hyderabad",
  line: "I build scalable web apps and automation solutions, and I co-\u2060founded AvlokAI.",
};

export const sections = [
  ["work", "Work"],
  ["experience", "Experience"],
  ["certificates", "Certificates"],
  ["about", "About"],
  ["contact", "Contact"],
];

const shot = (file, alt) => ({ src: `images/projects/${file}.webp`, alt });

export const projects = [
  {
    name: "Infinova Skill Verifier",
    type: "Hackathon project",
    year: "2025",
    text: "An AI tool that checks whether a candidate is misrepresenting their skills. It cross-references their GitHub repositories with their resume, runs on n8n workflows, and stores verification records on a blockchain so they can't be tampered with.",
    skills: ["GitHub repo analysis", "Resume skills extraction", "n8n automation", "Blockchain verification"],
    links: [
      ["Live demo", "https://infinova-hackathon-one.vercel.app/"],
      ["Source code", "https://github.com/AdapaRohith/Infinova-Hackathon"],
    ],
    images: [
      shot("infinova-1", "Infinova home page with the headline Verified Talent, Not Just Resumes"),
      shot("infinova-2", "Infinova candidate analysis page with resume upload"),
      shot("infinova-3", "Infinova recruiter dashboard with scores and filters"),
    ],
  },
  {
    name: "Kshetra Interiors",
    type: "Client project",
    year: "2025",
    text: "A business website for an interior design firm. It presents their design philosophy, project gallery and services, and gives high-end clients a clear way to ask for a quote.",
    skills: ["Business portfolio design", "Interior and exterior galleries", "Responsive UI", "Lead generation"],
    links: [
      ["Live site", "https://kshetra.avlokai.com/"],
      ["Source code", "https://github.com/AdapaRohith/Kshetra-Interiors"],
    ],
    images: [
      shot("kshetra-1", "Kshetra Interiors home page with a bedroom showcase"),
      shot("kshetra-2", "Kshetra exterior design services grid"),
      shot("kshetra-3", "Kshetra about section on transforming interiors"),
    ],
  },
  {
    name: "StudyBuddy",
    type: "Hackathon project",
    year: "2025",
    text: "A study companion web app that helps students connect, collaborate and manage their coursework, with study groups, shared schedules and learning resources in one place.",
    skills: ["Study groups", "Daily schedules", "Resource sharing", "Focus timer and insights"],
    links: [
      ["Live site", "https://studdy-buddy-green.vercel.app/"],
      ["Source code", "https://github.com/AdapaRohith/StuddyBuddy"],
      ["Groups page", "https://studdy-buddy-green.vercel.app/#/groups"],
      ["Schedule page", "https://studdy-buddy-green.vercel.app/#/calendar"],
    ],
    images: [
      shot("studybuddy-1", "StudyBuddy home screen with a flip clock study timer"),
      shot("studybuddy-2", "StudyBuddy calendar of study sessions"),
      shot("studybuddy-3", "StudyBuddy weekly study time charts"),
    ],
  },
];

export const experience = [
  {
    when: "March 2026 to now",
    title: "Co-founder, AvlokAI",
    text: "An AI automation and consulting startup focused on business workflows. I manage and deliver work for 4 active clients, building automations with n8n, OpenAI APIs, WhatsApp integrations and social media tools.",
  },
  {
    when: "2025",
    title: "Digital Heritage Platform, Smart India Hackathon",
    text: "Built a platform to preserve and showcase India's monuments and cultural legacy, working in a multidisciplinary team.",
  },
  {
    when: "2025",
    title: "Infinova Hackathon",
    text: "Built a working prototype of a skill verification tool under strict time limits.",
  },
  {
    when: "2025",
    title: "StudyBuddy platform",
    text: "Developed a collaborative study platform in React.js with task management and project organization, for desktop and mobile.",
  },
  {
    when: "2025",
    title: "Freelance web development",
    text: "Designed and built a responsive business website for a client and delivered it on the agreed timeline.",
  },
  {
    when: "2024",
    title: "CodeStorm Hackathon",
    text: "Led a team of 4 through a 36-hour hackathon and built a nutrition and protein tracking website prototype.",
  },
];

const cert = (file, width, height, title, issuer, date, text, verify) => ({
  src: `images/certificates/${file}.webp`, width, height, title, issuer, date, text, verify,
});

export const certificates = [
  cert("google-professional", 1700, 1314, "Google AI Professional Certificate", "Google, Coursera", "May 2026",
    "Seven courses, from AI fundamentals to app building, with a portfolio of 20+ AI artifacts and a custom AI solution.",
    "https://coursera.org/verify/professional-cert/M4XRMO13LMXK"),
  cert("aws", 1700, 1314, "AWS Cloud Practitioner Essentials", "AWS Training", "February 2026",
    "Core AWS services, cloud infrastructure, storage, networking and security fundamentals."),
  cert("react", 1600, 1190, "React, The Complete Guide", "Udemy", "March 2026",
    "71.5 hours covering hooks, Context API, Redux, React Router and Next.js."),
  cert("outskill", 704, 462, "Generative AI Mastermind", "Outskill", "",
    "Prompt engineering, AI tool integration and building LLM-powered applications."),
  cert("google-research", 1700, 1314, "AI for Research and Insights", "Google, Coursera", "May 2026", "",
    "https://coursera.org/verify/3JK9V39IJFVG"),
  cert("google-writing", 1700, 1314, "AI for Writing and Communicating", "Google, Coursera", "May 2026", "",
    "https://coursera.org/verify/YWATGMHJLE4N"),
  cert("google-content", 1700, 1314, "AI for Content Creation", "Google, Coursera", "May 2026", "",
    "https://coursera.org/verify/ALG8M8LR6LER"),
  cert("google-data", 1700, 1314, "AI for Data Analysis", "Google, Coursera", "May 2026", "",
    "https://coursera.org/verify/HSNHVRB5RNQ3"),
  cert("vibe-coding", 1042, 1600, "Vibe Coding Hackathon", "Aurora's Scientific & Technological Institute", "October 2025",
    "A 36-hour hackathon."),
  cert("codestorm", 1065, 1600, "CodeStorm 2024", "Narsimha Reddy Engineering College", "October 2024",
    "A 36-hour national level hackathon."),
  cert("data-science", 1600, 1198, "Data Science Workshop", "IntellentX Learning Hub", "September 2025", ""),
];

export const about = {
  text: [
    "I'm a developer and a final-year B.Tech student. I like turning ideas into clean, responsive products that people find easy to use, and I care about the design as much as the code.",
    "Most of what I know came from shipping: client websites, hackathon prototypes, and the AI automations I now build for businesses at AvlokAI.",
  ],
  education: "B.Tech, Aurora Institute of Technology, 2023 to 2027",
};

export const skills = [
  ["Frontend", "React.js, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, Bootstrap"],
  ["Automation and AI", "n8n, OpenAI API, AI workflow automation, prompt engineering"],
  ["Cloud and database", "AWS fundamentals, SQL"],
  ["Tools", "Git, GitHub, VS Code, Chrome DevTools"],
];

export const socials = [
  ["LinkedIn", "https://www.linkedin.com/in/adapa-rohith-4641842a4"],
  ["GitHub", "https://github.com/AdapaRohith"],
  ["X", "https://x.com/adapa_rohith"],
  ["Instagram", "https://www.instagram.com/rohith_12_05"],
  ["Facebook", "https://www.facebook.com/share/1EkQB8eD2y/"],
];
