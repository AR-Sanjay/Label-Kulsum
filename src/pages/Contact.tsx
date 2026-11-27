
import { Instagram, Mail, MapPin, MessageCircle } from 'lucide-react'
import { siteConfig as c, waLinks } from '../data/siteConfig'
import EnquiryForm from '../components/EnquiryForm'
import { Block, PageHead } from '../components/Sections'
import { useSeo } from '../lib/seo'

export default function Contact() {
  useSeo(
  'Contact',
  'Enquire about customised outfits, designer collections, embroidery job work, sampling and collaborations.'
)
  const contacts = waLinks()

  const row = (
    Icon: typeof Mail,
    label: string,
    val: string,
    href?: string
  ) => (
    <p className="flex items-center gap-3">
      <Icon size={18} className="shrink-0 text-gold" />
      {href ? (
        <a
          href={href}
          className="nav-link"
          target="_blank"
          rel="noreferrer"
        >
          {label}: {val}
        </a>
      ) : (
        <span>{label}: {val}</span>
      )}
    </p>
  )

  return (
    <>
      <PageHead
        kicker="Contact"
        title="Let's begin a conversation."
      />

      <Block>
        <div className="mx-auto grid max-w-[1500px] gap-16 md:grid-cols-[1fr_2fr]">
          <div className="space-y-4">
            {contacts.map(contact =>
              row(
                MessageCircle,
                contact.label,
                `+${contact.number}`,
                contact.url
              )
            )}

            {row(Mail, 'Email', c.email, `mailto:${c.email}`)}

            {row(Instagram, 'Instagram', '@label_kulsum', c.instagram)}

            {c.location && row(MapPin, 'Location', c.location)}
          </div>

          <EnquiryForm />
        </div>
      </Block>
    </>
  )
}
