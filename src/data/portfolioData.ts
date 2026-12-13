export type ProjectCategory = 'All' | 'Full-Stack Web' | 'Mobile / Android' | 'Core Systems';

export interface PersonalInfo {
  name: string;
  initials: string;
  handle: string;
  roleHeadline: string;
  roles: string[];
  statusBadge: string;
  pitch: string;
  degree: string;
  college: string;
  location: string;
  email: string;
  phone: string;
  githubUrl: string;
  linkedinUrl: string;
  resumeUrl: string;
  resumeFileName: string;
  resumeHighlights: {
    cgpa: string;
    gradYear: string;
    focus: string;
    summary: string;
  };
}

export interface SkillItem {
  name: string;
  context: string;
  highlight?: boolean;
}

export interface SkillCategory {
  id: string;
  label: string;
  description: string;
  skills: SkillItem[];
}

export interface ArchitectureStep {
  layer: string;
  title: string;
  detail: string;
  accent: 'cyan' | 'emerald' | 'indigo' | 'amber';
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  category: Exclude<ProjectCategory, 'All'>;
  roleBadge: string;
  year: string;
  summary: string;
  techStack: string[];
  liveUrl?: string;
  githubUrl: string;
  accentColor: 'cyan' | 'emerald' | 'indigo';
  metrics: { label: string; value: string }[];
  caseStudy: {
    problemStatement: string;
    realWorldImpact: string;
    keyFeatures: string[];
    architectureFlow: ArchitectureStep[];
    challenges: {
      challenge: string;
      solution: string;
    }[];
  };
}

export interface TimelineItem {
  id: string;
  period: string;
  title: string;
  organization: string;
  type: 'education' | 'project' | 'hackathon' | 'certification';
  description: string;
  tags: string[];
}

export interface CodingProfile {
  platform: string;
  handle: string;
  url: string;
  primaryStat: string;
  primaryLabel: string;
  secondaryStat: string;
  accent: 'cyan' | 'emerald' | 'indigo' | 'amber';
}

