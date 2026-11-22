// Global JavaScript moved from Main.vue
import { ref } from 'vue'
import emailjs from '@emailjs/browser'
import imagePR from '@/assets/images/image3.png'
import imageNote from '@/assets/images/image5.png'
import imageGather from '@/assets/images/image7.png'


export const projects = [
  {
    title: 'GatherVite — Invite & RSVP',
    description: 'An event invitation tool built around a single question. You create an event, share one link, and guests answer whether they are available — replies land on a live dashboard with a breakdown of who is coming.',
    link: 'https://gather-invite.netlify.app/',
    image: imageGather,
    role: 'Full Stack',
    tools: ['Vue', 'Vite', 'Vue Router', 'CSS', 'Netlify'],
    subtitle: 'Personal Project',
  },
  {
    title: 'Product Listing and Management System',
    description: 'A mini e-commerce platform for managing product listings and inventory, built with a typed Vue stack against a live product API.',
    link: 'https://products-listing-using-vuetify-and.vercel.app/',
    image: imagePR,
    role: 'Full Stack',
    tools: ['Vuetify', 'TypeScript', 'FakeStore API', 'CSS', 'Vercel'],
    subtitle: 'Personal Project',
  },
  {
    title: 'NotePad Demo Design',
    description: 'A notepad application designed to showcase a simple, deliberately pixelated UI — an exercise in carrying a visual concept through every interaction.',
    link: 'https://desireeparan.github.io/Notepad_ui/',
    image: imageNote,
    role: 'Frontend',
    tools: ['HTML', 'CSS', 'JQuery'],
    subtitle: 'Personal Mini Project',
  },
]

export const skills = [
  { name: 'JavaScript', icon: 'mdi-language-javascript' },
  { name: 'Vue.js', icon: 'mdi-vuejs' },
  { name: 'Node.js', icon: 'mdi-nodejs' },
  { name: 'HTML', icon: 'mdi-language-html5' },
  { name: 'CSS', icon: 'mdi-language-css3' },
  { name: 'Vuetify', icon: 'mdi-vuetify' },
  { name: 'REST APIs', icon: 'mdi-api' },
  { name: 'Git', icon: 'mdi-git' },
  { name: 'Bootstrap', icon: 'mdi-bootstrap' },
  { name: 'Laravel', icon: 'mdi-laravel' },
  { name: 'TypeScript', icon: 'mdi-language-typescript' },
]

