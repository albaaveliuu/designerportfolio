import { useState } from 'react'
import { Reveal } from './Reveal.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'

export function Contact() {
  const { t, language } = useLanguage()
  const [status, setStatus] = useState(null)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  function handleChange(e) {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const subject = encodeURIComponent(`${t('contact.mailSubject')} ${form.name}`)
    const sig = t('contact.mailBodySig')
    const body = encodeURIComponent(`${form.message}\n\n${sig} ${form.name}\n${form.email}`)
    window.location.href = `mailto:hello@romy.studio?subject=${subject}&body=${body}`
    setStatus('sent')
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <section id="contact" className="section section--light contact">
      <div className="section__inner contact__grid">
        <Reveal>
          <p className="section__eyebrow">{t('contact.eyebrow')}</p>
          <h2 className="section__title font-black-mango">{t('contact.title')}</h2>
          <p className="contact__intro">{t('contact.intro')}</p>
        </Reveal>

        <Reveal delay={0.12}>
          <form className="contact__form" onSubmit={handleSubmit} noValidate lang={language}>
            <label className="contact__field">
              <span>{t('contact.name')}</span>
              <input
                name="name"
                type="text"
                required
                autoComplete="name"
                value={form.name}
                onChange={handleChange}
                placeholder={t('contact.placeholderName')}
              />
            </label>
            <label className="contact__field">
              <span>{t('contact.email')}</span>
              <input
                name="email"
                type="email"
                required
                autoComplete="email"
                value={form.email}
                onChange={handleChange}
                placeholder={t('contact.placeholderEmail')}
              />
            </label>
            <label className="contact__field">
              <span>{t('contact.message')}</span>
              <textarea
                name="message"
                required
                rows={5}
                value={form.message}
                onChange={handleChange}
                placeholder={t('contact.placeholderMessage')}
              />
            </label>
            <button type="submit" className="btn btn--primary btn--full">
              {t('contact.submit')}
            </button>
            {status === 'sent' && (
              <p className="contact__success" role="status">
                {t('contact.success')}{' '}
                <a href="mailto:hello@romy.studio">hello@romy.studio</a>.
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  )
}