export const portfolioData: {
  personal: PersonalInfo;
  skillCategories: SkillCategory[];
  projects: Project[];
  timeline: TimelineItem[];
  codingProfiles: CodingProfile[];
  dsaTopics: string[];
} = {
  personal: {
    name: 'Kavikumar M',
    initials: 'KM',
    handle: 'kavikumar-dev',
    roleHeadline: 'Software Engineer & Full-Stack Developer',
    roles: [
      'Full-Stack Developer',
      'Software Developer',
      'Frontend Developer',
      'Android & Kotlin Developer',
    ],
    statusBadge: 'Available for Full-Time SDE / Full-Stack Roles • Class of 2027',
    pitch:
      'Final-year B.E. Computer Science & Engineering student with knowledge of Java, C, Python, React, and Spring Boot—building reliable, user-friendly software solutions.',
    degree: 'B.E. in Computer Science and Engineering (Final Year)',
    college: 'JP College of Engineering, Tenkasi',
    location: 'Tamil Nadu, India',
    email: 'Kavi426411@gmail.com',
    phone: '8508388064',
    githubUrl: 'https://github.com/kavikumar-dev',
    linkedinUrl: 'https://linkedin.com/in/kavikumar-dev',
    resumeUrl: './resume.pdf',
    resumeFileName: 'Kavikumar_M_Resume.pdf',
    resumeHighlights: {
      cgpa: '6.6 / 10.0',
      gradYear: '2027',
      focus: 'Full-Stack Development, Java, Spring Boot, React & Kotlin',
      summary:
        'Final-year B.E. Computer Science and Engineering student with knowledge of Java, C, Python, and modern web technologies. Seeking an entry-level software development opportunity to apply technical knowledge and contribute to reliable, user-friendly software solutions.',
    },
  },

  skillCategories: [
    {
      id: 'languages',
      label: 'Languages',
      description: 'Core programming languages for systems, web, mobile, and algorithmic problem solving.',
      skills: [
        { name: 'Java', context: 'Primary DSA & OOP language', highlight: true },
        { name: 'JavaScript (ES6+)', context: 'Async/await, closures, DOM & Node', highlight: true },
        { name: 'TypeScript', context: 'Type-safe React & Node APIs', highlight: true },
        { name: 'Kotlin', context: 'Android app UI & coroutine flows' },
        { name: 'SQL', context: 'Relational schemas, joins & indexing' },
        { name: 'HTML5 / CSS3', context: 'Semantic markup, Grid & Flexbox' },
      ],
    },
    {
      id: 'frontend-mobile',
      label: 'Frontend & Mobile',
      description: 'Responsive web interfaces and native Android experiences built for speed and accessibility.',
      skills: [
        { name: 'React.js', context: 'Hooks, Context, SPA routing & state', highlight: true },
        { name: 'Tailwind CSS', context: 'Design systems & utility-first UI', highlight: true },
        { name: 'Android SDK', context: 'Activities, Fragments, Location & Permissions', highlight: true },
        { name: 'Jetpack / XML UI', context: 'Material 3 components & constraint layouts' },
        { name: 'Responsive Design', context: 'Mobile-first layouts & WCAG accessibility' },
      ],
    },
    {
      id: 'backend-db',
      label: 'Backend & Databases',
      description: 'RESTful services, authentication pipelines, and schema design for production web apps.',
      skills: [
        { name: 'Node.js', context: 'Event-driven backend services & middleware', highlight: true },
        { name: 'Express.js', context: 'Modular routers, validation & error handling', highlight: true },
        { name: 'MongoDB', context: 'Mongoose schemas, aggregation & indexing', highlight: true },
        { name: 'RESTful APIs', context: 'Versioned endpoints, pagination & status codes' },
        { name: 'Auth (JWT / OAuth)', context: 'Stateless tokens, RBAC & refresh flows' },
      ],
    },
    {
      id: 'core-tools',
      label: 'Core CS & Tools',
      description: 'Computer science fundamentals and engineering workflows for reliable software delivery.',
      skills: [
        { name: 'Data Structures & Algorithms', context: 'Trees, Graphs, DP, Sliding Window', highlight: true },
        { name: 'OOP', context: 'SOLID principles & clean abstractions' },
        { name: 'DBMS', context: 'Normalization, ACID, transactions & indexing' },
        { name: 'Operating Systems', context: 'Processes, threads, scheduling & deadlocks' },
        { name: 'Computer Networks', context: 'HTTP/HTTPS, TCP/IP, DNS & REST' },
        { name: 'Git / GitHub', context: 'Branching, PR reviews & rebase workflows', highlight: true },
        { name: 'Postman', context: 'API collections, env vars & integration tests' },
        { name: 'Vite', context: 'Fast HMR bundling & build optimization' },
      ],
    },
  ],

  projects: [
    {
      id: 'alumniconnect',
      title: 'AlumniConnect',
      tagline: 'Full-Stack Mentorship, Career Guidance & Referral Platform',
      category: 'Full-Stack Web',
      roleBadge: 'Solo Full-Stack Build',
      year: '2026',
      summary:
        'A full-stack MERN platform bridging the gap between final-year students and verified alumni for 1:1 mentorship, internship leads, and structured job referrals.',
      techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT Auth', 'Tailwind CSS'],
      liveUrl: 'https://alumniconnect-demo.vercel.app',
      githubUrl: 'https://github.com/kavikumar-dev/alumniconnect',
      accentColor: 'cyan',
      metrics: [
        { label: 'Architecture', value: 'MERN + RBAC' },
        { label: 'API Endpoints', value: '24+ REST' },
        { label: 'Auth Security', value: 'JWT + Bcrypt' },
      ],
      caseStudy: {
        problemStatement:
          'Students at tier-2/3 engineering colleges often lack structured access to alumni working in target product companies, resulting in missed referral windows and fragmented career guidance across informal chat groups.',
        realWorldImpact:
          'Centralized alumni discovery, mentorship slot requests, and verified referral postings into one role-based portal—cutting cold-outreach friction and enabling searchable domain/company matching.',
        keyFeatures: [
          'Role-Based Access Control (Student, Alumni, Admin) powered by JWT & protected route middleware',
          'Smart directory with multi-filter search by graduation batch, company, tech stack, and mentorship availability',
          'Referral & Internship Board where alumni post openings with direct application tracking',
          'Mentorship request workflow with status lifecycle (Pending → Accepted → Scheduled)',
        ],
        architectureFlow: [
          {
            layer: 'Client Layer',
            title: 'React SPA + Tailwind UI',
            detail: 'Protected routes, optimistic UI updates, and debounced directory search.',
            accent: 'cyan',
          },
          {
            layer: 'API & Auth',
            title: 'Express.js + JWT Middleware',
            detail: 'Role verification guards, request payload validation, and centralized error handler.',
            accent: 'indigo',
          },
          {
            layer: 'Data Layer',
            title: 'MongoDB + Mongoose',
            detail: 'Indexed user profiles, referral listings, and mentorship request documents.',
            accent: 'emerald',
          },
        ],
        challenges: [
          {
            challenge: 'Preventing unauthorized referral posting or unverified alumni impersonation.',
            solution:
              'Implemented an admin verification flag on alumni accounts and enforced role-level middleware checks on every mutation endpoint.',
          },
          {
            challenge: 'Directory queries slowing down as filter combinations grew.',
            solution:
              'Added compound MongoDB indexes on company, graduationYear, and skills, paired with cursor/page-based pagination.',
          },
        ],
      },
    },
    {
      id: 'shield-her',
      title: 'Shield Her',
      tagline: 'Android Women’s Safety & Live Travel Monitoring App',
      category: 'Mobile / Android',
      roleBadge: 'UI & Frontend Lead',
      year: '2026',
      summary:
        'A Kotlin-based Android safety companion featuring one-tap SOS alerts, live GPS location sharing, Guardian Mode travel tracking, and community-reported safety flags.',
      techStack: ['Kotlin', 'Android SDK', 'Jetpack / XML UI', 'Material 3', 'Fused Location API'],
      githubUrl: 'https://github.com/kavikumar-dev/shield-her',
      accentColor: 'emerald',
      metrics: [
        { label: 'Platform', value: 'Android (Kotlin)' },
        { label: 'SOS Trigger', value: '< 1.2s Flow' },
        { label: 'My Role', value: 'UI & Frontend' },
      ],
      caseStudy: {
        problemStatement:
          'During late commutes or solo travel, existing safety apps often bury emergency actions behind multi-screen menus or fail to give trusted guardians real-time context.',
        realWorldImpact:
          'Designed a calm, high-contrast, thumb-reachable interface where users can trigger SOS in a single gesture, toggle Guardian Mode for route check-ins, and view community safety flags.',
        keyFeatures: [
          'One-tap emergency SOS trigger with visual countdown & instant cancellation guard against false alarms',
          'Guardian Mode dashboard displaying live trip status, ETA, and trusted contact sync',
          'Community Safety Flags map overlay highlighting well-lit zones and user-reported cautions',
          'Accessible Material 3 UI engineered for high-stress, low-light, one-handed usability',
        ],
        architectureFlow: [
          {
            layer: 'Presentation',
            title: 'Kotlin Activities & XML / Material 3',
            detail: 'High-contrast SOS trigger, bottom-sheet guardian controls, and state-driven UI.',
            accent: 'emerald',
          },
          {
            layer: 'Device Services',
            title: 'Fused Location & Permissions',
            detail: 'Runtime permission handling and battery-conscious background location updates.',
            accent: 'cyan',
          },
          {
            layer: 'Alert Dispatch',
            title: 'SMS / Live Coordinate Payload',
            detail: 'Formats Google Maps coordinate links and dispatches emergency alerts to guardians.',
            accent: 'amber',
          },
        ],
        challenges: [
          {
            challenge: 'Making the SOS button unmistakable without causing accidental triggers in a pocket.',
            solution:
              'Built a press-and-hold / quick-confirm micro-interaction with a 3-second cancelable countdown ring and haptic feedback.',
          },
          {
            challenge: 'Handling Android runtime location permissions gracefully across OS versions.',
            solution:
              'Created a step-by-step permission onboarding sheet explaining why foreground/background location is needed before requesting system dialogs.',
          },
        ],
      },
    },
    {
      id: 'devpulse-gateway',
      title: 'DevPulse API Gateway',
      tagline: 'Token-Bucket Rate Limiter & Request Telemetry Proxy',
      category: 'Core Systems',
      roleBadge: 'Solo Systems Build',
      year: '2025',
      summary:
        'A lightweight Node.js & TypeScript reverse-proxy gateway implementing token-bucket rate limiting, JWT edge verification, and per-route latency histograms.',
      techStack: ['TypeScript', 'Node.js', 'Express.js', 'RESTful APIs', 'Postman'],
      githubUrl: 'https://github.com/kavikumar-dev/devpulse-gateway',
      accentColor: 'indigo',
      metrics: [
        { label: 'Algorithm', value: 'Token Bucket' },
        { label: 'Overhead', value: '< 2ms / req' },
        { label: 'Test Suite', value: 'Postman + Unit' },
      ],
      caseStudy: {
        problemStatement:
          'Microservices and student-built backends are vulnerable to burst traffic, unauthenticated scraping, and lack visibility into which endpoints are degrading under load.',
        realWorldImpact:
          'Provides a drop-in API gateway layer that protects downstream services with configurable per-IP/user rate limits and exposes real-time p50/p95 latency metrics.',
        keyFeatures: [
          'In-memory Token Bucket rate limiter with configurable burst capacity and refill rate',
          'Standard X-RateLimit-Remaining and Retry-After response headers for compliant clients',
          'Edge JWT signature verification before forwarding requests to upstream services',
          'Structured JSON request logging with status code distribution and latency tracking',
        ],
        architectureFlow: [
          {
            layer: 'Ingress Edge',
            title: 'Gateway Middleware Pipeline',
            detail: 'Extracts client key (IP / API Key) and checks token bucket state in O(1).',
            accent: 'indigo',
          },
          {
            layer: 'Security Gate',
            title: 'JWT Edge Verifier',
            detail: 'Validates bearer tokens and injects decoded user context headers.',
            accent: 'cyan',
          },
          {
            layer: 'Telemetry',
            title: 'Latency & Metrics Collector',
            detail: 'Records response times and exposes /health & /metrics endpoints.',
            accent: 'emerald',
          },
        ],
        challenges: [
          {
            challenge: 'Avoiding memory leaks from storing stale IP buckets over long uptimes.',
            solution:
              'Implemented a periodic TTL sweep that evicts inactive client buckets after their refill window expires.',
          },
        ],
      },
    },
    {
      id: 'codesync-pad',
      title: 'CodeSync Workspace',
      tagline: 'Real-Time Collaborative Technical Interview Pad',
      category: 'Full-Stack Web',
      roleBadge: 'Full-Stack Engineer',
      year: '2025',
      summary:
        'A browser-based collaborative coding pad built for mock technical interviews, featuring shareable room URLs, language presets, and synced problem prompts.',
      techStack: ['React.js', 'TypeScript', 'Node.js', 'Tailwind CSS', 'Vite'],
      liveUrl: 'https://codesync-pad-demo.vercel.app',
      githubUrl: 'https://github.com/kavikumar-dev/codesync-workspace',
      accentColor: 'cyan',
      metrics: [
        { label: 'Sync Mode', value: 'Room-Based' },
        { label: 'UI Theme', value: 'IDE Dark' },
        { label: 'Build Tool', value: 'Vite + TS' },
      ],
      caseStudy: {
        problemStatement:
          'Peer mock interviews often rely on screen-sharing a local IDE, making it awkward for the interviewer to annotate code or paste test cases.',
        realWorldImpact:
          'Enables two peers to join a lightweight room link and collaborate on Java/JS/Python snippets with a built-in scratchpad and timer.',
        keyFeatures: [
          'Instant room creation with unique shareable session IDs',
          'Split-pane layout with problem statement panel, monospace editor, and test-case notes',
          'Built-in 45-minute interview countdown timer and quick language template switcher',
        ],
        architectureFlow: [
          {
            layer: 'Editor UI',
            title: 'React + Monospace Workspace',
            detail: 'Keyboard-friendly tab indentation, line numbers, and responsive split panes.',
            accent: 'cyan',
          },
          {
            layer: 'Session Sync',
            title: 'Node.js Room State Server',
            detail: 'Broadcasts document diffs and active participant presence per room.',
            accent: 'indigo',
          },
        ],
        challenges: [
          {
            challenge: 'Preventing cursor jumps when remote updates arrive while typing.',
            solution:
              'Debounced local broadcasts and preserved selection offsets relative to incoming patch boundaries.',
          },
        ],
      },
    },
  ],

  timeline: [
    {
      id: 'edu-be',
      period: '2023 — 2027',
      title: 'B.E. in Computer Science & Engineering',
      organization: 'JP College of Engineering, Tenkasi • CGPA: 6.6',
      type: 'education',
      description:
        'Focused on Object-Oriented Programming (OOP), Data Structures & Algorithms (DSA), Database Management Systems (DBMS), Computer Networks, and Cryptography.',
      tags: ['CGPA: 6.6', 'Core CS', 'Java, C & Python'],
    },
    {
      id: 'proj-shieldher',
      period: '2026',
      title: '1st Place — Department-Level Hackathon (ShieldHer)',
      organization: 'JP College of Engineering • Women’s Safety App',
      type: 'hackathon',
      description:
        'Won First Place for ShieldHer, a Kotlin-based Android personal safety application featuring emergency SOS alerts, location tracking, and trusted contact notifications.',
      tags: ['Kotlin', 'Firebase', 'Google Maps SDK'],
    },
    {
      id: 'proj-alumniconnect',
      period: '2026',
      title: 'AlumniConnect — Alumni Networking Platform',
      organization: 'Full-Stack Web Platform (In Development)',
      type: 'project',
      description:
        'Developing a platform connecting college students and alumni for career guidance, mentorship, internship opportunities, and placement guidance using Spring Boot and MySQL.',
      tags: ['Spring Boot', 'MySQL', 'React'],
    },
    {
      id: 'cert-dsa',
      period: '2024 — 2026',
      title: 'Java, Full Stack & AI Certifications',
      organization: 'Infosys Springboard • IBM Skillsbuild',
      type: 'certification',
      description:
        'Completed Fundamentals of Java Programming (Infosys Springboard), Full Stack Development (IBM Skillsbuild), and Artificial Intelligence Fundamentals (IBM Skillsbuild).',
      tags: ['Java', 'Full Stack', 'AI Fundamentals'],
    },
  ],

  codingProfiles: [
    {
      platform: 'LeetCode',
      handle: '@Kavikumar_M',
      url: 'https://leetcode.com/u/Kavikumar_M/',
      primaryStat: '220+',
      primaryLabel: 'Problems Solved',
      secondaryStat: 'Easy / Medium / Hard • Java',
      accent: 'amber',
    },
    {
      platform: 'GeeksforGeeks',
      handle: '@kavi42m4se',
      url: 'https://www.geeksforgeeks.org/profile/kavi42m4se',
      primaryStat: '140+',
      primaryLabel: 'DSA & CS Articles/Solved',
      secondaryStat: 'Trees, DP, Graphs & DBMS',
      accent: 'emerald',
    },
    {
      platform: 'HackerRank',
      handle: '@kavi426411',
      url: 'https://www.hackerrank.com/profile/kavi426411',
      primaryStat: '5★',
      primaryLabel: 'Java & SQL Badges',
      secondaryStat: 'Problem Solving Certified',
      accent: 'cyan',
    },
    {
      platform: 'GitHub',
      handle: '@kavikumar-dev',
      url: 'https://github.com/kavikumar-dev',
      primaryStat: '15+',
      primaryLabel: 'Public Repositories',
      secondaryStat: 'MERN, Kotlin & TypeScript',
      accent: 'indigo',
    },
  ],

  dsaTopics: [
    'Arrays & Hashing',
    'Two Pointers & Sliding Window',
    'Trees & Binary Search Trees',
    'Graphs (BFS / DFS / Dijkstra)',
    'Dynamic Programming',
    'Recursion & Backtracking',
    'Stacks, Queues & Heaps',
    'SQL Joins & Indexing',
  ],
};
