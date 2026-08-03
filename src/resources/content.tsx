import { About, Blog, Gallery, Home, Newsletter, Person, Social, Work } from "@/types";
import { Line, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Yagmur",
  lastName: "Coban",
  name: `Yagmur Coban`,
  role: "CS Student & Aspiring AI Engineer",
  avatar: "/images/Yagmur_Coban_Foto.JPG",
  email: "asiacoban@gmail.com",
  location: "Europe/Vienna", // Expecting the IANA time zone identifier, e.g., 'Europe/Vienna'
  languages: ["English", "German", "Turkish"], // optional: Leave the array empty if you don't want to display languages
  locale: "en", // BCP 47 language tag for the HTML lang attribute, e.g., 'en', 'ja', 'zh-TW'
};

const newsletter: Newsletter = {
  display: false, // set to true to display the newsletter section
  title: <>Subscribe to {person.firstName}'s Newsletter</>,
  description: <>My weekly newsletter about creativity and engineering</>,
};

const social: Social = [
  // Links are automatically displayed.
  // Import new icons in /once-ui/icons.ts
  // Set essentials: true for links you want to show on the about page
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/rainyyac",
    essential: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/ya%C4%9Fmur-%C3%A7oban-563610201/",
    essential: true,
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
  {
    name: "Lebenslauf",
    icon: "cv",
    link: "/documents/yagmur_coban_lebenslauf.pdf",
    essential: true,
  },
  {
    name: "CV",
    icon: "cv",
    link: "/documents/yagmur_coban_cv.pdf",
    essential: true,
  }
];

const home: Home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Home",
  title: `${person.name}'s Portfolio`,
  description: `Portfolio website showcasing my work as a ${person.role}`,
  headline: <>Building my skills one line of code at a time</>,
  featured: {
    display: false,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">Home</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          Projects
        </Text>
      </Row>
    ),
    href: "/work/building-once-ui-a-customizable-design-system",
  },
  subline: (
    <>
      I'm {person.firstName}, a {person.role.toLowerCase()} studying at{" "}
      <Text as="span" size="xl" weight="strong">TU Wien</Text>, 
      learning the fundamentals of computer science and AI. <br /> After hours, 
      I explore new tech and try to build my own side projects.
    </>
  ),
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, ${person.role} from ${person.location}`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: false, // set to true to display the calendar section
    link: "https://cal.com",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        {person.firstName} is a Computer Science student at TU Wien, 
        specializing in Artificial Intelligence and Machine Learning. 
        With a strong technical foundation in Java, Python, Generative AI, deep learning, machine learning
        and software engineering, she is passionate about building intelligent systems. 
        As a former national athlete, she brings high stress tolerance, analytical thinking, 
        and a relentless drive for problem-solving to every technical challenge.
      </>
    ),
  },
  work: {
    display: true, // set to false to hide this section
    title: "Work Experience",
    experiences: [
      {
        company: "IdealData",
        timeframe: "July 2026",
        role: "AI & Chatbot Development Intern",
        achievements: [
          <>
            Developed a full-stack AI financial assistant that enables users to query financial data using natural language instead of manually navigating APIs.
          </>,
          <>
            Implemented embedding-based semantic search to automatically identify the most relevant financial API endpoint and retrieve live data.
          </>,
          <>
            Built a React & TypeScript frontend with interactive charts, chat history, and a FastAPI backend integrating LLMs for conversational responses.
          </>
        ],
        images: [
          // optional: leave the array empty if you don't want to display images
          {
            src: "/images/projects/ai-chatbot/chat/homepage_visible_light_wide.png",
            alt: "AI Chatbot Homepage",
            width: 16,
            height: 9,
          },
          {
            src: "/images/projects/ai-chatbot/chat/chat_light.png",
            alt: "AI Chatbot Dark Mode",
            width: 16,
            height: 9,
          }
        ],
      },
      {
        company: "OMV GAS",
        timeframe: "September 2022",
        role: "Finance Intern",
        achievements: [
          <>
            Completed a comprehensive rotation program focused on data analysis, budgeting, and process monitoring.
          </>,
          <>
            Leveraged analytical skills to support financial workflows and cross-departmental operations.
          </>,
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true, // set to false to hide this section
    title: "Studies",
    institutions: [
      {
        name: "TU Wien | MSc. Logics and AI",
        description: <>Upcoming Master's program starting October 2026, deepening my expertise in formal logic and advanced AI systems.</>,
      },
      {
        name: "TU Wien | BSc. Computer Science",
        description: <>Specialized in Artificial Intelligence & Machine Learning. Currently completing my thesis on Neurosymbolic AI and logical rule extraction using CLIP models.</>,
      },
      {
        name: "St. Georgs-Kolleg HAK | Istanbul",
        description: <>Matura (graduated with distinction). Focus on International Business Administration and Economics.</>,
      },
    ],
  },
  technical: {
    display: true, // set to false to hide this section
    title: "Technical Skills & Focus Areas",
    skills: [
      {
        title: "AI, Machine Learning & NLP",
        description: (
          <>Developed reproducible NLP pipelines, experimented with parameter-efficient fine-tuning (LoRA), and built generative AI applications using LLMs like Gemini 2.0 Flash.</>
        ),
        tags: [
          {
            name: "Python",
            icon: "python",
          },
          {
            name: "Machine Learning",
            icon: "cpu", 
          },
          {
            name: "Generative AI",
            icon: "sparkles",
          },
        ],
        // optional: leave the array empty if you don't want to display images
        images: [],
      },
      {
        title: "Software Eng. & Search Architectures",
        description: (
          <>
          Built an end-to-end search engine with Python and Elasticsearch for 25,000+ records, and developed scalable audio-fingerprinting systems.
          </>
        ),
        tags: [
          {
            name: "Java",
            icon: "java",
          },
          {
            name: "JavaScript",
            icon: "javascript",
          },
          {
            name: "Elasticsearch",
            icon: "database",
          },
          {
            name: "REST APIs",
            icon: "network",
          },
        ],
        // optional: leave the array empty if you don't want to display images
        images: [],
      },
      {
        title: "Full-Stack Development & UX/UI",
        description: (
          <>
            Developed a complete e-commerce platform (ArtMart) featuring live collaboration. Structured the web architecture and conducted end-to-end UX/UI research with interactive Figma prototyping.
          </>
        ),
        tags: [
          {
            name: "Figma",
            icon: "figma",
          },
          {
            name: "HTML/CSS",
            icon: "html",
          },
          {
            name: "JSON",
            icon: "code",
          },
          {
            name: "UX/UI Design",
            icon: "design",
          },
        ],
        images: [], // Left empty
      },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Writing about design and tech...",
  description: `Read what ${person.name} has been up to recently`,
  // Create new blog posts by adding a new .mdx file to app/blog/posts
  // All posts will be listed on the /blog route
};

const work: Work = {
  path: "/work",
  label: "Work",
  title: `Projects – ${person.name}`,
  description: `Design and dev projects by ${person.name}`,
  // Create new project pages by adding a new .mdx file to app/blog/posts
  // All projects will be listed on the /home and /work routes
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Photo gallery – ${person.name}`,
  description: `A photo collection by ${person.name}`,
  // Images by https://lorant.one
  // These are placeholder images, replace with your own
  images: [
    {
      src: "/images/gallery/horizontal-1.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-4.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/horizontal-3.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-1.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/vertical-2.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/horizontal-2.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/horizontal-4.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-3.jpg",
      alt: "image",
      orientation: "vertical",
    },
  ],
};

export { person, social, newsletter, home, about, blog, work, gallery };
