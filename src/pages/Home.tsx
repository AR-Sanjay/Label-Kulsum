
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { about, craft, principles, sustain } from '../data/content'
import { siteConfig as c } from '../data/siteConfig'
import { Media, Reveal } from '../components/Media'
import { Arrow, Block, ExpertiseList, Gallery, ServicePaths } from '../components/Sections'
import EnquiryForm from '../components/EnquiryForm'
import { useSeo } from '../lib/seo'

const craftSlides = [
  {
    type: 'video' as const,
    src: c.media.craftVideo1,
    label: 'Embroidery film',
    title: 'The Art of Embroidery',
    description: 'A closer look at the craftsmanship behind every creation.'
  },
  {
    type: 'video' as const,
    src: c.media.craftVideo2,
    label: 'Embroidery craftsmanship film',
    title: 'Crafted with Care',
    description: 'Discover the details that bring each design to life.'
  },
  {
    type: 'image' as const,
    src: c.media.craftImage1,
    label: 'Artisan embroidering with a needle',
    title: 'Every Stitch Matters',
    description: 'A glimpse into the intricate world of handcrafted artistry.'
  },
  {
    type: 'image' as const,
    src: c.media.craftImage2,
    label: 'Embroidery work photograph',
    title: 'Beauty in the Details',
    description: 'An appreciation of detail, patience and creative expression.'
  }
]

function CraftCarousel() {
  const [active, setActive] = useState(0)
  const touchStart = useRef<number | null>(null)

  const next = () => {
    setActive(current => (current + 1) % craftSlides.length)
  }

  const previous = () => {
    setActive(current => (current - 1 + craftSlides.length) % craftSlides.length)
  }

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStart.current = event.touches[0].clientX
  }

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (touchStart.current === null) return

    const difference = touchStart.current - event.changedTouches[0].clientX

    if (Math.abs(difference) > 45) {
      if (difference > 0) next()
      else previous()
    }

    touchStart.current = null
  }

  const slide = craftSlides[active]

  return (
    <div className="mt-12">
      <div
        className="relative overflow-hidden"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          key={active}
          className="grid overflow-hidden bg-[#211914] md:grid-cols-[1.55fr_0.75fr]"
        >
          <div className="relative min-h-[280px] overflow-hidden bg-black md:min-h-[560px]">
            <Media
              src={slide.src}
              kind={slide.type}
              controls={slide.type === 'video'}
              label={slide.label}
              className="h-full min-h-[280px] w-full md:min-h-[560px]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
          </div>

          <div className="flex flex-col justify-between px-7 py-9 text-ivory sm:px-10 sm:py-12 md:px-12 md:py-16">
            <div>
              <p className="eyebrow text-champagne">Inside the craft</p>

              <h3 className="mt-6 font-serif text-4xl leading-tight sm:text-5xl md:text-6xl">
                {slide.title}
              </h3>

              <p className="mt-6 max-w-sm text-sm leading-7 text-ivory/70 md:text-base">
                {slide.description}
              </p>
            </div>

            <div className="mt-12">
              <p className="text-xs uppercase tracking-[.25em] text-champagne">
                {String(active + 1).padStart(2, '0')}
                <span className="mx-3 text-ivory/30">/</span>
                {String(craftSlides.length).padStart(2, '0')}
              </p>

              <div className="mt-4 flex gap-2">
                {craftSlides.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setActive(index)}
                    aria-label={`Go to craft slide ${index + 1}`}
                    aria-current={active === index ? 'true' : undefined}
                    className={`h-[3px] flex-1 transition-all duration-500 ${
                      active === index
                        ? 'bg-champagne'
                        : 'bg-ivory/20 hover:bg-ivory/50'
                    }`}
                  />
                ))}
              </div>

              <div className="mt-7 flex items-center gap-3">
                <button
                  type="button"
                  onClick={previous}
                  aria-label="Previous craft slide"
                  className="grid h-12 w-12 place-items-center rounded-full border border-ivory/30 transition hover:border-champagne hover:text-champagne"
                >
                  <ChevronLeft size={20} />
                </button>

                <button
                  type="button"
                  onClick={next}
                  aria-label="Next craft slide"
                  className="grid h-12 w-12 place-items-center rounded-full border border-ivory/30 transition hover:border-champagne hover:text-champagne"
                >
                  <ChevronRight size={20} />
                </button>

                <span className="ml-2 text-[.65rem] uppercase tracking-[.2em] text-ivory/50">
                  Explore the craft
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <p className="mt-4 text-center text-[.65rem] uppercase tracking-[.2em] text-ivory/40 md:hidden">
        Swipe to explore
      </p>
    </div>
  )
}

