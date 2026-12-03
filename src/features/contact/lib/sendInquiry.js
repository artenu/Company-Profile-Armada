import { company } from '@/content'

// The site has no backend of its own (PROJECT_CONTEXT §1), so the contact form posts to
// Web3Forms (web3forms.com), which emails each message to the address the access key was
// created for: admin@armada.co.id (approved by the client on 2026-11-23). The key is meant to be
// public: it can only send to that one address. Free plan: about 250 messages a month.
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit'
const WEB3FORMS_ACCESS_KEY = 'e95c788f-c174-474b-936b-efba514a3924'

// Sends the contact form. `values`: { name, company, email, phone, message, botcheck };
// `labels`: content/<locale>/contactPage.js → form (for the subject line).
// Resolves when the message was accepted; throws otherwise (offline, quota reached, rejected).
export async function sendInquiry(values, labels) {
  // Honeypot: the hidden `botcheck` box is only ever ticked by bots. Pretend it worked.
  if (values.botcheck) return

  const name = values.name.trim()
  const organisation = values.company?.trim()
  // Replacer functions, not strings: with a string, "$&" or "$1" typed in a name would be read as
  // a replacement pattern instead of text.
  const subject = (organisation ? labels.subjectWithCompany : labels.subject)
    .replace('{name}', () => name)
    .replace('{company}', () => organisation)

  const response = await fetch(WEB3FORMS_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: WEB3FORMS_ACCESS_KEY,
      subject,
      from_name: `Website ${company.name}`,
      // Replying to the notification email answers the visitor directly.
      replyto: values.email.trim(),
      name,
      company: organisation || '-',
      email: values.email.trim(),
      phone: values.phone?.trim() || '-',
      message: values.message.trim(),
    }),
  })

  const result = await response.json().catch(() => ({}))
  if (!response.ok || !result.success) {
    throw new Error(result.message || `Web3Forms responded with ${response.status}`)
  }
}
