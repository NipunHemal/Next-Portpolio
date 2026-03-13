import { Github, Linkedin, Mail, User, Zap } from 'lucide-react';

import {
  client_1,
  client_2,
  client_3,
  client_4,
  cypsoLogo,
  dockerIcon,
  graphicDesignIcon,
  graphicDesignIconLight,
  instagramIcon,
  instagramIconLight,
  javaIcon,
  javascriptIcon,
  linkedInIcon,
  linkedInIconLight,
  mongodbIcon,
  nextjsIcon,
  nodejsIcon,
  postgresqlIcon,
  project_1,
  project_2,
  project_3,
  project_4,
  reactIcon,
  seoOptIcon,
  seoOptIconLight,
  springbootIcon,
  typescriptIcon,
  webDesignIcon,
  webDesignIconLight,
  webDevIcon,
  webDevIconLight,
  XLogo,
  XLogoLight,
} from '@/app/assets/assets';
import type {
  counterListsType,
  FAQ,
  FollowerData,
  myExperienceTypes,
  myServicesPlansTypes,
  myServicesTypes,
  myShowCasesTypes,
  myStackTypes,
  socialBrandsTypes,
  testimonialsTypes,
} from '@/types';
import type { socialListsTypes } from '@/types';
import type { pagesListsType } from '@/types';

export const pagesLists: pagesListsType[] = [
  {
    id: 1,
    title: 'Home',
    href: '/',
    icon: <User />,
  },
  {
    id: 2,
    title: 'Services',
    href: '/services',
    icon: <Zap />,
  },
  {
    id: 3,
    title: 'Contact',
    href: '/contact',
    icon: <Mail />,
  },
];

export const socialLists: socialListsTypes[] = [
  {
    id: 1,
    title: 'LinkedIn',
    icon: <Linkedin size={22} />,
    link: 'https://www.linkedin.com/in/nipun-theekshana-hemal',
  },
  {
    id: 2,
    title: 'Github',
    icon: <Github size={22} />,
    link: 'https://github.com/nipun-hub',
  },
  {
    id: 3,
    title: 'Twitter',
    icon: (
      <svg
        xmlns='http://www.w3.org/2000/svg'
        viewBox='0 0 24 24'
        fill='currentColor'
        width='22'
        height='22'
      >
        <path d='M10.4883 14.651L15.25 21H22.25L14.3917 10.5223L20.9308 3H18.2808L13.1643 8.88578L8.75 3H1.75L9.26086 13.0145L2.31915 21H4.96917L10.4883 14.651ZM16.25 19L5.75 5H7.75L18.25 19H16.25Z'></path>
      </svg>
    ),
    link: 'https://www.twitter.com/',
  },
];

export const socialBrands: socialBrandsTypes[] = [
  {
    id: 1,
    name: 'LinkedIn',
    link: 'https://www.linkedin.com/in/nipun-theekshana-hemal',
    icon: linkedInIcon,
    lightIcon: linkedInIconLight,
  },
  {
    id: 2,
    name: 'GitHub',
    link: 'https://github.com/nipun-hub',
    icon: XLogo,
    lightIcon: XLogoLight,
  },
  {
    id: 3,
    name: 'Instagram',
    link: 'https://www.instagram.com/',
    icon: instagramIcon,
    lightIcon: instagramIconLight,
  },
];

export const counterLists: counterListsType[] = [
  {
    id: 1,
    title: 'Happy Clients',
    value: 12,
  },
  {
    id: 2,
    title: 'Years of Experience',
    value: 2,
  },
  {
    id: 3,
    title: 'Completed Projects',
    value: 15,
  },
  {
    id: 4,
    title: 'Technologies Mastered',
    value: 16,
  },
];

export const myExperience: myExperienceTypes[] = [
  {
    id: 1,
    year: '2024 - 2025',
    title: 'Full Stack Engineer',
    company: 'Cypso Labs',
    label: 'Tech Firm',
    description:
      'Developed and maintained full-stack applications, implemented REST APIs, optimized backend services, and built scalable microservices using Spring Boot and React.',
    link: 'cypsol abs.com',
    logo: cypsoLogo,
    logoLight: cypsoLogo,
  },
  {
    id: 2,
    year: '2023 - 2024',
    title: 'Freelance Full Stack Developer',
    company: 'Self-Employed',
    label: 'Freelance',
    description:
      'Delivered custom web applications for clients including SaaS platforms and LMS systems. Worked with React, Next.js, Node.js, and Spring Boot across multiple projects.',
    link: 'github.com/nipun-hub',
    logo: cypsoLogo,
    logoLight: cypsoLogo,
  },
];

