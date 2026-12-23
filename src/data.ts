export const profile = {
  name: 'Parth Poriya',
  portrait: '/parth-poriya.png',
  location: 'Nashik, Maharashtra, India',
  email: 'parthporiya200595@gmail.com',
  linkedin: 'https://www.linkedin.com/in/parthporiya',
  username: 'poriyaparth',
  leetcodeUsername: 'Parth_Poriya_03',
  resume: '/Parth-Poriya-Resume.pdf',
  college: 'MVPS’s Karmaveer Baburao Thakare College of Engineering, Nashik',
  academicPeriod: '2023 – Present',
  cgpa: '9.64',
}
export const github = 'https://github.com/' + profile.username
export const leetcode =
  'https://leetcode.com/u/' + profile.leetcodeUsername + '/'
export const navigation = [
  'About',
  'Experience',
  'Projects',
  'Skills',
  'Contact',
]

export const education = [
  {
    qualification: 'Bachelor of Engineering',
    program: 'Information Technology',
    institution: profile.college,
    result: `CGPA ${profile.cgpa}/10`,
    period: profile.academicPeriod,
  },
  {
    qualification: 'Class 12 · HSC (Science)',
    program: 'Maharashtra State Board',
    institution: 'N & J Dinani Junior College, Nashik',
    result: '70%',
    period: '2021 – 2023',
  },
  {
    qualification: 'Class 10 · SSC',
    program: 'Maharashtra State Board',
    institution: 'Shree A.P. Patel High School, Nashik',
    result: '82.40%',
    period: '2020 – 2021',
  },
]

export const internships = [
  {
    company: 'UptoSkills',
    role: 'Web Development Intern',
    duration: 'Jan 2026 – Apr 2026 · Remote',
    overview:
      'Our team built a platform to help learners prepare for coding interviews and compete in programming contests. Learners can practice data structures, algorithms, and SQL, generate new questions by topic with AI, and track their progress through submission results and contest rankings.',
    contributions: [
      {
        area: 'Single sign-on (SSO)',
        detail:
          'I integrated Google Sign-In into the registration flow so learners could sign up with an existing Google account without creating a separate password.',
      },
      {
        area: 'Backend development',
        detail:
          'I developed and debugged modules in the Express backend. I used Docker during development and worked with teammates to fix issues between the React frontend and the API.',
      },
      {
        area: 'Admin dashboard',
        detail:
          'I updated React components in the dashboard that administrators use to manage coding questions, contests, announcements, and user accounts.',
      },
      {
        area: 'Testing across 3 areas',
        detail:
          'I tested individual modules, checked complete workflows on the website, and verified REST API responses in Postman.',
      },
    ],
    tags: ['React', 'Tailwind CSS', 'Node.js', 'Express.js', 'OAuth', 'REST APIs', 'Docker', 'Postman'],
  },
  {
    company: 'TechnoHacks Solutions Pvt. Ltd.',
    role: 'Full Stack Development Intern',
    duration: 'Jan 2026 – Feb 2026 · Remote',
    overview:
      'I built 2 full-stack web applications, a user authentication system for account access and a Task Manager for organizing daily work.',
    contributions: [
      {
        area: 'User authentication',
        detail:
          'I built registration and sign-in forms in React and connected them to an Express API that checks user credentials.',
      },
      {
        area: 'Task Manager',
        detail:
          'I built a responsive task list that lets users update their progress and see what’s still pending on both mobile and desktop.',
      },
      {
        area: 'Backend development',
        detail:
          'I built REST APIs with Node.js and Express to store and retrieve account and task data in MongoDB. I also helped test and deploy both applications.',
      },
    ],
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Git'],
  },
]
export type Project = {
  name: string
  subtitle: string
  summary: string
  stack: string[]
  features: string[]
  status?: string
  repo: string
  demo: string
  preview: string
  alt: string
}
export const projects: Project[] = [
  {
    name: 'KBTConnect',
    subtitle: 'Student Placement Management System',
    summary:
      'A shared workspace where students can find campus placements and track applications, while coordinators and administrators manage opportunities and student records.',
    stack: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    features: [
      'JWT authentication',
      'Role-based access control',
      'REST APIs',
      'Student and placement management',
      'Cloudinary résumé uploads',
      'Email notifications with Nodemailer and Resend',
      'Responsive interface',
    ],
    repo: github + '/Kbt-Connect',
    demo: '',
    preview: '/kbt.svg',
    alt: 'KBTConnect interface concept showing a list of campus placement opportunities',
  },
  {
    name: 'Scentify',
    subtitle: 'Perfume E-Commerce Platform',
    summary:
      'A perfume storefront with personalized recommendations and a Gemini-powered shopping assistant. An admin dashboard brings products and orders together.',
    stack: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Cloudinary',
      'Gemini API',
    ],
    features: [
      'Product catalogue',
      'Shopping cart and wishlist',
      'Checkout and order management',
      'JWT authentication and role-based access',
      'Admin dashboard',
      'Cloudinary image management',
      'Gemini-powered chatbot',
    ],
    repo: github + '/Scentify_Perfume_website',
    demo: '',
    preview: '/scentify.svg',
    alt: 'Scentify storefront concept with a monochrome perfume bottle',
  },
  {
    name: 'TakeNotes',
    subtitle: 'Secure Notes Management Application',
    summary:
      'Sign in with Google to write, edit and organize personal notes. Search brings up matching entries, and pagination keeps longer collections easy to browse.',
    stack: ['Node.js', 'Express.js', 'MongoDB', 'EJS', 'Passport.js'],
    features: [
      'Google OAuth 2.0 sign-in with Passport.js',
      'Persistent sessions stored in MongoDB',
      'Create, read, update and delete notes',
      'Search and pagination',
      'REST APIs built with Express.js and Mongoose',
    ],
    repo: github + '/Take_Notes',
    demo: '',
    preview: '/takenotes.svg',
    alt: 'TakeNotes interface concept showing a searchable list of notes and an open note about REST APIs',
  },
]
export const skills = [
  ['Programming Languages', 'Java', 'C++', 'JavaScript'],
  [
    'Frontend Development',
    'HTML5',
    'CSS3',
    'React.js',
    'Tailwind CSS',
    'Bootstrap',
    'Responsive Web Design',
  ],
  [
    'Backend Development',
    'Node.js',
    'Express.js',
    'REST APIs',
    'JWT Authentication',
  ],
  ['Databases', 'MongoDB', 'MySQL'],
  ['Tools & Technologies', 'Git', 'GitHub', 'Docker', 'VS Code', 'Postman'],
  [
    'Core Computer Science',
    'Data Structures & Algorithms',
    'Object-Oriented Programming',
    'DBMS',
    'Operating Systems',
    'Computer Networks',
  ],
]
