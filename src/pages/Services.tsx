import { Link } from 'react-router-dom'
import { services } from '../data/content'
import { Arrow, Block, PageHead, ServicePaths } from '../components/Sections'
import { useSeo } from '../lib/seo'
export default function Services() {
  useSeo(
  'Services',
  'Custom ethnic wear, designer collections, embroidery job work, sampling and business collaborations.'
)
  return (<>
    <PageHead kicker="Services" title="Two ways to work with us." />
    <Block><ServicePaths /></Block>
    <Block dark><div className="mx-auto max-w-[1500px] divide-y divide-gold/40">{services.map(s => (
      <div key={s.t} className="grid items-center gap-4 py-8 md:grid-cols-[1fr_2fr_auto]">
        <div><p className="eyebrow">{s.b}</p><h2 className="text-4xl">{s.t}</h2></div><p>{s.d}</p>
        <Link to={`/contact?type=${encodeURIComponent(s.type)}`} className="btn btn-light group">Enquire <Arrow /></Link></div>))}</div></Block>
  </>)
}
