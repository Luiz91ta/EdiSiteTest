import {
  ArrowUpRight,
  CalendarDays,
  CircleCheckBig,
  MessagesSquare,
  ShieldCheck,
  UsersRound,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAppointmentBooking } from '../components/AppointmentBooking'
import { siteMedia } from '../data/media'
import { formatWeeklySchedule, STUDIO_OPENING_HOURS } from '../data/schedule'

const reasons = [
  {
    icon: ShieldCheck,
    key: 'transparency',
  },
  {
    icon: MessagesSquare,
    key: 'listening',
  },
  {
    icon: UsersRound,
    key: 'skills',
  },
  {
    icon: CircleCheckBig,
    key: 'innovation',
  },
]

const galleryDetails = {
  reception: {
    type: 'booking',
  },
  taranto: {
    to: '/contatti#studio-taranto',
  },
  'meeting-room': {
    to: '/contatti#contattaci',
  },
  office: {
    to: '/preventivo#modulo-preventivo',
  },
}

export default function AboutPage() {
  const { t } = useTranslation()
  const { openBooking } = useAppointmentBooking()
  const openingHoursText = formatWeeklySchedule(STUDIO_OPENING_HOURS, t('schedule.weekdays', { returnObjects: true }))

  return (
    <main className="inner-page about-page-view">
      <section className="about-hero">
        <div className="shell about-hero__grid">
          <div className="about-hero__copy" data-reveal="left">
            <p className="page-kicker section-kicker">{t('about.hero.kicker')}</p>
            <h1>{t('about.hero.title')}<br /><em>{t('about.hero.titleAccent')}</em></h1>
            <p>{t('about.hero.lead')}</p>
          </div>
          <div className="about-hero__visual" data-reveal="right">
            <img src={siteMedia.about.hero} alt={t('about.hero.imageAlt')} />
            <span>{t('about.hero.badge')}</span>
          </div>
        </div>
      </section>

      <section className="about-story">
        <div className="shell about-story__heading" data-reveal="up">
          <p className="page-kicker section-kicker">{t('about.story.kicker')}</p>
          <h2>{t('about.story.title')}<br /><span>{t('about.story.titleAccent')}</span></h2>
        </div>
        <div className="shell about-story__columns">
          <article data-reveal="left">
            <span>01</span>
            <h3>{t('about.story.firstTitle')}</h3>
            {t('about.story.firstParagraphs', { returnObjects: true }).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </article>
          <article data-reveal="right">
            <span>02</span>
            <h3>{t('about.story.secondTitle')}</h3>
            {t('about.story.secondParagraphs', { returnObjects: true }).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </article>
        </div>
      </section>

      <section className="about-gallery">
        <div className="shell about-gallery__heading" data-reveal="up">
          <p className="page-kicker section-kicker">{t('about.gallery.kicker')}</p>
          <h2>{t('about.gallery.title')}<br /><span>{t('about.gallery.titleAccent')}</span></h2>
        </div>
        <div className="shell about-gallery__mosaic" data-reveal="scale">
          {siteMedia.about.gallery.map((image, index) => {
            const detail = galleryDetails[image.id]
            return (
              <figure className={`about-gallery__item about-gallery__item--${index + 1}`} tabIndex="0" key={image.id}>
                <img src={image.src} alt={t(`about.gallery.${image.id}.alt`)} loading={index > 1 ? 'lazy' : 'eager'} />
                <figcaption className="about-gallery__overlay">
                  <div className="about-gallery__caption-row">
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <strong>{t(`about.gallery.${image.id}.caption`)}</strong>
                  </div>
                  <div className="about-gallery__details">
                    <p>{t(`about.gallery.${image.id}.text`)}</p>
                    {detail.type === 'booking' && <small>{t('about.gallery.openingHours', { hours: openingHoursText })}</small>}
                    {detail.type === 'booking' ? (
                      <button type="button" onClick={openBooking}>
                        <CalendarDays aria-hidden="true" />{t(`about.gallery.${image.id}.action`)}
                      </button>
                    ) : (
                      <Link to={detail.to}>{t(`about.gallery.${image.id}.action`)}<ArrowUpRight aria-hidden="true" /></Link>
                    )}
                  </div>
                </figcaption>
              </figure>
            )
          })}
        </div>
      </section>

      <section className="about-reasons">
        <div className="shell">
          <div className="about-reasons__heading" data-reveal="up">
            <p className="page-kicker section-kicker">{t('about.reasons.kicker')}</p>
            <h2>{t('about.reasons.title')}<br />{t('about.reasons.titleLine2')}</h2>
          </div>
          <div className="about-reasons__grid">
            {reasons.map(({ icon: Icon, key }, index) => (
              <article data-reveal="up" style={{ '--reason-delay': `${index * 70}ms` }} key={key}>
                <span><Icon aria-hidden="true" /></span>
                <h3>{t(`about.reasons.${key}.title`)}</h3>
                <p>{t(`about.reasons.${key}.description`)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-cta closing-cta" data-reveal="scale">
        <div className="shell">
          <p>{t('about.ctaLead')}</p>
          <h2>{t('about.ctaTitle')}</h2>
          <Link className="button button--gold" to="/preventivo#modulo-preventivo">
            {t('common.requestQuote')} <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  )
}
