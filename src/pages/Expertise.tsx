import { craft, expertiseDetail } from '../data/content'
import { Block, ExpertiseList, PageHead } from '../components/Sections'
import { useSeo } from '../lib/seo'
export default function Expertise() {
  useSeo(
  'Expertise',
  'Explore hand embroidery, designer ethnic wear, surface ornamentation and embroidery sampling.'
)
  return (<>
    <PageHead kicker="Expertise" title="The artistry of skilled handwork." text={craft} />
    <Block><ExpertiseList /></Block>
    <Block dark><div className="mx-auto max-w-[1500px]"><p className="eyebrow">Craft areas</p>
      <ul className="mt-6 divide-y divide-gold/40 font-serif text-3xl md:text-5xl">{expertiseDetail.map(e => <li key={e} className="py-5">{e}</li>)}</ul>
      <p className="mt-8 text-xs opacity-70">Specific techniques will be confirmed by the studio before being presented as services.</p></div></Block>
  </>)
}
