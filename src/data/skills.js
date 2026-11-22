import { supabase, figma, vercel, netlify, claude, githubcopilot } from '@/assets/js/brandIcons.js'

/**
 * Skills shown in the Skills section, grouped by category.
 * `icon` is either an mdi-* name or an 'svg:<path>' brand glyph.
 */
export const skillGroups = [
  {
    group: 'Languages',
    description: 'What everything else is written in.',
    skills: [
      { name: 'HTML', icon: 'mdi-language-html5', desc: 'Semantic markup, from the Notepad demo to this site.' },
      { name: 'CSS', icon: 'mdi-language-css3', desc: 'Hand-written layouts, theming and motion.' },
      { name: 'JavaScript', icon: 'mdi-language-javascript', desc: 'Interactivity, state and API calls across every project.' },
      { name: 'TypeScript', icon: 'mdi-language-typescript', desc: 'Types for the Product Listing app and its live API data.' },
    ]
  },
  {
    group: 'Frontend',
    description: 'Building interfaces people actually enjoy using.',
    skills: [
      { name: 'Vue.js', icon: 'mdi-vuejs', desc: 'My framework of choice — this portfolio and GatherVite run on it.' },
      { name: 'Vuetify', icon: 'mdi-vuetify', desc: 'Material components for fast, consistent Vue interfaces.' },
      { name: 'Tailwind CSS', icon: 'mdi-tailwind', desc: 'Utility-first styling for quick, tidy UI work.' },
      { name: 'Bootstrap', icon: 'mdi-bootstrap', desc: 'Responsive grid and components when speed matters.' },
    ]
  },
  {
    group: 'Backend & Data',
    description: 'Servers, APIs and where the data lives.',
    skills: [
      { name: 'Laravel', icon: 'mdi-laravel', desc: 'PHP framework for routing, auth and database-backed apps.' },
      { name: 'REST APIs', icon: 'mdi-api', desc: 'Designing and consuming JSON endpoints.' },
      { name: 'Supabase', icon: supabase, desc: 'Hosted Postgres with auth, storage and instant APIs.' },
    ]
  },
  {
    group: 'Deploy & Tooling',
    description: 'Shipping the work and keeping the workflow smooth.',
    skills: [
      { name: 'Git', icon: 'mdi-git', desc: 'Version control and branch-based workflow.' },
      { name: 'VS Code', icon: 'mdi-microsoft-visual-studio-code', desc: 'Daily editor for writing and debugging code.' },
      { name: 'Figma', icon: figma, desc: 'Layouts and UI mockups before any code.' },
      { name: 'Vercel', icon: vercel, desc: 'Zero-config hosting with serverless functions.' },
      { name: 'Netlify', icon: netlify, desc: 'Continuous deployment straight from Git.' },
      { name: 'Orca', icon: 'mdi-server-network', desc: 'Remote access to server VMs.' },
    ]
  },
  {
    group: 'AI & Workflow',
    description: 'AI assistants I use to move faster without losing the thread.',
    skills: [
      { name: 'Claude', icon: claude, desc: 'Writing, reviewing and reasoning about code.' },
      { name: 'GitHub Copilot', icon: githubcopilot, desc: 'In-editor completion for everyday coding.' },
      { name: 'OpenCode', icon: 'mdi-console-line', desc: 'Terminal client for running AI coding agents.' },
    ]
  }
]
