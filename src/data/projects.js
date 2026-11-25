import imageGather from '@/assets/images/image7.png'
import imagePR from '@/assets/images/image3.png'
import imageNote from '@/assets/images/image5.png'
import imageShop from '@/assets/images/image8.png'

/**
 * Selected work. Use link: '#' for a private project with no public URL.
 *
 * `image` is the fallback thumbnail, shown until the live preview loads and
 * kept as the permanent visual if the preview can't render. `live` is the URL
 * embedded in the card's preview frame — set it to null to opt a project out
 * of live previews and always show the static image instead.
 */
export const projects = [
  {
    title: 'GatherVite — Invite & RSVP',
    description: 'Invite guests with one link and see who is coming on a live dashboard.',
    link: 'https://gather-invite.netlify.app/',
    live: 'https://gather-invite.netlify.app/',
    image: imageGather,
    role: 'Full Stack',
    tools: ['Vue', 'Vite', 'Vue Router', 'CSS', 'Netlify'],
  },
  {
    title: 'Product Listing and Management System',
    description: 'A mini e-commerce app for managing products and inventory.',
    link: 'https://products-listing-using-vuetify-and.vercel.app/',
    live: 'https://products-listing-using-vuetify-and.vercel.app/',
    image: imagePR,
    role: 'Full Stack',
    tools: ['Vuetify', 'TypeScript', 'FakeStore API', 'CSS', 'Vercel'],
  },
  {
    title: 'NotePad Demo Design',
    description: 'A notepad app with a deliberately pixelated UI.',
    link: 'https://desireeparan.github.io/Notepad_ui/',
    live: 'https://desireeparan.github.io/Notepad_ui/',
    image: imageNote,
    role: 'Frontend',
    tools: ['HTML', 'CSS', 'JQuery'],
  },
  {
    title: 'VERRA — Online Skincare Shop',
    description: 'A WordPress online store for skincare products, built with WooCommerce and Unsplash imagery.',
    link: 'https://dexydev.gt.tc/shop/',
    live: null, // host's cookie check blocks embedding in an iframe; use the screenshot
    image: imageShop,
    role: 'Full Stack',
    tools: ['WordPress', 'WooCommerce', 'PHP', 'Unsplash'],
  },
]