export const myStack: myStackTypes[] = [
  {
    id: 1,
    title: 'React',
    description: 'Frontend Framework',
    logo: reactIcon,
    lightLogo: reactIcon,
    link: 'https://react.dev',
  },
  {
    id: 2,
    title: 'Next.js',
    description: 'Fullstack Framework',
    logo: nextjsIcon,
    lightLogo: nextjsIcon,
    link: 'https://nextjs.org',
  },
  {
    id: 3,
    title: 'Node.js',
    description: 'Backend Runtime',
    logo: nodejsIcon,
    lightLogo: nodejsIcon,
    link: 'https://nodejs.org',
  },
  {
    id: 4,
    title: 'Spring Boot',
    description: 'Java Backend Framework',
    logo: springbootIcon,
    lightLogo: springbootIcon,
    link: 'https://spring.io/projects/spring-boot',
  },
  {
    id: 5,
    title: 'Java',
    description: 'Programming Language',
    logo: javaIcon,
    lightLogo: javaIcon,
    link: 'https://www.java.com',
  },
  {
    id: 6,
    title: 'Docker',
    description: 'Containerization Tool',
    logo: dockerIcon,
    lightLogo: dockerIcon,
    link: 'https://www.docker.com',
  },
  {
    id: 7,
    title: 'MongoDB',
    description: 'NoSQL Database',
    logo: mongodbIcon,
    lightLogo: mongodbIcon,
    link: 'https://www.mongodb.com',
  },
  {
    id: 8,
    title: 'PostgreSQL',
    description: 'Relational Database',
    logo: postgresqlIcon,
    lightLogo: postgresqlIcon,
    link: 'https://www.postgresql.org',
  },
  {
    id: 9,
    title: 'TypeScript',
    description: 'Typed JavaScript',
    logo: typescriptIcon,
    lightLogo: typescriptIcon,
    link: 'https://www.typescriptlang.org',
  },
  {
    id: 10,
    title: 'JavaScript',
    description: 'Programming Language',
    logo: javascriptIcon,
    lightLogo: javascriptIcon,
    link: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
  },
];

export const myServices: myServicesTypes[] = [
  {
    id: 1,
    title: 'Full Stack Development',
    description: 'End-to-end web applications from beautiful frontends to powerful backends.',
    icon: webDevIcon,
    lightIcon: webDevIconLight,
    link: '/services',
  },
  {
    id: 2,
    title: 'SaaS Development',
    description: 'Building scalable SaaS platforms that grow with your business needs.',
    icon: webDesignIcon,
    lightIcon: webDesignIconLight,
    link: '/services',
  },
  {
    id: 3,
    title: 'Backend Development',
    description: 'Robust REST APIs and microservices with Spring Boot, Node.js, and Go.',
    icon: graphicDesignIcon,
    lightIcon: graphicDesignIconLight,
    link: '/services',
  },
  {
    id: 4,
    title: 'Frontend Development',
    description: 'Responsive and dynamic UIs with React and Next.js for modern web experiences.',
    icon: seoOptIcon,
    lightIcon: seoOptIconLight,
    link: '/services',
  },
];

export const myShowCases: myShowCasesTypes[] = [
  {
    id: 1,
    title: 'Ediflix LMS (SaaS)',
    description:
      'A fully-featured Learning Management System built for online education platforms with course management and student tracking.',
    link: '#',
    type: 'SaaS',
    theme: 'Dark',
    pages: 8,
    image: project_1,
  },
  {
    id: 2,
    title: 'Ayuruwadic (SaaS)',
    description:
      'A comprehensive web platform for Ayurvedic wellness sessions, consultations and treatment management.',
    link: '#',
    type: 'Healthcare',
    theme: 'Light',
    pages: 6,
    image: project_2,
  },
  {
    id: 3,
    title: 'Surajskumara.lk LMS',
    description:
      'A custom Learning Management System for Sri Lankan educators with multilingual support and progress tracking.',
    link: '#',
    type: 'Education',
    theme: 'Light',
    pages: 7,
    image: project_3,
  },
  {
    id: 4,
    title: 'Resort Management System',
    description:
      'An Ayurvedic resort management web app handling bookings, therapy sessions, staff scheduling and guest wellness tracking.',
    link: '#',
    type: 'Management',
    theme: 'Dark',
    pages: 10,
    image: project_4,
  },
];

