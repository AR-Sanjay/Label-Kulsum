
import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { Instagram, Menu, MessageCircle, X } from 'lucide-react'
import { siteConfig as c, waLinks } from '../data/siteConfig'
import { Reveal } from './Media'
import CinematicIntro from './CinematicIntro'

const links: [string, string][] = [
  ['/about', 'About'],
  ['/expertise', 'Expertise'],
  ['/services', 'Services'],
  ['/portfolio', 'Portfolio'],
  ['/sustainability', 'Sustainability'],
  ['/contact', 'Contact']
]

export default function Layout() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    const f = () => setSolid(window.scrollY > 40)
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])

  const waContacts = waLinks()
  const dark = pathname === '/' && !solid && !open

  return (
    <>
      <CinematicIntro />

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:z-[100] focus:bg-ivory focus:p-3"
      >
        Skip to content
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          solid || open
            ? 'bg-ivory/95 py-3 text-espresso backdrop-blur'
            : 'py-6 ' + (dark ? 'text-ivory' : 'text-espresso')
        }`}
      >
        <div className="mx-auto flex max-w-[1500px] items-center justify-between px-6 md:px-12">
          <Link
            to="/"
            className="font-serif text-xl tracking-[.3em]"
            aria-label="Label Kulsum home"
          >
            {c.media.logo ? (
              <img
  src={c.media.logo}
  alt="Label Kulsum"
  className="h-10 w-auto max-w-[180px] object-contain"
/>
            ) : (
              'LABEL KULSUM'
            )}
          </Link>

          <nav
            className="hidden items-center gap-8 text-[.7rem] uppercase tracking-[.2em] lg:flex"
            aria-label="Primary"
          >
            {links.map(([to, l]) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'active' : ''}`
                }
              >
                {l}
              </NavLink>
            ))}
          </nav>

          <button
            className="lg:hidden"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label="Toggle menu"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>

        {open && (
          <nav
            className="fade-in flex h-[100dvh] flex-col gap-6 bg-ivory px-6 pt-10 font-serif text-4xl"
            aria-label="Mobile"
          >
            {links.map(([to, l]) => (
              <Link key={to} to={to}>
                {l}
              </Link>
            ))}
          </nav>
        )}
      </header>

      <main id="main" key={pathname} className="page-in">
        <Outlet />
      </main>

      <footer className="bg-espresso px-6 py-20 text-ivory md:px-12">
        <Reveal className="mx-auto grid max-w-[1500px] gap-12 md:grid-cols-3">
          <div>
            <p className="font-serif text-3xl tracking-[.3em]">
              LABEL KULSUM
            </p>
            <p className="mt-3 font-serif italic text-champagne">
              {c.tagline}
            </p>
          </div>

          <nav aria-label="Footer" className="grid gap-2 text-sm">
            {links.map(([to, l]) => (
              <Link key={to} to={to} className="nav-link w-fit">
                {l}
              </Link>
            ))}
          </nav>

          <div className="space-y-3 text-sm">
            <p className="eyebrow">Contact</p>

            {c.email ? (
              <a href={`mailto:${c.email}`} className="block">
                {c.email}
              </a>
            ) : (
              <p className="opacity-60">Email — to be added</p>
            )}

            {waContacts.length > 0 ? (
              <div className="space-y-3">
                {waContacts.map((contact, index) => (
                  <a
                    key={contact.number}
                    href={contact.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex w-fit items-center gap-2 transition hover:text-champagne"
                  >
                    <MessageCircle size={16} />
                    WhatsApp {index + 1} · +{contact.number.slice(0, 2)}{' '}
                    {contact.number.slice(2)}
                  </a>
                ))}
              </div>
            ) : (
              <p className="opacity-60">WhatsApp — to be added</p>
            )}

            {c.instagram ? (
              <a
                href={c.instagram}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2"
              >
                <Instagram size={16} />
                Instagram
              </a>
            ) : (
              <p className="opacity-60">Instagram — to be added</p>
            )}
          </div>
        </Reveal>

        <p className="mx-auto mt-16 max-w-[1500px] border-t border-gold/40 pt-6 text-xs opacity-70">
          © {new Date().getFullYear()} Label Kulsum. All rights reserved.
        </p>
      </footer>

      {waContacts.length > 0 && (
        <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
          {waContacts.map((contact, index) => (
            <a
              key={contact.number}
              href={contact.url}
              target="_blank"
              rel="noreferrer"
              aria-label={`Contact Label Kulsum on WhatsApp ${index + 1}`}
              className="flex items-center gap-2 rounded-full bg-[#176B45] px-4 py-3 text-sm font-medium text-white shadow-lg transition hover:scale-105 hover:bg-[#145C3C]"
            >
              <MessageCircle size={18} />
              WhatsApp {index + 1}
            </a>
          ))}
        </div>
      )}
    </>
  )
}
