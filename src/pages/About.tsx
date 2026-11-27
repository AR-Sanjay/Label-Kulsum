
import { about, principles } from '../data/content'
import { Media, Reveal } from '../components/Media'
import { Block, PageHead } from '../components/Sections'
import { useSeo } from '../lib/seo'

export default function About() {
  useSeo(
  'About',
  'Discover the philosophy, creative approach and craftsmanship behind Label Kulsum.'
)

  return (
    <>
      <PageHead
        kicker="About"
        title="Traditional craftsmanship, contemporary aesthetics."
      />

      <Block>
        <div className="mx-auto grid max-w-[1500px] items-center gap-12 md:grid-cols-2">
          <Reveal>
  <Media
    src="/videos/about.mp4"
    kind="video"
    label="Label Kulsum brand introduction"
    fit="cover"
    controls
    className="aspect-[4/5] w-full"
  />
</Reveal>

          <div className="space-y-6 leading-relaxed">
            {about.map(p => (
              <Reveal key={p}>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </Block>

      <Block dark>
        <div className="mx-auto grid max-w-[1500px] gap-10 md:grid-cols-3">
          {principles.map((p, i) => (
            <Reveal key={p}>
              <p className="font-serif text-6xl text-gold">
                0{i + 1}
              </p>
              <h2 className="mt-2 text-4xl">{p}</h2>
            </Reveal>
          ))}
        </div>
      </Block>
    </>
  )
}
