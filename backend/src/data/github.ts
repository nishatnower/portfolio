import type { GithubStats, Repo } from '../types.js';

export const repos: Repo[] = [
  {
    name: 'react-ai-toolkit',
    description:
      'A collection of React hooks and components for building AI-powered interfaces.',
    language: 'JavaScript',
    languageColor: 'bg-yellow-400',
    stars: '428',
    forks: '67',
    url: '#',
    visibility: 'Public',
  },
  {
    name: 'go-microservices',
    description:
      'Production-ready microservices template in Go with gRPC, Kafka, and Kubernetes.',
    language: 'Go',
    languageColor: 'bg-cyan-400',
    stars: '312',
    forks: '45',
    url: '#',
    visibility: 'Public',
  },
  {
    name: 'tailwind-dashboard',
    description:
      'Beautiful admin dashboard template built with Tailwind CSS and Alpine.js.',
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
  contributionsLastYear: '1,247 contributions in the last year',
  profileUrl: '#',
  graph: buildContributionGraph(),
  sectionEyebrow: '08. GITHUB',
  sectionTitle: 'My',
  sectionHighlight: 'Open Source',
  sectionSubtitle: 'Contributions and repositories on GitHub',
  activityTitle: 'Contribution Activity',
  profileLabel: 'View Profile',
  reposLabel: 'Repos',
  starsLabel: 'Stars',
  followersLabel: 'Followers',
};
