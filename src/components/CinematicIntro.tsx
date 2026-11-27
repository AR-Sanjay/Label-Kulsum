
import { useEffect, useRef, useState } from 'react'

const VIDEO = '/videos/intro.mp4'
const SESSION_KEY = 'label-kulsum-intro-played'

export default function CinematicIntro() {
  const videoRef = useRef<HTMLVideoElement>(null)

  const [visible, setVisible] = useState(() => {
    try {
      return (
        sessionStorage.getItem(SESSION_KEY) !== '1' &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      )
    } catch {
      return false
    }
  })

  const [leaving, setLeaving] = useState(false)

  const finish = () => {
    if (leaving) return

    try {
      sessionStorage.setItem(SESSION_KEY, '1')
    } catch {
      // The intro can still finish if session storage is unavailable.
    }

    setLeaving(true)
  }

  useEffect(() => {
    if (!visible) return

    const video = videoRef.current
    if (!video) return

    video.play().catch(() => {
      finish()
    })
  }, [visible])

  if (!visible) return null

  return (
    <div
      className={`fixed inset-0 z-[100] overflow-hidden bg-[#17110e] transition-opacity duration-1000 ease-in-out ${
        leaving ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
      onTransitionEnd={(event) => {
        if (event.target === event.currentTarget && leaving) {
          setVisible(false)
        }
      }}
    >
      {/* Soft cinematic background fill */}
      <video
        src={VIDEO}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full scale-110 object-cover opacity-40 blur-2xl"
      />

      {/* Main video — preserved without desktop cropping */}
      <video
        ref={videoRef}
        src={VIDEO}
        autoPlay
        muted
        playsInline
        preload="auto"
        onEnded={finish}
        onError={finish}
        aria-label="Label Kulsum cinematic brand introduction"
        className="absolute inset-0 h-full w-full object-contain"
      />

      {/* Subtle cinematic overlay */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20" />

      {/* Brand identity */}
      <div className="pointer-events-none absolute inset-x-0 top-10 z-10 text-center text-ivory md:top-14">
        <p className="font-serif text-xl tracking-[0.35em] md:text-3xl">
          LABEL KULSUM
        </p>
        <p className="mt-3 text-[0.55rem] uppercase tracking-[0.4em] text-champagne md:text-xs">
          The Art of Handcrafted Elegance
        </p>
      </div>

      {/* Skip intro */}
      <button
        type="button"
        onClick={finish}
        className="absolute bottom-8 right-6 z-20 border border-ivory/50 px-5 py-3 text-[0.65rem] uppercase tracking-[0.25em] text-ivory backdrop-blur-sm transition hover:border-champagne hover:text-champagne md:bottom-12 md:right-12"
      >
        Skip intro <span aria-hidden="true">→</span>
      </button>
    </div>
  )
}