export const skillGroups = [
  {
    group: 'Frontend',
    description: 'Technologies for building user interfaces and client-side applications.',
    skills: [
      { name: 'JavaScript', icon: 'mdi-language-javascript', desc: 'Core scripting language for web development.' },
      { name: 'Vue.js', icon: 'mdi-vuejs', desc: 'Progressive JavaScript framework for building UIs.' },
      { name: 'HTML', icon: 'mdi-language-html5', desc: 'Markup language for web pages.' },
      { name: 'Tailwind CSS', icon: 'mdi-tailwind', desc: 'Utility-first CSS framework for rapid UI development.' },
      { name: 'Vuetify', icon: 'mdi-vuetify', desc: 'Material Design component framework for Vue.' },
      { name: 'Bootstrap', icon: 'mdi-bootstrap', desc: 'Popular CSS framework for responsive design.' },
    ]
  },
  {
    group: 'Backend',
    description: 'Technologies for server-side development and APIs.',
    skills: [
      { name: 'Laravel', icon: 'mdi-laravel', desc: 'PHP framework for web applications.' },
      { name: 'REST APIs', icon: 'mdi-api', desc: 'Architectural style for designing networked applications.' },
      { name: 'Supabase', icon: 'mdi-database-outline', desc: 'Hosted Postgres with auth, storage and instant APIs.' },
    ]
  },
  {
    group: 'Tools & Others',
    description: 'Development tools and additional technologies.',
    skills: [
      { name: 'Git', icon: 'mdi-git', desc: 'Version control system for tracking code changes.' },
      { name: 'TypeScript', icon: 'mdi-language-typescript', desc: 'Typed superset of JavaScript.' },
      { name: 'Vercel', icon: 'mdi-cloud-outline', desc: 'Cloud platform for static sites and serverless functions.' },
      { name: 'VS Code', icon: 'mdi-microsoft-visual-studio-code', desc: 'Popular code editor for web and cloud development.' },
      // Figma isn't in @mdi/font, so this is the Simple Icons (CC0) path
      { name: 'Figma', icon: 'svg:M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-3.117V7.51zm0 1.471H8.148c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.02 3.019 3.02h3.117V1.471H8.148zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98zM8.148 8.981c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h3.117V8.981H8.148zM8.172 24c-2.489 0-4.515-2.014-4.515-4.49s2.014-4.49 4.49-4.49h4.588v4.441c0 2.503-2.047 4.539-4.563 4.539zm-.024-7.51a3.023 3.023 0 0 0-3.019 3.019c0 1.665 1.365 3.019 3.044 3.019 1.705 0 3.093-1.376 3.093-3.068v-2.97H8.148zm7.704 0h-.098c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h.098c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.49-4.49 4.49zm-.097-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h.098c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-.098z', desc: 'Collaborative interface design tool for UI/UX.' },
      { name: 'Netlify', icon: 'mdi-rocket-launch-outline', desc: 'Hosting and continuous deployment for web apps.' },
      { name: 'Orca', icon: 'mdi-server-network', desc: 'Remote access tool for connecting to server VMs.' },
    ]
  },
  {
    group: 'AI & Workflow',
    description: 'AI assistants I use to move faster without losing the thread.',
    skills: [
      { name: 'Claude', icon: 'mdi-creation', desc: 'AI assistant for writing, reviewing and reasoning about code.' },
      { name: 'GitHub Copilot', icon: 'mdi-robot-outline', desc: 'In-editor AI completion for everyday coding.' },
      { name: 'OpenCode', icon: 'mdi-console-line', desc: 'Open-source terminal client for running AI coding agents.' },
    ]
  }
]

// NavBar items
export const navItems = [
  { title: 'Work', to: '#projects' },
  { title: 'Skills', to: '#skills' },
  { title: 'Resume', to: '#resume' },
  { title: 'Contact', to: '#contact' },
]

// Resume / CV
// Drop your PDF at public/resume.pdf and it is served from this path.
export const resume = {
  file: '/resume.pdf',
  downloadName: 'Maria-Desiree-Paran-Resume.pdf',
  updated: 'November 2026',
  highlights: [
    { label: 'Focus', value: 'Software engineering' },
    { label: 'Core stack', value: 'Vue, Vuetify, Laravel, TypeScript' },
    { label: 'Based in', value: 'Philippines' },
    { label: 'Open to', value: 'Full-time roles & freelance' },
  ],
}

// AppFooter items
export const footerItems = [
  {
    title: 'GitHub',
    icon: 'mdi-github',
    href: 'https://github.com/DesireeParan',
  },
  {
    title: 'LinkedIn',
    icon: 'mdi-linkedin',
    href: 'https://linkedin.com/in/maria-desiree-paran',
  },
  {
    title: 'Email',
    icon: 'mdi-email-outline',
    href: 'mailto:paranmariadesiree1@gmail.com',
  },
]

export const contactForm = ref({ subject: '', name: '', email: '', message: '' })
export const sending = ref(false)
export const sendStatus = ref('')

export function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email)
}

export async function submitMessage() {
  if (!contactForm.value.name || !contactForm.value.email || !contactForm.value.message || !contactForm.value.subject) {
    sendStatus.value = 'Please fill in all fields.'
    return
  }
  if (!validateEmail(contactForm.value.email)) {
    sendStatus.value = 'Please enter a valid email address.'
    return
  }
  sending.value = true
  sendStatus.value = ''
  try {
    await emailjs.send(
      'service_ot2fnkf',
      'template_xfpxatb',
      {
        subject: contactForm.value.subject,
        from_name: contactForm.value.name,
        from_email: contactForm.value.email,
        message: contactForm.value.message
      },
      'bdkIYKUmFIsO2igyS'
    )
    sendStatus.value = 'Message sent successfully!'
    contactForm.value = { subject: '', name: '', email: '', message: '' }
  } catch (error) {
    sendStatus.value = 'Failed to send message. Please try again later.'
  } finally {
    sending.value = false
  }
}
