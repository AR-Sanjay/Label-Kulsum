
import { sustain } from '../data/content'
import { Media } from '../components/Media'
import { Block, PageHead } from '../components/Sections'
import { useSeo } from '../lib/seo'

export default function Sustainability() {
  useSeo(
  'Sustainability',
  "Discover Label Kulsum's approach to thoughtful craftsmanship and responsible fabric utilisation."
)

  return (
    <>
      <PageHead
        kicker="Sustainability"
        title="Beauty with a Thoughtful Purpose."
      />

      <Block>
        <div className="mx-auto grid max-w-[1500px] items-center gap-12 md:grid-cols-2">
          <p className="font-serif text-3xl leading-snug md:text-5xl">
            {sustain}
          </p>

          <Media
  src="/videos/sustainability.mp4"
  kind="video"
  label="Label Kulsum sustainability film"
  fit="cover"
  controls
  className="aspect-[4/5] w-full"
/>
        </div>
      </Block>
    </>
  )
}
