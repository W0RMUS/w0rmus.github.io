export interface Project {
  title: string;
  body: string;
  tags: string[];
  /** Repository URL. TODO markers stay until the real link is added. */
  url: string;
  /** Screenshot path (in public/ or imported). Empty shows a plain block. */
  image?: string;
}

export const projectsHeading = "Things I've built.";

export const projects: Project[] = [
  {
    title: 'Agent harness',
    body: 'A harness for running LLM agents: tool calling, context handling and tests that check what the agent actually did.',
    tags: ['Python', 'LLM agents', 'Testing'],
    url: '#' // TODO: GitHub link
  },
  {
    title: 'Stock fundamentals tool',
    body: 'Pulls company financials and turns them into clear fundamentals, ratios and trends for quick, sober analysis.',
    tags: ['Python', 'Data', 'Finance'],
    url: '#' // TODO: GitHub link
  },
  {
    title: 'MCP server',
    body: 'A Model Context Protocol server that gives AI assistants safe, structured access to tools and data.',
    tags: ['MCP', 'TypeScript', 'APIs'],
    url: '#' // TODO: GitHub link
  }
];
