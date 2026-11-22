/**
 * Résumé card content.
 * To enable the download buttons, drop the PDF at public/resume.pdf
 * (it is served from `file`).
 */
export const resume = {
  file: '/resume.pdf',
  downloadName: 'Maria-Desiree-Paran-Resume.pdf',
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
