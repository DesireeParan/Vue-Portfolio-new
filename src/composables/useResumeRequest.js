/**
 * "Request the full résumé" form: the public résumé is redacted, so recruiters
 * ask for the complete version. Sends through the same EmailJS template as the
 * contact form, with a fixed subject.
 *
 * `status` is null when idle, otherwise { ok, text } for the toast.
 * `website` is a honeypot: hidden from people, filled in by bots.
 */
import { ref, computed } from 'vue'
import emailjs from '@emailjs/browser'
import { EMAILJS, EMAIL_PATTERN } from './useContactForm.js'

// Max length of the free-text request, so one email stays a reasonable size.
const NOTE_MAX = 500

const emptyForm =() => ({ name: '', email: '', company: '', note: '', website: '' })

export function useResumeRequest() {
  const form = ref(emptyForm())
  const open = ref(false)
  const sending = ref(false)
  const status = ref(null)

  const fail = (text) => { status.value = { ok: false, text } }

  // The send button stays disabled until every field has an entry.
  const canSubmit = computed(() => {
    const { name, email, company } = form.value
    return [name, email, company].every((v) => v.trim())
  })

  async function submit() {
    const { name, email, company, note, website } = form.value
    if (!canSubmit.value) return fail('Please fill in all fields.')
    if (!EMAIL_PATTERN.test(email)) return fail('Please enter a valid email address.')

    // Honeypot tripped: pretend it worked, send nothing.
    if (website) {
      open.value = false
      form.value = emptyForm()
      return
    }

    sending.value = true
    status.value = null
    try {
      await emailjs.send(
        EMAILJS.serviceId,
        EMAILJS.templateId,
        {
          subject: 'Résumé request',
          from_name: name,
          from_email: email,
          message:
            `${name} (${company}) requested the full résumé.\nReply to: ${email}` +
            (note.trim() ? `\n\nTheir request:\n${note.trim().slice(0, NOTE_MAX)}` : ''),
        },
        EMAILJS.publicKey
      )
      status.value = { ok: true, text: "Request sent — I'll email you the full résumé soon." }
      open.value = false
      form.value = emptyForm()
    } catch {
      fail('Failed to send request. Please try again later.')
    } finally {
      sending.value = false
    }
  }

  return { form, open, sending, status, canSubmit, submit, NOTE_MAX }
}
