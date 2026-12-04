import { Reveal } from '../components/Reveal'
import { Flourish, Heart, Sprig } from '../components/Ornaments'
import { chapterById } from '../data/site'
import { letter } from '../data/letter'

/** CAPÍTULO 06 — Carta final: el papel se abre y el texto aparece despacio. */
export function Letter() {
  const meta = chapterById('carta')
  return (
    <section className="ch ch-letter" aria-label={meta.title}>
      <div className="letter-wrap">
        <p className="eyebrow eyebrow--center">
          <span className="eyebrow__num">{meta.number}</span>
          <span className="eyebrow__rule" aria-hidden="true" />
          {meta.title}
        </p>
        <article className="paper">
          <span className="paper__fold" aria-hidden="true" />
          <div className="paper__inner">
            {letter.isPlaceholder && <p className="paper__draft">{letter.placeholderLabel}</p>}
            <h2 className="paper__greeting" tabIndex={-1} data-chapter-title>
              {letter.greeting}
            </h2>
            <Flourish className="paper__flourish" />
            {letter.sections.map((section, s) => (
              <div className="paper__section" key={section.label}>
                <Reveal as="p" className="paper__label" effect="fade" delay={300 + s * 80}>
                  {section.label}
                </Reveal>
                {section.paragraphs.map((p, i) => (
                  <Reveal as="p" key={i} className="paper__p" effect="ink" delay={500 + i * 220}>
                    {p}
                  </Reveal>
                ))}
              </div>
            ))}
            <Reveal className="paper__sign" effect="ink" delay={300}>
              <p className="paper__closing">{letter.closing}</p>
              <p className="hand paper__signature">
                {letter.signature} <Heart filled className="paper__heart" />
              </p>
              <Sprig className="paper__sprig" />
            </Reveal>
          </div>
        </article>
      </div>
    </section>
  )
}
