import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import AnimatedStatValue from '../components/AnimatedStatValue'
import { localizeServices, localizeStats } from '../data/localized'
import { siteMedia } from '../data/media'

export default function ServicesPage() {
  const { t } = useTranslation()
  const services = localizeServices(t)
  const stats = localizeStats(t)
  return (
    <main className="inner-page services-page-view">
      <section
        className="services-hero"
        style={{ '--services-hero-image': `url("${siteMedia.services.hero}")` }}
      >
        <div className="shell">
          <div className="services-hero__heading" data-reveal="up">
            <p className="page-kicker section-kicker">{t('servicesPage.kicker')}</p>
            <h1>{t('servicesPage.title')}<br />{t('servicesPage.titleLine2')} <em>{t('servicesPage.titleAccent')}</em></h1>
            <p>{t('servicesPage.lead')}</p>
          </div>

          <div className="services-metrics" data-reveal="up">
            {stats.map((stat) => (
              <article key={stat.id}>
                <img src={stat.icon} alt="" aria-hidden="true" />
                <AnimatedStatValue value={stat.value} />
                <span>{stat.servicesLabel}</span>
              </article>
            ))}
          </div>

          <Link className="services-scroll-link" to="#elenco-servizi">
            {t('servicesPage.explore')} <ArrowDown aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="services-intro" id="elenco-servizi">
        <div className="shell services-intro__grid">
          <p className="page-kicker section-kicker" data-reveal="left">{t('servicesPage.support')}</p>
          <div data-reveal="right">
            <h2>{t('servicesPage.introTitle')}<br /><span>{t('servicesPage.introAccent')}</span></h2>
            <p>{t('servicesPage.introText')}</p>
          </div>
        </div>
      </section>

      <section className="services-showcase">
        <div className="shell">
          {services.map((service, index) => (
            <article
              className={`service-feature ${index % 2 ? 'service-feature--reverse' : ''}`}
              id={service.id}
              key={service.id}
            >
              <div className="service-feature__visual" data-reveal={index % 2 ? 'right' : 'left'}>
                <img src={service.image} alt={service.imageAlt} loading="lazy" referrerPolicy="no-referrer" />
                <span>{service.number}</span>
              </div>
              <div className="service-feature__content" data-reveal={index % 2 ? 'left' : 'right'}>
                <div className="service-feature__icon">
                  <img src={service.icon} alt="" aria-hidden="true" />
                </div>
                <p className="section-kicker service-feature__kicker">{service.short}</p>
                <h2>{service.title}</h2>
                <div className="service-feature__rule" />
                <p className="service-feature__description">{service.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="services-page-cta closing-cta" data-reveal="scale">
        <div className="shell">
          <p>{t('servicesPage.ctaLead')}</p>
          <h2>{t('common.talkTogether')}</h2>
          <Link className="button button--gold" to="/#appuntamento">
            {t('common.requestAppointment')} <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  )
}
