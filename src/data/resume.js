/**
 * Résumé card content.
 */
const FILE_URL =
  'https://gv4gw7lnsrfqrrfh.public.blob.vercel-storage.com/resume/Maria%20Desiree%20Paran%20-%20CV%20%281%29.pdf'

export const resume = {
  // Opens in the browser ("Open in new tab")
  file: FILE_URL,
  // Forces a download. The HTML `download` attribute is ignored for files on
  downloadUrl: `${FILE_URL}?download=1`,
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
