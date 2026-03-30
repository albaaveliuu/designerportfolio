import { Reveal } from './Reveal.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'

export function Process() {
  const { t } = useLanguage()
  const steps = t('process.steps')
  const list = Array.isArray(steps) ? steps : []

  return (
    <section id="process" className="section process">
      <div className="section__inner">
        <Reveal>
          <p className="section__eyebrow">{t('process.eyebrow')}</p>
          <h2 className="section__title font-black-mango">{t('process.title')}</h2>
        </Reveal>
        <ol className="process__list">
          {list.map((s, i) => (
            <Reveal key={`step-${i}`} delay={0.08 * i}>
              <li className="process__item">
                <span className="process__num" aria-hidden>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="process__step-title font-black-mango">{s.title}</h3>
                  <p className="process__step-text">{s.text}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
