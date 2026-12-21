// Header band for inner pages. The title wipes in, the intro blurs in, and an
// illustration sits on the right: the page's own art if given, otherwise the rippling dot field.
import WaveArt from '@/components/WaveArt';

export default function PageHero({ eyebrow, title, lead, children, art }) {
  return (
    <section className="page-hero page-hero-with-art">
      <div className="container page-hero-split">
        <div>
          <p className="eyebrow eyebrow-bar">{eyebrow}</p>
          <h1 className="h1" style={{ maxWidth: 820 }}>{title}</h1>
          {lead ? <p className="lead">{lead}</p> : null}
          {children}
        </div>
        <div className="page-hero-figure">{art || <WaveArt />}</div>
      </div>
    </section>
  );
}