export default function Home() {
  useSeo(
  'The Art of Handcrafted Elegance',
  "Handcrafted ethnic fashion, customised women's wear and embroidery services for individuals and businesses."
)

  const hero = useRef<HTMLElement>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      gsap.from('.h-in', {
        y: 50,
        opacity: 0,
        duration: 1.2,
        stagger: 0.25,
        ease: 'power3.out',
        delay: 0.2
      })
    }, hero)

    return () => ctx.revert()
  }, [])

  return (
    <>
      <section
        ref={hero}
        className="relative isolate flex min-h-screen min-h-[100svh] items-end overflow-hidden bg-black text-ivory"
      >
        <video
          src="/videos/hero-montage-optimized.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          className="absolute inset-0 z-0 h-full w-full scale-110 object-cover opacity-60 blur-2xl"
        />

        <video
          src="/videos/hero-montage-optimized.mp4"
          poster={c.media.heroPoster || undefined}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          className="absolute inset-0 z-[1] h-full w-full object-cover md:object-contain"
        />

        <div className="absolute inset-0 z-10 bg-black/20" />
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/80 via-black/15 to-black/30" />

        <div className="relative z-20 mx-auto w-full max-w-[1500px] px-6 pb-24 pt-32 md:px-12 md:pb-28">
          <h1 className="h-in text-5xl font-medium tracking-[.12em] sm:text-6xl md:text-[9rem]">
            LABEL KULSUM
          </h1>

          <p className="h-in mt-4 font-serif text-xl italic text-champagne sm:text-2xl md:text-4xl">
            The Art of Handcrafted Elegance.
          </p>

          <p className="h-in mt-4 max-w-md text-sm leading-relaxed text-white/90 md:text-base">
            Where traditional artistry meets contemporary design.
          </p>

          <div className="h-in mt-8 flex flex-wrap gap-4">
            <Link to="/expertise" className="btn btn-light group">
              Explore our craft <Arrow />
            </Link>

            <Link to="/about" className="btn btn-light">
              Discover the brand
            </Link>
          </div>
        </div>

        <div className="absolute bottom-6 left-1/2 z-20 hidden h-14 w-px bg-white/40 md:block">
          <div className="scroll-line h-full w-full bg-white" />
        </div>
      </section>

      <Block>
        <div className="mx-auto grid max-w-[1500px] items-center gap-12 md:grid-cols-2">
          <Reveal className="relative">
            <Media
              src="/videos/about.mp4"
kind="video"
controls
              label="Brand introduction imagery"
              className="aspect-[4/5] w-full"
            />
            <div className="absolute -bottom-6 -right-4 hidden h-40 w-40 border border-gold md:block" />
          </Reveal>

          <Reveal>
            <p className="eyebrow">The Label</p>
            <h2 className="mt-4 text-5xl md:text-7xl">
              Crafted with Passion. Designed with Purpose.
            </h2>
            <p className="mt-8 max-w-lg leading-relaxed">{about[0]}</p>
            <Link to="/about" className="btn group mt-8">
              Discover our story <Arrow />
            </Link>
          </Reveal>
        </div>
      </Block>

      <Block dark>
        <div className="relative mx-auto max-w-[1500px]">
          <span
            aria-hidden
            className="pointer-events-none absolute -top-16 right-0 select-none font-serif text-[16rem] leading-none text-ivory/5"
          >
            K
          </span>

          <h2 className="max-w-3xl text-5xl md:text-7xl">
            Every Detail Tells a Story.
          </h2>

          <div className="mt-16 grid gap-10 md:grid-cols-3">
            {principles.map((p, i) => (
              <Reveal key={p} delay={i * 0.15}>
                <p className="font-serif text-7xl text-gold">0{i + 1}</p>
                <h3 className="mt-2 text-4xl">{p}</h3>
              </Reveal>
            ))}
          </div>
        </div>
      </Block>

      <Block>
        <p className="eyebrow mx-auto mb-10 max-w-[1500px]">
          Our Expertise
        </p>
        <ExpertiseList />
      </Block>

      <Block dark>
        <div className="mx-auto max-w-[1500px]">
          <p className="eyebrow text-champagne">The Art of Making</p>

          <h2 className="mt-4 max-w-4xl text-5xl md:text-7xl">
            Behind Every Beautiful Creation Is a World of Craft.
          </h2>

          <p className="mt-6 max-w-xl">{craft}</p>

          <CraftCarousel />
        </div>
      </Block>

      <Block>
        <p className="eyebrow mx-auto mb-10 max-w-[1500px]">
          Our Services
        </p>
        <ServicePaths />
      </Block>

      <Block>
        <div className="mx-auto mb-12 flex max-w-[1500px] items-end justify-between">
          <h2 className="text-5xl md:text-7xl">
            An Expression of Artistry.
          </h2>
          <Link
            to="/portfolio"
            className="btn group hidden md:inline-flex"
          >
            Full portfolio <Arrow />
          </Link>
        </div>
        <Gallery limit={6} />
      </Block>

      <Block dark>
        <div className="mx-auto grid max-w-[1500px] items-center gap-12 md:grid-cols-2">
          <Media
            src={c.media.featuredVideo}
            kind="video"
            poster={c.media.featuredPoster}
            controls
            label="Featured creation — finished dress"
            className="aspect-[9/16] max-h-[80vh] w-full"
          />

          <Reveal>
            <p className="eyebrow">Featured Creation</p>
            <h2 className="mt-4 text-5xl md:text-7xl">
              Designed to Be Remembered.
            </h2>
            <p className="mt-6 max-w-md opacity-90">
              Description of this creation to be supplied by the client.
            </p>
          </Reveal>
        </div>
      </Block>

      <Block>
        <div className="mx-auto grid max-w-[1500px] items-center gap-12 md:grid-cols-2">
          <Reveal>
            <p className="eyebrow">Sustainability</p>
            <h2 className="mt-4 text-5xl md:text-7xl">
              Beauty with a Thoughtful Purpose.
            </h2>
            <p className="mt-6 max-w-md">{sustain}</p>
            <Link to="/sustainability" className="btn group mt-8">
              Read more <Arrow />
            </Link>
          </Reveal>

          <Media
            src="/videos/sustainability.mp4"
kind="video"
controls
            label="Thoughtful craftsmanship imagery"
            className="aspect-[4/5] w-full md:-mt-24"
          />
        </div>
      </Block>

      <Block dark>
        <div className="mx-auto max-w-[1500px]">
          <h2 className="max-w-3xl text-5xl md:text-7xl">
            Let&rsquo;s Create Something Beautiful Together.
          </h2>

          <p className="mt-6 max-w-xl">
            For boutiques, fashion designers, clothing brands and garment
            manufacturers: embroidery job work, sampling and production
            collaborations.
          </p>

          <Link
            to="/contact?type=Business%20Collaboration"
            className="btn btn-light group mt-8"
          >
            Discuss a collaboration <Arrow />
          </Link>
        </div>
      </Block>

      <Block id="enquiry">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-12 text-5xl">Business Enquiry</h2>
          <EnquiryForm />
        </div>
      </Block>
    </>
  )
}
