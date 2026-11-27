import { Block, Gallery, PageHead } from '../components/Sections'
import { useSeo } from '../lib/seo'
export default function Portfolio() {
 useSeo(
  'Portfolio',
  "Explore Label Kulsum's visual portfolio of handcrafted ethnic wear, embroidery details and creative work."
)
  return (<><PageHead kicker="Portfolio" title="An Expression of Artistry." text="Entries marked placeholder are temporary and are not Label Kulsum creations." /><Block><Gallery /></Block></>)
}
