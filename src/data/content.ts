export const about = [
  'Label Kulsum is a handcrafted ethnic fashion label specialising in customised women\u2019s ethnic wear, intricate hand embroidery and exclusive designer creations. We bring together traditional craftsmanship and contemporary design aesthetics to create distinctive pieces that reflect elegance, creativity and attention to detail.',
  'Our approach centres on creativity, craftsmanship and individuality. From design concepts and fabric selection to embroidery detailing and finishing, we aim to bring unique ideas to life through skilled handwork.',
  'Our vision is to build meaningful relationships with individual clients, boutiques, designers and fashion brands.'
]
export const craft = 'Craftsmanship is at the heart of Label Kulsum. We value the artistry of skilled karigars and the beauty of intricate handwork. Each motif, embellishment and embroidery detail is developed with care, with attention to quality, creativity and finishing.'
export const sustain = 'We value thoughtful craftsmanship and responsible fabric utilisation, exploring creative ways to make use of leftover materials.'
export const principles = ['Creativity', 'Craftsmanship', 'Individuality']
export const expertise = [
  { t: 'Hand Embroidery', d: 'Intricate handwork developed motif by motif by skilled karigars.' },
  { t: 'Designer Ethnic Wear', d: 'Exclusive handcrafted pieces blending traditional craft with contemporary design.' },
  { t: 'Surface Ornamentation', d: 'Considered embellishment and detailing that gives fabric its character.' },
  { t: 'Sampling & Development', d: 'Embroidery samples, motifs and swatches developed ahead of production.' }
]
export const expertiseDetail = ['Hand embroidery', 'Threadwork', 'Sequin and bead embellishments', 'Traditional and contemporary embroidery', 'Embroidery motifs', 'Surface ornamentation', 'Sampling and swatch development']
export const pathA = ['Custom Ethnic Wear', 'Occasion-Specific Outfits', 'Designer Collections', 'Fabric & Colour Customisation', 'Personalised Embroidery']
export const pathB = ['Bulk Embroidery Job Work', 'Sampling & Swatch Development', 'Custom Embroidery Development', 'Boutique Collaborations', 'Fashion Brand Partnerships']
export const services = [
  { t: 'Custom Orders', d: 'Personalised ethnic wear based on individual requirements.', type: 'Customised Outfit', b: 'For individuals' },
  { t: 'Designer Collections', d: 'Exclusive handcrafted designer pieces and limited-edition creations.', type: 'Designer Collection', b: 'For individuals' },
  { t: 'Embroidery Job Work', d: 'Professional hand embroidery services for boutiques and fashion brands.', type: 'Embroidery Job Work', b: 'For businesses' },
  { t: 'Sampling', d: 'Development of embroidery samples, motifs and swatches.', type: 'Sampling', b: 'For businesses' },
  { t: 'Bulk Orders', d: 'Handcrafted embroidery and production work for business requirements.', type: 'Bulk Order', b: 'For businesses' },
  { t: 'Collaborations', d: 'Working with designers, boutiques and clothing brands.', type: 'Business Collaboration', b: 'For businesses' }
]
export const enquiryTypes = ['Customised Outfit', 'Designer Collection', 'Embroidery Job Work', 'Sampling', 'Bulk Order', 'Business Collaboration', 'Other']
export const categories = ['Hand Embroidery Designs', 'Designer Ethnic Wear', 'Customised Collections', 'Embroidery Motifs & Patterns', 'Sample Swatches', 'Fabric & Surface Ornamentation', 'Completed Client Projects', 'Work in Progress']
export type Work = { id: string; title: string; category: string; kind: 'image' | 'video'; src: string; poster?: string; desc: string; details?: string }
// ADD REAL PROJECTS HERE. src '' => labelled placeholder. Add `details` only for confirmed fabric/technique info.


export const works: Work[] = [
  {
    id: 'p1',
    title: 'Soft Hues, Festive Feels',
    category: 'Designer Ethnic Wear',
    kind: 'image',
    src: encodeURI('/images/Soft hues, festive feels 🌙✨Crushed Tissue top paired with a shantoon bottom and lining and a f.webp'),
    desc: 'A crushed tissue ensemble paired with a shantoon bottom and lining.'
  },
  {
    id: 'p2',
    title: 'Understated Hue, Intricate Artistry',
    category: 'Designer Ethnic Wear',
    kind: 'image',
    src: encodeURI('/images/Understated hue, intricate artistry 💫Natural crepe top & bottom with resham and cut dana detai.webp'),
    desc: 'A natural crepe ensemble featuring resham and cut dana detailing.'
  },
  {
    id: 'p3',
    title: 'An Elegant Pick for Special Occasions',
    category: 'Designer Ethnic Wear',
    kind: 'video',
    src: encodeURI('/videos/An elegant pick for special occasions 💫Modal silk top with shantoon bottom, finished with a flo.mp4'),
    desc: 'A modal silk outfit paired with a shantoon bottom.'
  },
  {
    id: 'p4',
    title: 'New Styles, Beautiful Designs',
    category: 'Customised Collections',
    kind: 'video',
    src: encodeURI('/videos/New styles, beautiful designs and gorgeous fabrics await ! 🌸✨Ready to stitch available @label_k.mp4'),
    desc: 'A showcase of styles, designs and fabrics available from Label Kulsum.'
  },
  {
    id: 'p5',
    title: 'Tissue Silk in Elegance',
    category: 'Designer Ethnic Wear',
    kind: 'video',
    src: encodeURI('/videos/Tissue silk draped in elegance with intricate embroidery that speaks luxury ✨🤍Tissue silk paire.mp4'),
    desc: 'A tissue silk creation featuring intricate embroidery.'
  },
  {
    id: 'p6',
    title: 'Resham & Cut Dana Details',
    category: 'Designer Ethnic Wear',
    kind: 'video',
    src: encodeURI('/videos/Understated hue, intricate artistry 💫Natural crepe top & bottom with resham and cut dana detail.mp4'),
    desc: 'A closer look at the natural crepe creation and its resham and cut dana detailing.'
  },
  {
    id: 'p7',
    title: 'Intricate Hand Embroidery',
    category: 'Work in Progress',
    kind: 'image',
    src: '/images/embroidery-process-01.webp',
    desc: 'A glimpse into the detailed hand embroidery and craftsmanship behind Label Kulsum creations.'
  },
  {
    id: 'p8',
    title: 'The Art of Embellishment',
    category: 'Work in Progress',
    kind: 'image',
    src: '/images/embroidery-process-02.webp',
    desc: 'An insight into the careful detailing and artistry of handcrafted embroidery.'
  },
  {
    id: 'p9',
    title: 'A Featured Creation',
    category: 'Designer Ethnic Wear',
    kind: 'video',
    src: '/videos/featured-dress.mp4',
    desc: 'Discover a handcrafted Label Kulsum creation.'
  }
]
