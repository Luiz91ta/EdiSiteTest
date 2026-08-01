import { ArrowDown, BadgeCheck, Clock3, Scale } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import QuoteForm from '../components/QuoteForm'
import { siteMedia } from '../data/media'

const quoteBenefits = [
  {
    icon: BadgeCheck,
    key: 'tailored',
  },
  {
    icon: Scale,
    key: 'clear',
  },
  {
    icon: Clock3,
    key: 'quick',
  },
]

export default function QuotePage() {
  const { t } = useTranslation()
  return (
    <main className="inner-page quote-page-view">
      <section className="quote-hero">
        <div className="quote-hero__image" data-reveal="left">
          <img src={siteMedia.about.gallery[0].src} alt={t('about.gallery.reception.alt')} />
          <div className="quote-hero__image-copy">
            <span>{t('quote.heroBadge')}</span>
            <strong>{t('quote.heroImageText')}</strong>
          </div>
        </div>

        <div className="quote-hero__content">
          <div className="quote-hero__heading" data-reveal="up">
            <p className="page-kicker">{t('quote.kicker')}</p>
            <h1>{t('quote.title')}<br /><em>{t('quote.titleAccent')}</em></h1>
            <p>{t('quote.lead')}</p>
          </div>
          <Link className="quote-scroll-link" to="#modulo-preventivo">
            {t('quote.scroll')} <ArrowDown aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="quote-main" id="modulo-preventivo">
        <div className="shell quote-main__grid">
          <div className="quote-main__intro" data-reveal="left">
            <p className="page-kicker">{t('quote.introKicker')}</p>
            <h2>{t('quote.introTitle')}<br />{t('quote.introLine2')} <span>{t('quote.introAccent')}</span></h2>
            {t('quote.introParagraphs', { returnObjects: true }).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}

            <div className="quote-benefits">
              {quoteBenefits.map(({ icon: Icon, key }) => (
                <article key={key}>
                  <span><Icon aria-hidden="true" /></span>
                  <div><h3>{t(`quote.benefits.${key}.title`)}</h3><p>{t(`quote.benefits.${key}.description`)}</p></div>
                </article>
              ))}
            </div>
          </div>
          <QuoteForm />
        </div>
      </section>

      <section className="quote-process">
        <div className="shell quote-process__heading" data-reveal="up">
          <p className="page-kicker">{t('quote.processKicker')}</p>
          <h2>{t('quote.processTitle')}<br /><span>{t('quote.processAccent')}</span></h2>
        </div>
        <div className="shell quote-process__steps">
          {['analysis', 'discussion', 'proposal'].map((key, index) => (
            <article data-reveal="up" key={key}><strong>{String(index + 1).padStart(2, '0')}</strong><h3>{t(`quote.process.${key}.title`)}</h3><p>{t(`quote.process.${key}.description`)}</p></article>
          ))}
        </div>
      </section>
    </main>
  )
}
