import { CalendarDays, Mail, MapPin, Phone } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import ContactForm from '../components/ContactForm'
import StudioMap from '../components/StudioMap'
import TeamCarousel from '../components/TeamCarousel'
import { siteMedia } from '../data/media'
import { formatWeeklySchedule, STUDIO_OPENING_HOURS } from '../data/schedule'
import {
  getPhoneHref,
  STUDIO_EMAIL,
  STUDIO_PHONE_PRIMARY,
  STUDIO_PHONE_SECONDARY,
} from '../data/site'

export default function ContactPage() {
  const { t } = useTranslation()
  const openingHoursText = formatWeeklySchedule(STUDIO_OPENING_HOURS, t('schedule.weekdays', { returnObjects: true }))
  return (
    <main className="inner-page contact-page-view">
      <section className="contact-page-hero" id="contattaci">
        <div className="contact-page-hero__visual" data-reveal="left">
          <img src={siteMedia.contact.hero} alt={t('contact.heroAlt')} />
          <div className="contact-page-quote">
            <span aria-hidden="true">“</span>
            <p>{t('contact.quote')}</p>
            <strong>Studio Taurino</strong>
          </div>
        </div>

        <div className="contact-page-hero__form">
          <div className="contact-page-heading" data-reveal="up">
            <p className="page-kicker">{t('contact.kicker')}</p>
            <h1>{t('contact.title')}</h1>
            <div className="contact-page-heading__links">
              <a href={getPhoneHref(STUDIO_PHONE_PRIMARY)}><Phone aria-hidden="true" />{STUDIO_PHONE_PRIMARY}</a>
              <a href={`mailto:${STUDIO_EMAIL}`}><Mail aria-hidden="true" />{STUDIO_EMAIL}</a>
            </div>
          </div>
          <ContactForm variant="page" />
        </div>
      </section>

      <section className="contact-details-strip">
        <div className="shell">
          <article data-reveal="up">
            <MapPin aria-hidden="true" />
            <div><span>{t('contact.location')}</span><strong>Via Salinella, 3 a/b<br />74121 Taranto TA</strong></div>
          </article>
          <article data-reveal="up">
            <CalendarDays aria-hidden="true" />
            <div><span>{t('contact.openingHours')}</span><strong>{openingHoursText}</strong></div>
          </article>
          <article data-reveal="up">
            <Phone aria-hidden="true" />
            <div><span>{t('contact.speak')}</span><strong>{STUDIO_PHONE_PRIMARY}<br />{STUDIO_PHONE_SECONDARY}</strong></div>
          </article>
        </div>
      </section>

      <section className="contact-map" id="studio-taranto">
        <div className="shell contact-map__heading" data-reveal="up">
          <div>
            <p className="page-kicker">{t('contact.mapKicker')}</p>
            <h2>{t('contact.mapTitle')}<br /><span>{t('contact.mapTitleAccent')}</span></h2>
          </div>
          <p>{t('contact.mapText')}</p>
        </div>
        <div className="shell" data-reveal="scale">
          <StudioMap className="contact-map__frame" />
        </div>
      </section>

      <section className="contact-offices">
        <div className="shell contact-offices__heading" data-reveal="up">
          <p className="page-kicker">{t('contact.officeKicker')}</p>
          <h2>{t('contact.officeTitle')}</h2>
          <p>{t('contact.officeText')}</p>
        </div>
        <div className="contact-offices__gallery">
          <div className="shell">
            <TeamCarousel className="team-carousel--light" showRoles labelledBy="contact-offices-title" />
            <h3 className="sr-only" id="contact-offices-title">{t('contact.teamLabel')}</h3>
          </div>
        </div>
      </section>
    </main>
  )
}
