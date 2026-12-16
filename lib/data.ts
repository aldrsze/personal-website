export const site = {
  name: 'aldrsze',
  intro: [
    'Welcome to my website :)',
    "I'm Aldrin, a sophomore BSIT student at Quezon City University in Metro Manila. I love building software, tinkering with Arch Linux and my dotfiles, using Vim motions, and making simple tools that just work.",
  ],
  links: [
    { label: 'github', href: 'https://github.com/aldrsze' },
    { label: 'dotfiles', href: 'https://github.com/aldrsze/dotfiles' },
    { label: 'linkedin', href: 'https://www.linkedin.com/in/jariel-aldrin-miguel-a-786771411' },
    { label: 'facebook', href: 'https://www.facebook.com/Aldrinxzz/' },
    { label: 'instagram', href: 'https://www.instagram.com/aldrsze/' },
    { label: 'email', href: 'https://mail.google.com/mail/?view=cm&to=jariel.aldrin.alipao@gmail.com' },
  ],
};

export const projects = [
  {
    title: 'Evently',
    href: '/projects/evently',
    meta: '2026',
    desc: 'Event management system with two apps sharing one MySQL database: Evently.Desktop (Windows Forms .NET 9) for organizers and Evently.Web (ASP.NET Core) for guests and door staff.',
    tags: ['c#', 'asp.net', 'mysql'],
  },
  {
    title: 'Vimply',
    href: '/projects/vimply',
    meta: '2026',
    desc: 'Learn Vim motions interactively — 30 chapters from Learn-Vim, an AI tutor powered by Groq, a searchable cheat sheet, and a W3Schools-style reading experience.',
    tags: ['web', 'vim', 'groq'],
  },
  {
    title: 'Voicio',
    href: '/projects/voicio',
    meta: '2026',
    desc: 'Fast, minimalist, and modular Text-to-Speech (TTS) application on a hybrid architecture combining lightweight browser storage with stateless FastAPI backend endpoints.',
    tags: ['python', 'fastapi', 'tts'],
  },
  {
    title: 'SmartStock-IMS',
    href: '/projects/smartstock-ims',
    meta: '2026',
    desc: 'Java-based inventory management system for small to medium-sized retail businesses (SMEs), featuring QR code integration, real-time analytics, and multi-user support.',
    tags: ['java', 'qr'],
  },
  {
    title: 'Trakki',
    href: '/projects/trakki',
    meta: '2026',
    desc: 'Python-based desktop application built with Tkinter for tracking income, expenses, and savings goals, with a built-in AI Financial Coach powered by the Groq API.',
    tags: ['python', 'tkinter', 'groq'],
  },
  {
    title: 'Clover E-Commerce',
    href: '/projects/clover-ecommerce',
    meta: '2026',
    desc: 'Full-stack e-commerce application built with the PERN stack, featuring a dynamic public storefront and an administrative dashboard for business management.',
    tags: ['pern', 'e-commerce'],
  },
];

export const writings = [
  {
    title: 'Be Pragmatic: How Andy Hunt and Dave Thomas Manage Software Projects',
    href: '/academic-writings/be-pragmatic',
    meta: '2026',
    desc: 'Academic paper on pragmatic software project management.',
  },
  {
    title: 'Git: How Version Control Changed the Way People Build Software',
    href: '/academic-writings/git-version-control',
    meta: '2026',
    desc: 'Academic paper on distributed version control and Git.',
  },
  {
    title: 'The Buck Stops Here',
    href: '/academic-writings/the-buck-stops-here',
    meta: '2026',
    desc: 'Academic paper on ownership and accountability in software.',
  },
  {
    title: 'Think First, Perfect Later: The Story of Bryl Lim',
    href: '/academic-writings/think-first-perfect-later',
    meta: '2026',
    desc: 'Academic paper on iterative building and shipping.',
  },
];
