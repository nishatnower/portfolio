import type {
  BlogPost,
  Certification,
  Education,
  Experience,
  GithubStats,
  PortfolioData,
  Profile,
  Project,
  Repo,
  Skill,
  SkillGroup,
} from './types';

export const profile: Profile = {
  name: 'Alex Morgan',
  handle: 'alexmorgan',
  role: 'Full-Stack Software Engineer',
  tagline: 'Available for new opportunities',
  bio: 'A passionate Full-Stack Software Engineer with 5+ years of experience crafting scalable, elegant digital products. I turn complex problems into beautiful, performant solutions using modern web technologies.',
  email: 'alex@morgan.dev',
  phone: '+1 (415) 555-1234',
  location: 'San Francisco, CA',
  yearsExperience: 5,
  available: true,
  resumeUrl: '#',
  avatarUrl: '',
  siteUrl: '',
  seoTitle: '',
  seoDescription: '',
  seoKeywords: '',
  ogImage: '',
  heroTech: [
    { name: 'React', icon: 'devicon-react-original', color: 'text-cyan-400' },
    { name: 'Node.js', icon: 'devicon-nodejs-plain', color: 'text-green-500' },
    { name: 'Python', icon: 'devicon-python-plain', color: 'text-yellow-400' },
  ],
  roles: [
    'Full-Stack Developer',
    'Software Engineer',
    'UI/UX Enthusiast',
    'Cloud Architect',
    'Open Source Contributor',
  ],
  social: [
    { label: 'GitHub', icon: 'fab fa-github', url: '#' },
    { label: 'LinkedIn', icon: 'fab fa-linkedin-in', url: '#' },
    { label: 'Twitter', icon: 'fab fa-twitter', url: '#' },
    { label: 'Dev.to', icon: 'fab fa-dev', url: '#' },
  ],
  stats: [
    { label: 'Projects', value: 50 },
    { label: 'Happy Clients', value: 30 },
    { label: 'Awards', value: 15 },
  ],
  highlights: [
    { label: 'Name', value: 'Alex Morgan', icon: 'fas fa-user' },
    { label: 'Email', value: 'alex@morgan.dev', icon: 'fas fa-envelope' },
    { label: 'Location', value: 'San Francisco, CA', icon: 'fas fa-map-marker-alt' },
    { label: 'Experience', value: '5+ Years', icon: 'fas fa-briefcase' },
  ],
};

export const skills: Skill[] = [
  { name: 'React', icon: 'devicon-react-original', color: 'text-cyan-400', level: 95, category: 'frontend' },
  { name: 'Next.js', icon: 'devicon-nextjs-original', color: 'text-white', level: 92, category: 'frontend' },
  { name: 'TypeScript', icon: 'devicon-typescript-plain', color: 'text-blue-400', level: 95, category: 'frontend' },
  { name: 'JavaScript', icon: 'devicon-javascript-plain', color: 'text-yellow-400', level: 98, category: 'frontend' },
  { name: 'Tailwind', icon: 'devicon-tailwindcss-original', color: 'text-cyan-400', level: 98, category: 'frontend' },
  { name: 'Vue.js', icon: 'devicon-vuejs-plain', color: 'text-green-400', level: 80, category: 'frontend' },
  { name: 'Node.js', icon: 'devicon-nodejs-plain', color: 'text-green-500', level: 92, category: 'backend' },
  { name: 'Express', icon: 'devicon-express-original', color: 'text-white', level: 90, category: 'backend' },
  { name: 'Python', icon: 'devicon-python-plain', color: 'text-yellow-400', level: 90, category: 'backend' },
  { name: 'Go', icon: 'devicon-go-original-wordmark', color: 'text-cyan-400', level: 80, category: 'backend' },
  { name: 'Rust', icon: 'devicon-rust-original', color: 'text-orange-400', level: 65, category: 'backend' },
  { name: 'GraphQL', icon: 'devicon-graphql-plain', color: 'text-pink-400', level: 85, category: 'backend' },
  { name: 'MongoDB', icon: 'devicon-mongodb-plain', color: 'text-green-500', level: 88, category: 'database' },
  { name: 'PostgreSQL', icon: 'devicon-postgresql-plain', color: 'text-blue-400', level: 90, category: 'database' },
  { name: 'Redis', icon: 'devicon-redis-plain', color: 'text-red-500', level: 82, category: 'database' },
  { name: 'MySQL', icon: 'devicon-mysql-plain', color: 'text-blue-500', level: 85, category: 'database' },
  { name: 'Docker', icon: 'devicon-docker-plain', color: 'text-blue-400', level: 88, category: 'devops' },
  { name: 'Kubernetes', icon: 'devicon-kubernetes-plain', color: 'text-blue-500', level: 80, category: 'devops' },
  { name: 'AWS', icon: 'devicon-amazonwebservices-plain-wordmark', color: 'text-orange-400', level: 85, category: 'devops' },
  { name: 'Git', icon: 'devicon-git-plain', color: 'text-orange-500', level: 95, category: 'tools' },
  { name: 'Figma', icon: 'devicon-figma-plain', color: 'text-pink-400', level: 75, category: 'tools' },
  { name: 'Linux', icon: 'devicon-linux-plain', color: 'text-yellow-400', level: 85, category: 'tools' },
  { name: 'Jest', icon: 'devicon-jest-plain', color: 'text-red-400', level: 88, category: 'tools' },
  { name: 'Webpack', icon: 'devicon-webpack-plain', color: 'text-blue-400', level: 80, category: 'tools' },
];

