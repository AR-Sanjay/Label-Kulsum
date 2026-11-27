
import { ReactNode, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Pause, Play } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const reduced = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

type MediaProps = {
  src: string
  kind?: 'image' | 'video'
  label: string
  className?: string
  poster?: string
  controls?: boolean
  fit?: 'cover' | 'contain'
}

export function Media({
  src,
  kind = 'image',
  label,
  className = '',
  poster,
  controls = false,
  fit = 'contain'
}: MediaProps) {
  const v = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(true)

  if (!src) {
    return (
      <div
        className={`ph ${className}`}
        role="img"
        aria-label={`Placeholder: ${label}`}
      >
        <span className="p-4">
          Placeholder<br />
          {kind} · {label}
        </span>
      </div>
    )
  }

  if (kind === 'image') {
    return (
      <img
        src={src}
        alt={label}
        loading="lazy"
        className={`object-${fit} ${className}`}
      />
    )
  }

  const toggle = async () => {
    const el = v.current
    if (!el) return

    if (el.paused) {
      try {
        await el.play()
        setPlaying(true)
      } catch {
        setPlaying(false)
      }
    } else {
      el.pause()
      setPlaying(false)
    }
  }

  return (
    <div className={`relative ${className}`}>
      <video
        ref={v}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        autoPlay
        preload="metadata"
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className={`h-full w-full object-${fit}`}
      />

      {controls && (
        <button
          onClick={toggle}
          aria-label={playing ? 'Pause video' : 'Play video'}
          className="absolute bottom-4 left-4 grid h-11 w-11 place-items-center rounded-full bg-ivory/90 text-espresso transition hover:scale-110"
        >
          {playing ? <Pause size={16} /> : <Play size={16} />}
        </button>
      )}
    </div>
  )
}

export function Reveal({
  children,
  className = '',
  delay = 0
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  const r = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (reduced()) return

    const ctx = gsap.context(() => {
      gsap.from(r.current, {
        y: 40,
        opacity: 0,
        duration: 1,
        delay,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: r.current,
          start: 'top 90%',
          once: true
        }
      })
    })

    return () => ctx.revert()
  }, [delay])

  return (
    <div ref={r} className={className}>
      {children}
    </div>
  )
}
