// Copy for /contact. Address, phone, email and WhatsApp come from content/shared/company.js.
export const contactPage = {
  eyebrow: 'Armada',
  title: 'Partner with Armada',
  intro:
    'Have a shipment or supply chain inquiry? Our team is ready to assist you with end-to-end logistics, freight, warehousing, and port services.',
  details: {
    heading: 'Contact details',
    address: 'Address',
    phone: 'Phone',
    email: 'Email',
    whatsapp: 'WhatsApp Us',
  },
  form: {
    heading: 'Send us a message',
    name: 'Name',
    company: 'Company',
    email: 'Email',
    phone: 'Phone',
    message: 'Message',
    required: 'required',
    submit: 'Send Message',
    sending: 'Sending…',
    // Shown under the button so visitors know where their details go.
    note: 'Your message goes straight to our team’s inbox through the Web3Forms form service.',
    // Modal shown once Web3Forms has accepted the message. {name} and {email} are replaced with
    // what the visitor typed.
    sentTitle: 'Message sent',
    sent: 'Thank you, {name}. We have received your message, and our team will reply to {email}.',
    close: 'Close',
    // Shown if sending failed (the form keeps what was typed). Followed by the email address,
    // `failedOr`, and the phone number.
    failed:
      'Your message was not sent. Check your internet connection and try again, or reach us at',
    failedOr: 'or',
    // {name} and {company} are replaced with what the visitor typed.
    subject: 'Inquiry from {name}',
    subjectWithCompany: 'Inquiry from {name} ({company})',
  },
}