export const skillGroups: SkillGroup[] = [
  {
    id: 'core-languages',
    title: 'Core Languages',
    icon: 'fas fa-code',
    accent: 'text-brand-400',
    items: [
      { name: 'JavaScript / TypeScript', level: 95 },
      { name: 'Python', level: 90 },
      { name: 'Go', level: 80 },
      { name: 'Rust', level: 65 },
    ],
  },
  {
    id: 'frameworks',
    title: 'Frameworks',
    icon: 'fas fa-layer-group',
    accent: 'text-cyan-400',
    items: [
      { name: 'React / Next.js', level: 95 },
      { name: 'Node.js / Express', level: 92 },
      { name: 'Django / FastAPI', level: 85 },
      { name: 'Tailwind CSS', level: 98 },
    ],
  },
];

export const projects: Project[] = [
  {
    id: 'neural-analytics',
    title: 'Neural Analytics Platform',
    description: 'AI-powered analytics dashboard with real-time data visualization and predictive insights.',
    category: 'ai',
    tags: ['React', 'Python', 'TensorFlow', 'AWS'],
    gradient: 'from-brand-600 to-cyan-500',
    icon: 'fa-brain',
    featured: true,
    github: '#',
    demo: '#',
  },
  {
    id: 'ecoshop',
    title: 'EcoShop Marketplace',
    description: 'Full-featured e-commerce platform with real-time inventory and AI recommendations.',
    category: 'web',
    tags: ['Next.js', 'Stripe', 'PostgreSQL', 'Redis'],
    gradient: 'from-green-500 to-cyan-500',
    icon: 'fa-shopping-bag',
    featured: true,
    github: '#',
    demo: '#',
  },
  {
    id: 'chatflow',
    title: 'ChatFlow Messenger',
    description: 'Real-time messaging app with end-to-end encryption, voice calls, and file sharing.',
    category: 'web',
    tags: ['React', 'Socket.io', 'WebRTC', 'MongoDB'],
    gradient: 'from-pink-500 to-brand-600',
    icon: 'fa-comments',
    featured: false,
    github: '#',
    demo: '#',
  },
  {
    id: 'fittrack',
    title: 'FitTrack Pro',
    description: 'Cross-platform fitness tracking app with workout plans and progress analytics.',
    category: 'mobile',
    tags: ['React Native', 'Node.js', 'GraphQL'],
    gradient: 'from-orange-500 to-pink-500',
    icon: 'fa-dumbbell',
    featured: false,
    github: '#',
    demo: '#',
  },
  {
    id: 'devops-pipeline',
    title: 'DevOps Pipeline',
    description: 'Automated CI/CD platform with multi-cloud deployment and monitoring.',
    category: 'saas',
    tags: ['Go', 'Kubernetes', 'Terraform', 'Prometheus'],
    gradient: 'from-blue-500 to-brand-600',
    icon: 'fa-rocket',
    featured: true,
    github: '#',
    demo: '#',
  },
  {
    id: 'vision-ai',
    title: 'Vision AI Studio',
    description: 'Computer vision platform for image classification and object detection.',
    category: 'ai',
    tags: ['Python', 'PyTorch', 'FastAPI', 'Docker'],
    gradient: 'from-purple-500 to-pink-500',
    icon: 'fa-eye',
    featured: false,
    github: '#',
    demo: '#',
  },
];

