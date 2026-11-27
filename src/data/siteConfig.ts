
// SINGLE SOURCE OF TRUTH for LABEL KULSUM business details.
export const siteConfig = {
  brand: 'LABEL KULSUM',
  tagline: 'The Art of Handcrafted Elegance.',
  siteUrl: 'https://www.example.com', // Update when domain is purchased

  // Official WhatsApp contacts (country code included, no + sign)
  whatsapp: '919629141334',
  whatsappSecondary: '919629042443',

  email: 'labelkulsum@gmail.com',
  instagram: 'https://www.instagram.com/label_kulsum/',
  location: '', // Add confirmed business location

  // Media: paths point to files inside /public
  media: {
logo: '/images/label-kulsum-logo.png',
    
    heroPoster: '',

    intro: '',
    craftVideo1: '/videos/craft-01.mp4',
    craftVideo2: '/videos/craft-02.mp4',
    craftImage1: '/images/embroidery-process-01.webp',
    craftImage2: '/images/embroidery-process-02.webp',

    featuredVideo: '/videos/featured-dress.mp4',
    featuredPoster: '',

    pathA: '',
    pathB: '',
    thoughtful: ''
  }
}

// Primary WhatsApp link — preserves existing website compatibility.
export const waLink = (
  msg = 'Hello Label Kulsum, I would like to make an enquiry.'
) =>
  siteConfig.whatsapp
    ? `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(msg)}`
    : ''

// Both WhatsApp contacts.
export const waLinks = (
  msg = 'Hello Label Kulsum, I would like to make an enquiry.'
) => [
  {
    label: 'WhatsApp 1',
    number: siteConfig.whatsapp,
    url: siteConfig.whatsapp
      ? `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(msg)}`
      : ''
  },
  {
    label: 'WhatsApp 2',
    number: siteConfig.whatsappSecondary,
    url: siteConfig.whatsappSecondary
      ? `https://wa.me/${siteConfig.whatsappSecondary}?text=${encodeURIComponent(msg)}`
      : ''
  }
].filter(contact => contact.url)
