import { useLanguage } from '../context/LanguageContext.jsx'

export function Footer() {
  const { t } = useLanguage()
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="site-footer__grid">
        <div>
          <p className="site-footer__brand">Romy</p>
          <p className="site-footer__tagline">{t('footer.tagline')}</p>
        </div>
        <div>
          <p className="site-footer__label">{t('footer.navLabel')}</p>
          <ul className="site-footer__links">
            <li>
              <a href="#work">{t('footer.linkWork')}</a>
            </li>
            <li>
              <a href="#about">{t('footer.linkAbout')}</a>
            </li>
            <li>
              <a href="#contact">{t('footer.linkContact')}</a>
            </li>
          </ul>
        </div>
        <div>
          <p className="site-footer__label">{t('footer.connectLabel')}</p>
          <ul className="site-footer__links">
            <li>
              <a href="mailto:hello@romy.studio">hello@romy.studio</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="site-footer__bottom">
        <span>
          © {year} Romy. {t('footer.rights')}
        </span>
      </div>
    </footer>
  )
}