export const experience: Experience[] = [
  {
    id: 'technova',
    period: '2023 — Present',
    role: 'Senior Software Engineer',
    company: 'TechNova Inc.',
    companyAccent: 'text-brand-400',
    icon: 'fas fa-laptop-code',
    gradient: 'from-brand-500 to-cyan-500',
    type: 'Full-time',
    mode: 'Remote',
    description:
      'Leading development of scalable microservices architecture serving 2M+ users. Mentoring junior developers and driving technical decisions across the platform.',
    tags: ['React', 'Node.js', 'AWS', 'Kubernetes'],
  },
  {
    id: 'pixelcraft',
    period: '2021 — 2023',
    role: 'Full-Stack Developer',
    company: 'PixelCraft Studios',
    companyAccent: 'text-cyan-400',
    icon: 'fas fa-code',
    gradient: 'from-cyan-500 to-brand-500',
    type: 'Full-time',
    mode: 'Hybrid',
    description:
      'Built and shipped 15+ production applications. Implemented CI/CD pipelines reducing deployment time by 60%. Collaborated with design teams on UX improvements.',
    tags: ['TypeScript', 'Next.js', 'PostgreSQL', 'Docker'],
  },
  {
    id: 'startuphub',
    period: '2019 — 2021',
    role: 'Junior Developer',
    company: 'StartupHub',
    companyAccent: 'text-pink-400',
    icon: 'fas fa-seedling',
    gradient: 'from-brand-500 to-pink-500',
    type: 'Full-time',
    mode: 'On-site',
    description:
      'Started my professional journey building web applications. Learned agile methodologies and collaborated in cross-functional teams to deliver features on time.',
    tags: ['JavaScript', 'Vue.js', 'Laravel', 'MySQL'],
  },
  {
    id: 'codelabs',
    period: '2018 — 2019',
    role: 'Software Engineering Intern',
    company: 'CodeLabs Academy',
    companyAccent: 'text-yellow-400',
    icon: 'fas fa-graduation-cap',
    gradient: 'from-yellow-500 to-orange-500',
    type: 'Internship',
    mode: '',
    description:
      'Hands-on internship focusing on modern web development fundamentals. Contributed to internal tools and learned best practices in software engineering.',
    tags: ['HTML/CSS', 'Python', 'Git'],
  },
];

export const education: Education[] = [
  {
    id: 'stanford',
    period: '2015 — 2019',
    title: 'B.S. Computer Science',
    institution: 'Stanford University',
    icon: 'fas fa-university',
    accent: 'text-brand-400',
    gradient: 'from-brand-500 to-cyan-500',
    description:
      'Focused on algorithms, data structures, and software engineering principles. Graduated with honors and completed a senior thesis on distributed systems.',
    footerLabel: 'CGPA',
    footerValue: '3.92 / 4.0',
  },
  {
    id: 'aws',
    period: '2022',
    title: 'AWS Solutions Architect',
    institution: 'Amazon Web Services',
    icon: 'fas fa-certificate',
    accent: 'text-cyan-400',
    gradient: 'from-cyan-500 to-brand-500',
    description:
      'Professional certification validating expertise in designing distributed systems on AWS. Covered compute, storage, networking, and security best practices.',
    footerLabel: 'Status',
    footerValue: 'Certified',
    footerIcon: 'fas fa-check-circle',
  },
  {
    id: 'gcp',
    period: '2021',
    title: 'Professional Cloud Developer',
    institution: 'Google Cloud',
    icon: 'fab fa-google',
    accent: 'text-pink-400',
    gradient: 'from-pink-500 to-brand-500',
    description:
      'Certified in building scalable, highly available applications using Google-recommended practices and tools on Google Cloud Platform.',
    footerLabel: 'Status',
    footerValue: 'Certified',
    footerIcon: 'fas fa-check-circle',
  },
  {
    id: 'cka',
    period: '2023',
    title: 'Certified Kubernetes Admin',
    institution: 'CNCF / Linux Foundation',
    icon: 'fas fa-shield-alt',
    accent: 'text-yellow-400',
    gradient: 'from-yellow-500 to-orange-500',
    description:
      'Advanced certification in Kubernetes administration, covering cluster architecture, installation, configuration, and troubleshooting.',
    footerLabel: 'Status',
    footerValue: 'Certified',
    footerIcon: 'fas fa-check-circle',
  },
];