export const testimonials: testimonialsTypes[] = [
  {
    id: 1,
    name: 'Ashan Perera',
    description:
      'Nipun built our LMS platform from scratch and delivered beyond our expectations. His attention to detail and expertise in full-stack development is truly impressive.',
    location: 'Colombo, Sri Lanka.',
    avatar: client_1,
  },
  {
    id: 2,
    name: 'Kavitha Jayawardena',
    description:
      'Working with Nipun on the Ayuruwadic platform was a great experience. He understood our requirements perfectly and delivered a robust, beautiful solution.',
    location: 'Kandy, Sri Lanka.',
    avatar: client_2,
  },
  {
    id: 3,
    name: 'Rajith Fernando',
    description:
      "Nipun's skills in Spring Boot and React are top-notch. Our backend performance improved dramatically after his optimizations at Cypso Labs.",
    location: 'Galle, Sri Lanka.',
    avatar: client_3,
  },
  {
    id: 4,
    name: 'Suresh Kumar',
    description:
      'Incredible Full Stack developer! Nipun built our education platform with clean code architecture and delivered it on time with great documentation.',
    location: 'Jaffna, Sri Lanka.',
    avatar: client_4,
  },
];

export const myServicesPlans: myServicesPlansTypes[] = [
  {
    id: 1,
    service: 'Full Stack Dev',
    price: '$80',
    description: 'Complete web applications from frontend to backend with scalable architecture.',
    completedWorks: '10+',
    experience: '2+',
    totalHoursWorked: '600 hours',
    icon: webDevIcon,
    lightIcon: webDevIconLight,
  },
  {
    id: 2,
    service: 'SaaS Development',
    price: '$100',
    description: 'Scalable SaaS solutions with multi-tenancy, billing integration, and dashboards.',
    completedWorks: '5+',
    experience: '2+',
    totalHoursWorked: '480 hours',
    icon: webDesignIcon,
    lightIcon: webDesignIconLight,
  },
  {
    id: 3,
    service: 'Backend Dev',
    price: '$70',
    description: 'REST APIs and microservices using Spring Boot, Node.js, Docker, and Kubernetes.',
    completedWorks: '12+',
    experience: '2+',
    totalHoursWorked: '420 hours',
    icon: graphicDesignIcon,
    lightIcon: graphicDesignIconLight,
  },
  {
    id: 4,
    service: 'Frontend Dev',
    price: '$60',
    description: 'Modern, responsive UIs built with React and Next.js for all screen sizes.',
    completedWorks: '15+',
    experience: '2+',
    totalHoursWorked: '350 hours',
    icon: seoOptIcon,
    lightIcon: seoOptIconLight,
  },
];

export const faqData: FAQ[] = [
  {
    question: 'Can you work with clients remotely?',
    answer:
      'Absolutely! I work with clients from all around the world. Through effective communication via email, video calls, and project management tools, I ensure seamless collaboration regardless of geographical location.',
  },
  {
    question: 'What technologies do you specialize in?',
    answer:
      'I specialize in full-stack development using React, Next.js, Node.js, Spring Boot (Java), and databases like MongoDB, PostgreSQL, and MySQL. I also work with Docker, Kubernetes, and Jenkins for DevOps workflows.',
  },
  {
    question: 'Can you build a SaaS application from scratch?',
    answer:
      'Yes! I have experience building complete SaaS platforms including multi-tenancy, authentication, subscription billing, dashboards, and API integrations. The Ediflix LMS is one example of such a project.',
  },
  {
    question: 'How long does it take to complete a project?',
    answer:
      'The timeline depends on the project scope. A simple web app may take 2–4 weeks, while a full SaaS platform can take 2–4 months. I provide a realistic timeline after understanding your requirements.',
  },
  {
    question: 'Do you offer API development and integration?',
    answer:
      'Yes! I design and build RESTful and GraphQL APIs, and I can integrate third-party services like payment gateways, email providers, cloud storage, and more into your application.',
  },
  {
    question: 'Do you follow clean code and best practices?',
    answer:
      'Absolutely. I follow SOLID principles, clean architecture, and write well-documented, maintainable code. I use code reviews, linting, and CI/CD pipelines to ensure code quality.',
  },
  {
    question: 'Will my web app be mobile-friendly?',
    answer:
      'All the applications I build are fully responsive and optimized for mobile, tablet, and desktop screens using modern CSS techniques and frameworks.',
  },
  {
    question: 'What are your payment terms?',
    answer:
      'I typically request a 30–50% deposit before starting work, with the remainder due upon project completion. For larger projects, milestone-based payments can be arranged.',
  },
];

export const followerData: FollowerData[] = [
  {
    platform: 'LinkedIn',
    followers: '500+',
    url: 'https://www.linkedin.com/in/nipun-theekshana-hemal',
    icon: linkedInIcon,
    lightIcon: linkedInIconLight,
  },
  {
    platform: 'GitHub',
    followers: '50+',
    url: 'https://github.com/nipun-hub',
    icon: XLogo,
    lightIcon: XLogoLight,
  },
  {
    platform: 'Instagram',
    followers: '200+',
    url: 'https://www.instagram.com/',
    icon: instagramIcon,
    lightIcon: instagramIconLight,
  },
];
