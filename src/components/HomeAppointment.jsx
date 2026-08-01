import { useMemo } from 'react'
import { CalendarDays, Search } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import StudioMap from './StudioMap'
import { useAppointmentBooking } from './AppointmentBooking'
import { siteMedia } from '../data/media'
import {
  APPOINTMENT_HOURS,
  formatWeeklySchedule,
  STUDIO_OPENING_HOURS,
} from '../data/schedule'

export default function HomeAppointment() {
  const { t, i18n } = useTranslation()
  const { confirmedBooking, openBooking } = useAppointmentBooking()
  const dayLabels = t('schedule.weekdays', { returnObjects: true })
  const openingHoursText = useMemo(() => formatWeeklySchedule(STUDIO_OPENING_HOURS, dayLabels), [i18n.resolvedLanguage])
  const appointmentHoursText = useMemo(() => formatWeeklySchedule(APPOINTMENT_HOURS, dayLabels), [i18n.resolvedLanguage])
  const locale = i18n.resolvedLanguage?.startsWith('en') ? 'en-GB' : 'it-IT'

  return (
    <section id="appuntamento" className="appointment section-light">
      <div className="shell">
        <h2 className="section-title" data-reveal="up">{t('home.appointment.title')} <span>{t('home.appointment.titleAccent')}</span></h2>
        <p className="appointment__lead" data-reveal="up">
          <span className="opening-hours">{t('home.appointment.openingHours', { hours: openingHoursText })}</span>
          <span className="appointment-hours">{t('home.appointment.appointmentHours', { hours: appointmentHoursText })}</span>
          <span className="booking-hint">{t('home.appointment.hint')}</span>
        </p>
        <div className="office-photo" aria-label={t('home.appointment.officeLabel')} data-reveal="scale">
          <img className="office-photo__image" src={siteMedia.home.appointmentOffice} alt={t('home.appointment.officeAlt')} />
          <div className={`booking-panel ${confirmedBooking ? 'booking-panel--confirmed' : ''}`}>
            {confirmedBooking ? (
              <div className="booking-result" role="status" aria-label={t('home.appointment.summaryLabel')}>
                <span className="booking-result__icon" aria-hidden="true"><CalendarDays /></span>
                <span className="booking-result__copy">
                  <small>{t('home.appointment.sent')}</small>
                  <strong>{confirmedBooking.date.toLocaleDateString(locale, { weekday: 'long', day: 'numeric', month: 'long' })}</strong>
                  <span>{t('home.appointment.pending', { time: confirmedBooking.time })}</span>
                </span>
              </div>
            ) : (
              <button className="booking-card" type="button" aria-label={t('home.appointment.chooseDateLabel')} onClick={openBooking}>
                <CalendarDays className="booking-card__calendar" aria-hidden="true" />
                <span className="booking-card__copy"><strong>{t('home.appointment.chooseDate')}</strong><small>{t('home.appointment.chooseDayTime')}</small></span>
                <span className="booking-card__search" aria-hidden="true"><Search /></span>
              </button>
            )}
          </div>
        </div>
        <StudioMap className="map-card" />
      </div>
    </section>
  )
}
