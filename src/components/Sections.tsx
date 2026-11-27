import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react'
import { categories, expertise, pathA, pathB, works, Work } from '../data/content'
import { siteConfig as c } from '../data/siteConfig'
import { Media, Reveal } from './Media'

export const Arrow = () => <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />

export function PageHead({ kicker, title, text }: { kicker: string; title: string; text?: string }) {
  return (
    <section className="bg-champagne/40 px-6 pb-20 pt-40 md:px-12"><div className="mx-auto max-w-[1500px]">
      <p className="eyebrow">{kicker}</p><h1 className="mt-4 max-w-4xl text-5xl md:text-8xl">{title}</h1>
      {text && <p className="mt-8 max-w-xl text-lg leading-relaxed">{text}</p>}
    </div></section>
  )
}


export function ExpertiseList() {
  const [on, setOn] = useState(0)

  const expertiseMedia = [
    '/images/embroidery-process-01.webp',
    encodeURI('/images/Soft hues, festive feels 🌙✨Crushed Tissue top paired with a shantoon bottom and lining and a f.webp'),
    '/images/embroidery-process-02.webp',
    encodeURI('/images/Understated hue, intricate artistry 💫Natural crepe top & bottom with resham and cut dana detai.webp')
  ]

  return (
    <div className="mx-auto grid max-w-[1500px] gap-4 md:grid-cols-4">
      {expertise.map((e, i) => (
        <button
          key={e.t}
          onClick={() => setOn(i)}
          onMouseEnter={() => setOn(i)}
          aria-pressed={on === i}
          className="group text-left"
        >
          <div className="overflow-hidden">
            <Media
              src={expertiseMedia[i]}
              label={e.t}
              fit="cover"
              className={`aspect-[3/4] w-full transition-transform duration-700 ${
                on === i ? 'scale-105' : ''
              }`}
            />
          </div>

          <h3 className="mt-4 flex items-center justify-between text-3xl">
            {e.t}
            <Arrow />
          </h3>

          <p
            className={`overflow-hidden text-sm leading-relaxed transition-all duration-500 ${
              on === i
                ? 'mt-2 max-h-32 opacity-100'
                : 'max-h-0 opacity-0'
            }`}
          >
            {e.d}
          </p>
        </button>
      ))}
    </div>
  )
}


export function ServicePaths() {
  const [sel, setSel] = useState<'A' | 'B'>('A')
  const P = ({ id, kicker, title, list, type, img }: { id: 'A' | 'B'; kicker: string; title: string; list: string[]; type: string; img: string }) => {
    const on = sel === id
    return (
      <div onClick={() => setSel(id)} className={`relative overflow-hidden transition-all duration-700 ease-in-out ${on ? 'min-h-[30rem] md:flex-[3]' : 'min-h-[7rem] cursor-pointer md:min-h-[34rem] md:flex-1'}`}>
        <Media src={img} label={`Path ${id} imagery`} className="absolute inset-0 h-full w-full opacity-60" />
        <div className="absolute inset-0 bg-espresso/70" />
        <div className="relative flex h-full flex-col justify-end p-6 text-ivory md:p-10">
          <button onClick={() => setSel(id)} aria-expanded={on} className="eyebrow text-left !text-champagne">{kicker}</button>
          <h3 className="mt-2 text-4xl md:text-5xl">{title}</h3>
          {on && <div className="fade-in"><ul className="mt-5 grid gap-1 text-sm sm:grid-cols-2">{list.map(l => <li key={l}>— {l}</li>)}</ul>
            <Link to={`/contact?type=${encodeURIComponent(type)}`} className="btn btn-light group mt-6">Enquire <Arrow /></Link></div>}
        </div>
      </div>
    )
  }
  return (
    <div className="mx-auto flex max-w-[1500px] flex-col gap-2 md:flex-row">
     <P
  id="A"
  kicker="For individual clients"
  title="Your Piece, Made for You"
  list={pathA}
  type="Customised Outfit"
  img={encodeURI('/images/Soft hues, festive feels 🌙✨Crushed Tissue top paired with a shantoon bottom and lining and a f.webp')}
/>

<P
  id="B"
  kicker="For businesses"
  title="Craft for Your Label"
  list={pathB}
  type="Embroidery Job Work"
  img="/images/embroidery-process-02.webp"
/>
    </div>
  )
}

