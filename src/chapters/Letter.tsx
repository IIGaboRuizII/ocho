import { Reveal } from '../components/Reveal'
import { Flourish, Sprig } from '../components/Ornaments'
import { chapterById } from '../data/site'
import { letter } from '../data/letter'

/**
 * CAPÍTULO 06 — Para mi pequeña Paula.
 * El papel se abre y cada párrafo aparece despacio a medida que se lee.
 * El texto se muestra íntegro, tal como lo escribió Gabo (data/carta.txt).
 */
export function Letter() {
  const meta = chapterById('carta')
  return (
    <section className="ch ch-letter" aria-label={meta.title}>
      <div className="letter-wrap">
        <p className="eyebrow eyebrow--center">
          <span className="eyebrow__num">{meta.number}</span>
        </p>
        <article className="paper">
          <span className="paper__fold" aria-hidden="true" />
          <div className="paper__inner">
            {letter.title && (
              <h2 className="paper__title" tabIndex={-1} data-chapter-title>
                {letter.title}
              </h2>
            )}
            <Flourish className="paper__flourish" />
            <p className="hand paper__greeting">{letter.greeting}</p>
            <div className="paper__body">
              {letter.paragraphs.map((p, i) =>
                p.emphasis ? (
                  <Reveal as="p" key={i} className="paper__p paper__p--emphasis" effect="ink" delay={150}>
                    {p.text}
                  </Reveal>
                ) : (
                  <Reveal as="p" key={i} className="paper__p" effect="ink" delay={i < 3 ? 500 + i * 220 : 120}>
                    {p.text}
                  </Reveal>
                ),
              )}
            </div>
            <Reveal className="paper__sign" effect="ink" delay={200}>
              <p className="paper__closing">{letter.closing}</p>
              <p className="hand paper__signature">{letter.signature}</p>
              <Sprig className="paper__sprig" />
            </Reveal>
          </div>
        </article>
      </div>
    </section>
  )
}
