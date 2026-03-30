import { motion } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext.jsx'

const line = {
  hidden: { opacity: 0, y: 28 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.15 + i * 0.12, duration: 0.75, ease: [0.22, 1, 0.36, 1] },
  }),
}

export function Hero() {
  const { t } = useLanguage()

  return (
    <section id="top" className="hero">
      <div className="hero__bg" aria-hidden />
      <div className="hero__orb hero__orb--1" aria-hidden />
      <div className="hero__orb hero__orb--2" aria-hidden />
      <div className="hero__orb hero__orb--3" aria-hidden />

      <div className="hero__content">
        <motion.p className="hero__eyebrow" custom={0} variants={line} initial="hidden" animate="show">
          {t('hero.eyebrow')}
        </motion.p>

        <motion.h1 className="hero__title" custom={1} variants={line} initial="hidden" animate="show">
          <span className="hero__title-line font-black-mango">{t('hero.titleLine1')}</span>
          <span className="hero__title-line hero__title-line--accent">{t('hero.titleLine2')}</span>
        </motion.h1>

        <motion.p className="hero__lead" custom={2} variants={line} initial="hidden" animate="show">
          {t('hero.lead')}
        </motion.p>

        <motion.div className="hero__cta" custom={3} variants={line} initial="hidden" animate="show">
          <a className="btn btn--primary" href="#work">
            {t('hero.ctaWork')}
          </a>
          <a className="btn btn--ghost" href="#contact">
            {t('hero.ctaContact')}
          </a>
        </motion.div>

        <motion.div
          className="hero__scroll"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          <span className="hero__scroll-line" />
          <span>{t('hero.scroll')}</span>
        </motion.div>
      </div>
    </section>
  )
}