export function Gallery({ limit }: { limit?: number }) {
  const [cat, setCat] = useState('All')
  const [open, setOpen] = useState<number | null>(null)
  const list = (cat === 'All' ? works : works.filter(w => w.category === cat)).slice(0, limit)
  useEffect(() => {
    if (open === null) return
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null)
      if (e.key === 'ArrowRight') setOpen(o => (o! + 1) % list.length)
      if (e.key === 'ArrowLeft') setOpen(o => (o! - 1 + list.length) % list.length)
    }
    window.addEventListener('keydown', k); document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = '' }
  }, [open, list.length])
  const w: Work | undefined = open !== null ? list[open] : undefined
  return (
    <div className="mx-auto max-w-[1500px]">
      {!limit && <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter portfolio">
        {['All', ...categories].map(k => <button key={k} onClick={() => setCat(k)} aria-pressed={cat === k} className={`border px-4 py-2 text-[.65rem] uppercase tracking-[.2em] transition ${cat === k ? 'bg-espresso text-ivory' : 'hover:border-gold'}`}>{k}</button>)}
      </div>}
      <div key={cat} className="fade-in columns-1 gap-4 sm:columns-2 lg:columns-3">
        {list.map((x, i) => (
          <button key={x.id} onClick={() => setOpen(i)} className="group mb-4 block w-full break-inside-avoid overflow-hidden text-left">
            <div className="overflow-hidden"><Media
  src={x.src}
  kind={x.kind}
  label={x.title}
  className={`w-full transition-transform duration-700 group-hover:scale-105 ${['aspect-[3/4]', 'aspect-square', 'aspect-[4/5]'][i % 3]}`}
/></div>
            <p className="eyebrow mt-3">{x.category}{!x.src && ' · placeholder'}</p><p className="font-serif text-2xl">{x.title}</p>
          </button>
        ))}
      </div>
      {w && (
        <div role="dialog" aria-modal="true" aria-label={w.title} className="fade-in fixed inset-0 z-[90] grid place-items-center bg-espresso/95 p-4 text-ivory" onClick={() => setOpen(null)}>
          <div className="grid max-h-full w-full max-w-5xl gap-6 overflow-auto md:grid-cols-[2fr_1fr]" onClick={e => e.stopPropagation()}>
            <Media src={w.src} kind={w.kind} poster={w.poster} controls label={w.title} className="aspect-[4/5] w-full md:aspect-auto md:min-h-[60vh]" />
            <div className="self-end"><p className="eyebrow">{w.category}</p><h3 className="mt-2 text-4xl">{w.title}</h3><p className="mt-4 text-sm leading-relaxed">{w.desc}</p>{w.details && <p className="mt-3 text-sm opacity-80">{w.details}</p>}</div>
          </div>
          <button autoFocus onClick={() => setOpen(null)} aria-label="Close" className="absolute right-4 top-4 p-2"><X /></button>
          <button onClick={e => { e.stopPropagation(); setOpen((open! - 1 + list.length) % list.length) }} aria-label="Previous" className="absolute left-2 top-1/2 p-2"><ChevronLeft /></button>
          <button onClick={e => { e.stopPropagation(); setOpen((open! + 1) % list.length) }} aria-label="Next" className="absolute right-2 top-1/2 p-2"><ChevronRight /></button>
        </div>
      )}
    </div>
  )
}

export const Block = ({ children, dark, id }: { children: React.ReactNode; dark?: boolean; id?: string }) => (
  <section id={id} className={`px-6 py-24 md:px-12 md:py-36 ${dark ? 'bg-espresso text-ivory' : ''}`}>{children}</section>
)
export { Reveal }