export const certifications: Certification[] = [
  {
    id: 'aws-solutions-architect',
    title: 'AWS Certified Solutions Architect',
    issuer: 'Amazon Web Services',
    date: '2022',
    description:
      'Professional certification validating expertise in designing distributed systems on AWS, including compute, storage, networking, and security best practices.',
    imageUrl: '',
    credentialUrl: '',
    credentialId: '',
    skills: ['AWS', 'Cloud Architecture', 'Security'],
    icon: 'fab fa-aws',
    gradient: 'from-orange-500 to-yellow-500',
  },
  {
    id: 'google-cloud-developer',
    title: 'Professional Cloud Developer',
    issuer: 'Google Cloud',
    date: '2021',
    description:
      'Certified in building scalable, highly available applications using Google-recommended practices and tools on Google Cloud Platform.',
    imageUrl: '',
    credentialUrl: '',
    credentialId: '',
    skills: ['Google Cloud', 'GKE', 'Cloud Build'],
    icon: 'fab fa-google',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    id: 'certified-kubernetes-administrator',
    title: 'Certified Kubernetes Administrator',
    issuer: 'CNCF / Linux Foundation',
    date: '2023',
    description:
      'Advanced certification in Kubernetes administration, covering cluster architecture, installation, configuration, and troubleshooting.',
    imageUrl: '',
    credentialUrl: '',
    credentialId: '',
    skills: ['Kubernetes', 'Linux', 'Containers'],
    icon: 'fas fa-dharmachakra',
    gradient: 'from-blue-600 to-brand-500',
  },
];

