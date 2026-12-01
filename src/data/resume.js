/**
 * Résumé card content.
 *
 * The file served here is a REDACTED copy (no phone number or home address).
 * The full version is sent on request — see useResumeRequest.js.
 * Hosted on Vercel Blob (resume/ folder).
 */
const FILE_URL =
  'https://gv4gw7lnsrfqrrfh.public.blob.vercel-storage.com/resume/Maria-Desiree-Paran%20-%20CV%20-%20public.pdf'

export const resume = {
  // Redacted copy, opens in the browser
  file: FILE_URL,
  updated: 'November 2026',
  includes: ['Experience', 'Education', 'Skills', 'Projects'],
  highlights: [
    { label: 'Focus', icon: 'mdi-code-braces', value: 'Software engineering' },
    {
      label: 'Core stack',
      icon: 'mdi-layers-outline',
      tags: ['Vue', 'Vuetify', 'Laravel', 'TypeScript'],
    },
    { label: 'Based in', icon: 'mdi-map-marker-outline', value: 'Philippines' },
    {
      label: 'Open to',
      icon: 'mdi-briefcase-outline',
      value: 'Full-time roles & freelance',
      status: true,
    },
  ],
}
