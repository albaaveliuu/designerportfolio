import { motion } from 'framer-motion'
import { Reveal } from './Reveal.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'

export function Work() {
  const { t } = useLanguage()
  const projects = t('work.projects')

  const list = Array.isArray(projects) ? projects : []

  return (
    <section id="work" className="section section--light work">
      <div className="section__inner">
        <Reveal>
          <p className="section__eyebrow">{t('work.eyebrow')}</p>
          <h2 className="section__title font-black-mango">{t('work.title')}</h2>
          <p className="section__subtitle">{t('work.subtitle')}</p>
        </Reveal>

        <div className="work__grid">
          {list.map((p, i) => (
            <motion.article
              key={`project-${i}`}
              className="work__card"
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6 }}
            >
              <div className={`work__thumb work__thumb--${(i % 4) + 1}`} aria-hidden />
              <div className="work__meta">
                <span className="work__tag">{p.tag}</span>
                <h3 className="work__title font-black-mango">{p.title}</h3>
                <p className="work__desc">{p.desc}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