export const blog: BlogPost[] = [
  {
    id: 'langchain-agents',
    title: 'Building Intelligent Agents with LangChain and GPT-4',
    excerpt:
      'A comprehensive guide to creating autonomous AI agents that can reason, plan, and execute complex tasks...',
    category: 'AI / ML',
    categoryIcon: 'fas fa-folder',
    categoryAccent: 'text-brand-400',
    date: 'Dec 5, 2026',
    readTime: '8 min read',
    gradient: 'from-brand-600 to-cyan-500',
    icon: 'fas fa-brain',
    author: 'Alex Morgan',
    url: '/blog/langchain-agents',
    tags: ['AI', 'LangChain', 'GPT-4', 'Agents'],
    content: [
      {
        type: 'paragraph',
        text: 'Large language models are remarkable at generating text, but on their own they are reactive: you ask, they answer. The real magic begins when you give a model a goal, a set of tools, and a loop that lets it act on the world and learn from the result.',
      },
      { type: 'heading', level: 2, text: 'What makes an agent?' },
      {
        type: 'paragraph',
        text: 'An agent is an LLM wrapped in a reasoning loop. Instead of producing a single response, it repeatedly observes the current state, decides on an action, executes a tool, and feeds the output back into its context. That cycle continues until the task is complete or a stopping condition is met.',
      },
      {
        type: 'list',
        items: [
          'Reason about the current state of the task',
          'Choose a tool and the arguments to call it with',
          'Observe the tool output and update its plan',
          'Repeat until the goal is satisfied',
        ],
      },
      { type: 'heading', level: 2, text: 'A minimal agent with LangChain' },
      {
        type: 'paragraph',
        text: 'LangChain gives you the plumbing for that loop out of the box. The example below wires a single tool to a chat model and lets the agent decide when to use it.',
      },
      {
        type: 'code',
        language: 'python',
        code: `from langchain.agents import initialize_agent, Tool
from langchain.chat_models import ChatOpenAI

llm = ChatOpenAI(model="gpt-4o", temperature=0)

tools = [
    Tool(
        name="search",
        func=lambda query: search_api.run(query),
        description="Search the web for current information",
    ),
]

agent = initialize_agent(
    tools,
    llm,
    agent="zero-shot-react-description",
    verbose=True,
)

agent.run("Summarize the latest React 19 release notes")`,
      },
      { type: 'heading', level: 2, text: 'Designing reliable tools' },
      {
        type: 'paragraph',
        text: 'The quality of an agent is bounded by the quality of its tools. Treat every tool like a public API that a junior developer will call without reading the docs: make it predictable, validate its inputs, and return structured, compact results.',
      },
      {
        type: 'list',
        items: [
          'Keep tool outputs small and machine-readable',
          'Return explicit error objects instead of throwing',
          'Validate arguments before doing any work',
          'Log every tool call for debugging and audits',
        ],
      },
      {
        type: 'quote',
        text: 'Give the model a clear job, sharp tools, and a way to check its own work — reliability follows.',
        cite: 'Alex Morgan',
      },
      { type: 'heading', level: 2, text: 'Lessons learned' },
      {
        type: 'paragraph',
        text: 'Build observability first. Agents fail in creative ways, and you cannot debug what you cannot see. Capture prompts, tool calls, and final answers as structured traces, then replay them when something goes wrong.',
      },
      {
        type: 'paragraph',
        text: 'Finally, start small. One tool and one task will teach you more than a sprawling multi-agent system. Ship something boring that works, measure it, then expand the loop.',
      },
    ],
  },
  {
    id: 'kubernetes-scale',
    title: 'Kubernetes at Scale: Lessons from Running 1000+ Pods',
    excerpt:
      'Real-world insights and battle-tested strategies for managing large-scale Kubernetes clusters in production...',
    category: 'DevOps',
    categoryIcon: 'fas fa-folder',
    categoryAccent: 'text-pink-400',
    date: 'Nov 28, 2026',
    readTime: '12 min read',
    gradient: 'from-pink-500 to-brand-600',
    icon: 'fas fa-server',
    author: 'Alex Morgan',
    url: '/blog/kubernetes-scale',
    tags: ['Kubernetes', 'DevOps', 'Scalability', 'Observability'],
    content: [
      {
        type: 'paragraph',
        text: 'Running a few dozen pods is easy. Running more than a thousand across multiple node pools, teams, and release cadences is an operational discipline. These are the lessons that kept our platform stable as it grew by an order of magnitude.',
      },
      { type: 'heading', level: 2, text: 'Start with resource hygiene' },
      {
        type: 'paragraph',
        text: 'Most incidents at scale are scheduling incidents in disguise. A single workload without requests can wreck the scheduler, and unbounded limits let one noisy neighbour starve everyone else.',
      },
      {
        type: 'list',
        items: [
          'Set requests and limits on every workload, every time',
          'Use horizontal pod autoscalers keyed on real signals',
          'Avoid CPU limits unless you have profiled your workload',
          'Right-size nodes for your pod density, not the other way around',
        ],
      },
      { type: 'heading', level: 2, text: 'Observability is non-negotiable' },
      {
        type: 'paragraph',
        text: 'You cannot operate what you cannot observe. Instrument everything from the start, and make sure the data is correlated by trace ID so you can follow a request across services.',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'Metrics: Prometheus for raw, high-cardinality time series',
          'Logs: centralized and queryable with Loki or Elastic',
          'Traces: OpenTelemetry from the edge to the database',
          'Alerts: page on user-facing symptoms, not internal causes',
        ],
      },
      {
        type: 'code',
        language: 'yaml',
        code: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: api
spec:
  replicas: 6
  template:
    spec:
      containers:
        - name: api
          resources:
            requests:
              cpu: "250m"
              memory: "256Mi"
            limits:
              memory: "512Mi"`,
      },
      { type: 'heading', level: 2, text: 'Upgrades without downtime' },
      {
        type: 'paragraph',
        text: 'Rolling updates only behave when your readiness probes are honest and your PodDisruptionBudgets match reality. If a probe passes before the app can serve traffic, Kubernetes will happily route requests into a black hole.',
      },
      {
        type: 'quote',
        text: 'At scale, boring and predictable beats clever and fragile.',
        cite: 'Alex Morgan',
      },
      {
        type: 'paragraph',
        text: 'The through-line is discipline: explicit resources, honest health checks, and observability you trust. None of it is glamorous, but together they turn a cluster that merely runs into a platform you can rely on.',
      },
    ],
  },
  {
    id: 'react-server-components',
    title: 'React 19 Server Components: The Complete Guide',
    excerpt:
      'Deep dive into React Server Components, how they work under the hood, and how to leverage them for better performance...',
    category: 'Performance',
    categoryIcon: 'fas fa-folder',
    categoryAccent: 'text-cyan-400',
    date: 'Nov 15, 2026',
    readTime: '6 min read',
    gradient: 'from-cyan-500 to-green-500',
    icon: 'fas fa-bolt',
    author: 'Alex Morgan',
    url: '/blog/react-server-components',
    tags: ['React', 'Next.js', 'Performance', 'RSC'],
    content: [
      {
        type: 'paragraph',
        text: 'React Server Components change where your code runs. Instead of shipping everything to the browser, you can render non-interactive UI on the server, send a compact description of the output, and keep the client bundle lean.',
      },
      { type: 'heading', level: 2, text: 'Server vs. client components' },
      {
        type: 'paragraph',
        text: 'Understanding the boundary is the whole game. The rule is simple: components are server components by default, and you opt into the client only where you need interactivity.',
      },
      {
        type: 'list',
        items: [
          'Server Components run only on the server and add zero client JS',
          'Client Components hydrate and can use state, effects, and events',
          'You can nest a Client Component inside a Server Component, never the reverse',
        ],
      },
      { type: 'heading', level: 2, text: 'A practical example' },
      {
        type: 'paragraph',
        text: 'Here the product list is fetched and rendered on the server, while only the interactive button ships to the browser. The database call never touches the client.',
      },
      {
        type: 'code',
        language: 'tsx',
        code: `import { AddToCartButton } from "./add-to-cart-button";

export default async function Products() {
  const products = await db.product.findMany();

  return (
    <ul>
      {products.map((product) => (
        <li key={product.id}>
          {product.name}
          <AddToCartButton id={product.id} />
        </li>
      ))}
    </ul>
  );
}`,
      },
      { type: 'heading', level: 2, text: 'When to reach for a Client Component' },
      {
        type: 'paragraph',
        text: 'Reach for the client boundary deliberately. It is a performance decision, not a default.',
      },
      {
        type: 'list',
        items: [
          'Interactivity: onClick, onChange, and form handling',
          'Browser-only APIs such as localStorage or window',
          'Stateful widgets like dropdowns, modals, and carousels',
        ],
      },
      {
        type: 'quote',
        text: 'Push the client boundary as far down the tree as possible, and keep it as small as you can.',
      },
      { type: 'heading', level: 2, text: 'Measuring the payoff' },
      {
        type: 'paragraph',
        text: 'The benefits show up in your bundle. On a recent project, moving data-heavy lists to Server Components cut the client bundle by nearly 40% and improved time-to-interactive on mid-tier phones. The UI did not change at all — only where the work happened.',
      },
      {
        type: 'paragraph',
        text: 'Server Components are not a silver bullet, but once the boundary clicks, you will reach for them naturally and wonder how you shipped without them.',
      },
    ],
  },
];

export const repos: Repo[] = [
  {
    name: 'react-ai-toolkit',
    description: 'A collection of React hooks and components for building AI-powered interfaces.',
    language: 'JavaScript',
    languageColor: 'bg-yellow-400',
    stars: '428',
    forks: '67',
    url: '#',
    visibility: 'Public',
  },
  {
    name: 'go-microservices',
    description: 'Production-ready microservices template in Go with gRPC, Kafka, and Kubernetes.',
    language: 'Go',
    languageColor: 'bg-cyan-400',
    stars: '312',
    forks: '45',
    url: '#',
    visibility: 'Public',
  },
  {
    name: 'tailwind-dashboard',
    description: 'Beautiful admin dashboard template built with Tailwind CSS and Alpine.js.',
    language: 'TypeScript',
    languageColor: 'bg-blue-400',
    stars: '589',
    forks: '124',
    url: '#',
    visibility: 'Public',
  },
];

function buildContributionGraph(weeks = 52): number[] {
  const cells: number[] = [];
  let seed = 1337;
  const rand = () => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed / 2147483648;
  };
  for (let w = 0; w < weeks; w += 1) {
    for (let d = 0; d < 7; d += 1) {
      const r = rand();
      let level = 0;
      if (r > 0.7) level = 1;
      if (r > 0.85) level = 2;
      if (r > 0.95) level = 3;
      cells.push(level);
    }
  }
  return cells;
}

export const github: GithubStats = {
  handle: 'alexmorgan',
  role: 'Software Engineer',
  repos: '142',
  stars: '2.4k',
  followers: '890',
  contributions: '1,247',
  profileUrl: '#',
  contributionsLastYear: '1,247 contributions in the last year',
  graph: buildContributionGraph(),
};

export const portfolio: PortfolioData = {
  profile,
  skills,
  skillGroups,
  projects,
  experience,
  education,
  certifications,
  blog,
  repos,
  github,
};
