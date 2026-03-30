import { Reveal } from './Reveal.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'

export function About() {
  const { t } = useLanguage()

  return (
    <section id="about" className="section about">
      <div className="section__inner about__grid">
        <Reveal>
          <p className="section__eyebrow">{t('about.eyebrow')}</p>
          <h2 className="section__title font-black-mango">{t('about.title')}</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="about__copy">
            <p>{t('about.p1')}</p>
            <p>{t('about.p2')}</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
