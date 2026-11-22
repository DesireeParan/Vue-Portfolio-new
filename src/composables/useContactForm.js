/**
 * Contact form state and submission via EmailJS.
 *
 * `status` is null when idle, otherwise { ok, text } for the toast.
 */
import { ref } from 'vue'
import emailjs from '@emailjs/browser'

// EmailJS identifiers (emailjs.com). The public key is safe to ship in browser code.
const EMAILJS = {
  serviceId: 'service_i0u1q5c',
  templateId: 'template_xfpxatb',
  publicKey: 'bdkIYKUmFIsO2igyS',
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const emptyForm = () => ({ subject: '', name: '', email: '', message: '' })

export function useContactForm() {
  const form = ref(emptyForm())
  const sending = ref(false)
  const status = ref(null)

  const fail = (text) => { status.value = { ok: false, text } }

  async function submit() {
    const { subject, name, email, message } = form.value
    if (!subject || !name || !email || !message) return fail('Please fill in all fields.')
    if (!EMAIL_PATTERN.test(email)) return fail('Please enter a valid email address.')

    sending.value = true
    status.value = null
    try {
      await emailjs.send(
        EMAILJS.serviceId,
        EMAILJS.templateId,
        { subject, from_name: name, from_email: email, message },
        EMAILJS.publicKey
      )
      status.value = { ok: true, text: 'Message sent successfully!' }
      form.value = emptyForm()
    } catch {
      fail('Failed to send message. Please try again later.')
    } finally {
      sending.value = false
    }
  }

  return { form, sending, status, submit }
}
