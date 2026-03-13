import { env } from '../env.mjs';

export const siteConfig = {
  title: 'Nipun T Hemal • Full Stack Developer Portfolio',
  name: 'Nipun T Hemal',
  description:
    'The personal portfolio of Nipun T Hemal — Full Stack Developer specializing in building scalable web applications, SaaS platforms, and modern digital solutions with React, Next.js, Spring Boot, and Node.js.',
  keywords: [
    // ──────────────── 🧑‍💻 Portfolio & Personal Brand ────────────────
    'Nipun T Hemal',
    'Nipun Theekshana Hemal',
    'Nipun T Hemal Portfolio',
    'Nipun Developer',
    'Nipun Hemal Website',
    'Portfolio Website',
    'Personal Portfolio',
    'Developer Portfolio',
    'Full Stack Portfolio',
    'Sri Lanka Developer Portfolio',
    'Modern Portfolio Design',
    'Next.js Portfolio',
    'React Portfolio',
    'Professional Portfolio',
    'Software Engineer Portfolio',

    // ──────────────── 🌐 Web Development & Full Stack ────────────────
    'Full Stack Developer',
    'Full Stack Engineer',
    'React Developer',
    'Next.js Developer',
    'Node.js Developer',
    'Spring Boot Developer',
    'Java Developer',
    'JavaScript Developer',
    'TypeScript Developer',
    'Web Developer Sri Lanka',
    'Frontend Developer',
    'Backend Developer',
    'Web Development',
    'Full Stack Development',
    'Responsive Web Design',
    'Website Development',
    'Web Applications',
    'Modern Web Apps',
    'SaaS Development',
    'Progressive Web Apps',
    'REST API Development',
    'Microservices Architecture',

    // ──────────────── 🎨 UI / UX & Design ────────────────
    'UI/UX Design',
    'Tailwind CSS',
    'Framer Motion',
    'Shadcn UI',
    'Responsive UI',
    'Component Design',
    'Interactive UI',

    // ──────────────── ⚙️ Tools, Frameworks & Tech Stack ────────────────
    'React',
    'Next.js',
    'TypeScript',
    'JavaScript',
    'Node.js',
    'Spring Boot',
    'Java',
    'PHP',
    'Python',
    'Go',
    'Docker',
    'Kubernetes',
    'Jenkins',
    'MongoDB',
    'PostgreSQL',
    'SQL',
    'Tailwind CSS',
    'Framer Motion',
    'Vercel',
    'GitHub Actions',
    'Server Components',
    'Next.js App Router',
    'SEO Optimization',

    // ──────────────── 🚀 Career & Industry ────────────────
    'Full Stack Developer Sri Lanka',
    'Software Developer Sri Lanka',
    'Web Developer Kegalle',
    'Tech Enthusiast',
    'Freelance Developer',
    'Freelance Full Stack Developer',
    'Open Source Developer',
    'Next.js Freelancer',
    'React Freelancer',
    'Spring Boot Specialist',
    'Performance-Oriented Developer',

    // ──────────────── 💡 Soft Skills & Personal Traits ────────────────
    'Creative Problem Solver',
    'Clean Code Advocate',
    'Modern Design Thinker',
    'Tech Enthusiast',
    'Continuous Learner',
    'Innovative Developer',
    'Collaborative Engineer',

    // ──────────────── 🔍 SEO & Meta Context ────────────────
    'Portfolio Website SEO',
    'Personal Branding Developer',
    'Next.js SEO',
    'Open Graph Optimization',
    'Meta Tags Optimization',
    'Structured Data',
    'Schema.org Portfolio',
    'Google Search Optimization',
  ],

  icons: {
    icon: '/favicon/favicon.ico',
    shortcut: '/favicon/favicon-16x16.png',
    apple: '/favicon/apple-touch-icon.png',
  },

  url: env.SITE_URL || 'https://nipun-portfolio.vercel.app/',
  ogImage: `${env.SITE_URL || 'https://nipun-portfolio.vercel.app/'}/og-image.png`,
  twitterHandle: '@nipunhemal',
  locale: 'en_LK',
  author: {
    name: 'Nipun T Hemal',
    url: 'https://nipun-portfolio.vercel.app/',
    email: process.env.CONTACT_EMAIL,
  },
  themeColor: '#0f172a',
  googleSiteVerificationId: '', // TODO

  //  <Metadata>
  metadata: {
    title: 'Nipun T Hemal • Full Stack Developer Portfolio',
    description:
      'Explore the work, projects, and achievements of Nipun T Hemal — Full Stack Developer crafting scalable SaaS platforms and modern web applications using React, Next.js, Spring Boot, and Node.js.',
    openGraph: {
      type: 'website',
      url: env.SITE_URL,
      title: 'Nipun T Hemal • Full Stack Developer Portfolio',
      description:
        'Explore the work, projects, and achievements of Nipun T Hemal — Full Stack Developer crafting scalable SaaS platforms and modern web applications.',
      siteName: 'Nipun T Hemal',

      images: [
        {
          url: `${env.SITE_URL}/og-image.png`,
          width: 1200,
          height: 630,
          alt: 'Nipun T Hemal Portfolio Preview',
        },
      ],
      locale: 'en_LK',
    },
    twitter: {
      card: 'summary_large_image',
      site: '@nipunhemal',
      creator: '@nipunhemal',
      title: 'Nipun T Hemal • Full Stack Developer Portfolio',
      description:
        'Full Stack Developer building scalable and performant web applications with React, Next.js, Spring Boot, and Node.js.',
      images: [`${env.SITE_URL}/og-image.png`],
    },
  },
};
