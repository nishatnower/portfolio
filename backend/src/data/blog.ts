import type { BlogPost } from '../types.js';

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
