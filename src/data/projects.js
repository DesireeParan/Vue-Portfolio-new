import imageGather from '@/assets/images/image7.png'
import imagePR from '@/assets/images/image3.png'
import imageNote from '@/assets/images/image5.png'

/** Selected work. Use link: '#' for a private project with no public URL. */
export const projects = [
  {
    title: 'GatherVite — Invite & RSVP',
    description: 'Invite guests with one link and see who is coming on a live dashboard.',
    link: 'https://gather-invite.netlify.app/',
    image: imageGather,
    role: 'Full Stack',
    tools: ['Vue', 'Vite', 'Vue Router', 'CSS', 'Netlify'],
  },
  {
    title: 'Product Listing and Management System',
    description: 'A mini e-commerce app for managing products and inventory.',
    link: 'https://products-listing-using-vuetify-and.vercel.app/',
    image: imagePR,
    role: 'Full Stack',
    tools: ['Vuetify', 'TypeScript', 'FakeStore API', 'CSS', 'Vercel'],
  },
  {
    title: 'NotePad Demo Design',
    description: 'A notepad app with a deliberately pixelated UI.',
    link: 'https://desireeparan.github.io/Notepad_ui/',
    image: imageNote,
    role: 'Frontend',
    tools: ['HTML', 'CSS', 'JQuery'],
  },
]
