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
    when: "September to November 2026",
    title: "Web Development Intern at Inspire Leap",
    text: "Completed a three-month web development internship, in partnership with Maa Software.",
  },
  {
    when: "March to September 2026",
    title: "Full-Stack Software Engineer Intern at EMS Technologies",
    text: "Designed, developed and shipped features across the company's web applications and internal tools over six months. Worked on front-end interfaces, back-end APIs and databases, and contributed to code reviews, testing and deployment.",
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

const cert = (file, width, height, title, date, text, covers, verify) => ({
  src: `images/certificates/${file}.webp`, width, height, title, date, text, covers, verify,
});

// One group per issuer. The home page lists the groups and certificates.html
// shows every certificate, in this order.
export const certificateGroups = [
  {
    id: "google",
    name: "Google",
    swipe: true, // all in one holder you swipe through
    certificates: [
      cert("google-fundamentals", 859, 665, "AI Fundamentals", "May 2026",
        "Course 1 of 7 in the Google AI Professional Certificate, on the basics of AI and how to work with it.", "",
        "https://coursera.org/verify/XOW7M913226N"),
      cert("google-research", 1700, 1314, "AI for Research and Insights", "May 2026",
        "Course 3 of 7 in the Google AI Professional Certificate, on using AI to research a topic and draw insights from it.", "",
        "https://coursera.org/verify/3JK9V39IJFVG"),
      cert("google-writing", 1700, 1314, "AI for Writing and Communicating", "May 2026",
        "Course 4 of 7 in the Google AI Professional Certificate, on using AI to write and communicate at work.", "",
        "https://coursera.org/verify/YWATGMHJLE4N"),
      cert("google-content", 1700, 1314, "AI for Content Creation", "May 2026",
        "Course 5 of 7 in the Google AI Professional Certificate, on creating content with AI tools.", "",
        "https://coursera.org/verify/ALG8M8LR6LER"),
      cert("google-data", 1700, 1314, "AI for Data Analysis", "May 2026",
        "Course 6 of 7 in the Google AI Professional Certificate, on exploring and analyzing data with AI.", "",
        "https://coursera.org/verify/HSNHVRB5RNQ3"),
      cert("google-app-building", 853, 658, "AI for App Building", "May 2026",
        "Course 7 of 7 in the Google AI Professional Certificate, on building a working web app by describing it to AI in plain language.", "",
        "https://coursera.org/verify/I6JUFKVOSUZ2"),
      cert("google-professional", 1700, 1314, "Google AI Professional Certificate", "May 2026",
        "The full program on Coursera: seven courses, from AI fundamentals to app building. I built a portfolio of 20+ AI artifacts and a custom AI solution along the way.",
        "AI fundamentals, brainstorming and planning, research, writing, content creation, data analysis, app building",
        "https://coursera.org/verify/professional-cert/M4XRMO13LMXK"),
    ],
  },
  {
    id: "internships",
    name: "Internships",
    certificates: [
      cert("ems-internship", 1460, 1131, "Full-Stack Software Engineer Intern at EMS Technologies", "March to September 2026",
        "A six-month internship in Hyderabad. I designed, developed and shipped features across the company's web applications and internal tools.",
        "Front-end interfaces, back-end APIs, databases, code reviews, testing, deployment"),
      cert("inspire-leap-internship", 1327, 738, "Web Development Intern at Inspire Leap", "September to November 2026",
        "A three-month web development internship through Inspire Leap, in partnership with Maa Software.", ""),
    ],
  },
  {
    id: "aws",
    name: "AWS",
    certificates: [
      cert("aws", 1700, 1314, "AWS Cloud Practitioner Essentials", "February 2026",
        "AWS's own introduction to the cloud: infrastructure, compute, storage, networking and security fundamentals.",
        "Cloud computing fundamentals, core services (EC2, S3, RDS), security and IAM, networking and content delivery"),
    ],
  },
  {
    id: "udemy",
    name: "Udemy",
    certificates: [
      cert("react", 1600, 1190, "React, The Complete Guide", "March 2026",
        "A 71.5-hour course on modern React, from the basics to production-ready applications, including Next.js.",
        "Hooks and functional components, Context API, Redux, React Router, Next.js"),
    ],
  },
  {
    id: "outskill",
    name: "Outskill",
    certificates: [
      cert("outskill", 704, 462, "Generative AI Mastermind", "",
        "A hands-on program on generative AI and building real applications with it.",
        "Prompt engineering, AI tool integration and workflows, building LLM-powered products"),
    ],
  },
  {
    id: "events",
    name: "Hackathons and workshops",
    certificates: [
      cert("infinova", 927, 569, "Infinova Hackathon", "2025",
        "A 36-hour hackathon at the KPRIT campus, where I built the first working prototype of Infinova Skill Verifier.", ""),
      cert("vibe-coding", 1042, 1600, "Vibe Coding Hackathon", "October 2025",
        "A 36-hour hackathon at Aurora's Scientific & Technological Institute, Hyderabad, building solutions to real-world challenges.", ""),
      cert("codestorm", 1065, 1600, "CodeStorm 2024", "October 2024",
        "A 36-hour national level hackathon at Narsimha Reddy Engineering College. I led a team of 4 and we built a nutrition and protein tracking website prototype.", ""),
      cert("data-science", 1600, 1198, "Data Science Workshop", "September 2025",
        "A data science workshop by IntellentX Learning Hub, Hyderabad.", ""),
    ],
  },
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
