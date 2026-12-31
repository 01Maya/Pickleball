export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Membership', href: '#plans' },
  { label: 'Location', href: '#location' },
  { label: 'Contact', href: '#contact' },
]

export const hours = { timing: '6:00 AM – 10:00 PM' }

export const contact = {
  address: ['Riverside Sports Complex,', 'Ahmedabad, Gujarat'],
  phone: '+91 98766 43210',
  tel: '+919876643210',
  email: 'hello@pickleclub.in',
  directions: 'https://www.google.com/maps/search/?api=1&query=Riverside+Sports+Complex+Ahmedabad',
}

/** Opens a WhatsApp chat with the club and a ready-typed message. Uses the phone number above. */
export const whatsappLink = (message: string) =>
  `https://wa.me/${contact.tel.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`

export const trialHref = whatsappLink("Hi PickleClub! I'd like to book a trial session.")

export const plans = [
  {
    name: 'Day Pass',
    price: 600,
    note: 'Court access for casual play.',
    days: 'Monday – Friday',
    featured: false,
  },
  {
    name: 'Membership',
    price: 800,
    note: 'Best for regular players.',
    days: 'Saturday – Sunday',
    featured: true,
  },
  {
    name: 'Group Play',
    price: 1200,
    note: 'Up to 6 players per court.',
    days: 'Monday – Sunday',
    featured: false,
  },
]

/**
 * Add your profile URLs here. Icons only appear for entries with an `href`,
 * so the footer never shows a link that goes nowhere.
 */
export const socials: {
  label: string
  href: string
  icon: 'instagram' | 'youtube' | 'facebook'
}[] = [
  { label: 'Instagram', href: '', icon: 'instagram' },
  { label: 'YouTube', href: '', icon: 'youtube' },
  { label: 'Facebook', href: '', icon: 'facebook' },
]
