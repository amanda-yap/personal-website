// Project cards on the home page, in the order shown.
export type Project = {
    name: string;
    /** Shorter label for the folder tab, if the name is long. */
    tab?: string;
    summary?: string;
    /** Shown as tags. */
    stack?: string[];
    live?: string;
    repo?: string;
};

export const projects: Project[] = [
    {
        name: 'CourtSafe AI',
        tab: 'CourtSafe',
        summary: "An AI-powered web app that turns a legal matter's documents into a timeline of events. Led a team of 6.",
        stack: ['Next.js', 'FastAPI', 'PostgreSQL', 'Amazon Bedrock'],
    },
    {
        name: 'Linux User Group Website',
        tab: 'LUG',
        summary: "LUG @ UoA's website, where club executives manage members, blog posts, and emails. Led a team of 11 as Project Manager.",
        stack: ['Next.js', 'PostgreSQL', 'Prisma'],
        repo: 'https://github.com/UoaWDCC/lug',
    },
    {
        name: 'Probe',
        summary: 'An AI agent that tests websites in a real browser and reports the bugs it finds.',
        stack: ['TypeScript', 'Playwright', 'OpenAI', 'React'],
        repo: 'https://github.com/amanda-yap/ai-app-tester',
    }
];
