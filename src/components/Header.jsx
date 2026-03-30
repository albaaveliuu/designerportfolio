import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext.jsx'

const linkKeys = [
  { href: '#work', path: 'nav.work' },
  { href: '#about', path: 'nav.about' },
  { href: '#process', path: 'nav.process' },
  { href: '#contact', path: 'nav.contact' },
]

export function Header() {
  const { language, setLanguage, t } = useLanguage()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 768) setOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return (
    <motion.header
      className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="site-header__inner">
        <a href="#top" className="site-header__logo" aria-label={t('nav.homeAria')}>
          <span className="site-header__logo-mark">R</span>
          <span className="site-header__logo-text">Romy</span>
        </a>

        <nav className="site-header__nav" aria-label={t('nav.primaryAria')}>
          <ul>
            {linkKeys.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{t(l.path)}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-header__actions">
          <div className="site-header__lang" role="group" aria-label={t('lang.switch')}>
            <button
              type="button"
              className={`site-header__lang-btn ${language === 'en' ? 'site-header__lang-btn--active' : ''}`}
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
            >
              {t('lang.en')}
            </button>
            <button
              type="button"
              className={`site-header__lang-btn ${language === 'de' ? 'site-header__lang-btn--active' : ''}`}
              onClick={() => setLanguage('de')}
              aria-pressed={language === 'de'}
            >
              {t('lang.de')}
            </button>
          </div>

          <button
            type="button"
            className="site-header__menu-btn"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{t('nav.menu')}</span>
            <span className={`burger ${open ? 'burger--open' : ''}`} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            className="site-header__mobile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <nav aria-label={t('nav.mobileAria')}>
              <ul>
                {linkKeys.map((l, i) => (
                  <motion.li
                    key={l.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i }}
                  >
                    <a href={l.href} onClick={() => setOpen(false)}>
                      {t(l.path)}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
