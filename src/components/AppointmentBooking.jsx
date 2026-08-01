import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import { CheckCircle2, ChevronLeft, ChevronRight, X } from 'lucide-react'
import { toast } from 'react-toastify'
import { useTranslation } from 'react-i18next'
import { getAppointmentTimes, isAppointmentDateAvailable } from '../data/schedule'

const AppointmentBookingContext = createContext(null)
function firstDayOfMonth(date) {
  return new Date(date.getFullYear(), date.getMonth(), 1)
}

function addMonths(date, amount) {
  return new Date(date.getFullYear(), date.getMonth() + amount, 1)
}

function isSameDay(first, second) {
  return Boolean(first && second)
    && first.getFullYear() === second.getFullYear()
    && first.getMonth() === second.getMonth()
    && first.getDate() === second.getDate()
}

function dateId(date) {
  return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`
}

function CalendarMonth({ month, selectedDate, onSelectDate, locale, weekdays }) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const year = month.getFullYear()
  const monthIndex = month.getMonth()
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate()
  const leadingBlanks = (new Date(year, monthIndex, 1).getDay() + 6) % 7
  const totalCells = Math.ceil((leadingBlanks + daysInMonth) / 7) * 7
  const cells = Array.from({ length: totalCells }, (_, index) => {
    const day = index - leadingBlanks + 1
    return day > 0 && day <= daysInMonth ? new Date(year, monthIndex, day) : null
  })
  const title = month.toLocaleDateString(locale, { month: 'long', year: 'numeric' })

  return (
    <section className="booking-calendar" aria-label={title}>
      <h4>{title}</h4>
      <div className="calendar-weekdays" aria-hidden="true">
        {weekdays.map((day, index) => <span key={`${title}-${day}-${index}`}>{day}</span>)}
      </div>
      <div className="calendar-days">
        {cells.map((date, index) => {
          if (!date) return <span className="calendar-blank" key={`${title}-blank-${index}`} />
          const disabled = date < today || !isAppointmentDateAvailable(date)
          const selected = isSameDay(date, selectedDate)
          return (
            <button
              className={selected ? 'selected' : ''}
              type="button"
              disabled={disabled}
              aria-label={date.toLocaleDateString(locale, { weekday: 'long', day: 'numeric', month: 'long' })}
              aria-pressed={selected}
              onClick={() => onSelectDate(date)}
              key={dateId(date)}
            >
              {date.getDate()}
            </button>
          )
        })}
      </div>
    </section>
  )
}

export function useAppointmentBooking() {
  const booking = useContext(AppointmentBookingContext)
  if (!booking) throw new Error('useAppointmentBooking deve essere usato dentro AppointmentBookingProvider')
  return booking
}

export function AppointmentBookingProvider({ children }) {
  const { t, i18n } = useTranslation()
  const locale = i18n.resolvedLanguage?.startsWith('en') ? 'en-GB' : 'it-IT'
  const weekdays = t('booking.weekdays', { returnObjects: true })
  const [bookingOpen, setBookingOpen] = useState(false)
  const [viewMonth, setViewMonth] = useState(() => firstDayOfMonth(new Date()))
  const [selectedDate, setSelectedDate] = useState(null)
  const [selectedTime, setSelectedTime] = useState('')
  const [confirmedBooking, setConfirmedBooking] = useState(null)
  const availableTimes = useMemo(() => getAppointmentTimes(selectedDate), [selectedDate])
  const currentMonth = firstDayOfMonth(new Date())
  const canGoToPreviousMonth = viewMonth.getTime() > currentMonth.getTime()

  const resetBookingDraft = () => {
    setSelectedDate(null)
    setSelectedTime('')
    setViewMonth(firstDayOfMonth(new Date()))
  }

  const openBooking = () => {
    resetBookingDraft()
    setBookingOpen(true)
  }

  const closeBooking = () => {
    setBookingOpen(false)
    resetBookingDraft()
  }

  useEffect(() => {
    if (!bookingOpen) return undefined
    const previousOverflow = document.body.style.overflow
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') closeBooking()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', closeOnEscape)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [bookingOpen])

  const chooseDate = (date) => {
    setSelectedDate(date)
    setSelectedTime('')
  }

  const requestAppointment = () => {
    if (!selectedDate || !selectedTime) return

    const requestedDate = new Date(selectedDate)
    setConfirmedBooking({ date: requestedDate, time: selectedTime })
    setBookingOpen(false)
    resetBookingDraft()

    toast(
      <div className="booking-toast">
        <span className="booking-toast__icon" aria-hidden="true"><CheckCircle2 /></span>
        <span className="booking-toast__copy">
          <small>Studio Taurino</small>
          <strong>{t('booking.toastTitle')}</strong>
          <span>
            {t('booking.toastTime', { date: requestedDate.toLocaleDateString(locale, { weekday: 'long', day: 'numeric', month: 'long' }), time: selectedTime })}
          </span>
          <em>{t('booking.toastDescription')}</em>
        </span>
      </div>,
      {
        ariaLabel: t('booking.toastAria'),
        icon: false,
      },
    )
  }

  const value = useMemo(() => ({ confirmedBooking, openBooking }), [confirmedBooking])

  return (
    <AppointmentBookingContext.Provider value={value}>
      {children}
      {bookingOpen && createPortal(
        (
          <div className="booking-modal-backdrop" onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeBooking()
          }}>
            <div className="booking-modal" role="dialog" aria-modal="true" aria-labelledby="booking-modal-title">
              <header className="booking-modal__header">
                <div>
                  <p>{t('booking.single')}</p>
                  <h3 id="booking-modal-title">{t('booking.title')}</h3>
                </div>
                <button className="booking-modal__close" type="button" aria-label={t('booking.close')} onClick={closeBooking}><X /></button>
              </header>

              <div className="booking-calendar-nav">
                <button type="button" aria-label={t('booking.previousMonth')} disabled={!canGoToPreviousMonth} onClick={() => setViewMonth((month) => addMonths(month, -1))}><ChevronLeft /></button>
                <p>{t('booking.selectAvailableDay')}</p>
                <button type="button" aria-label={t('booking.nextMonth')} onClick={() => setViewMonth((month) => addMonths(month, 1))}><ChevronRight /></button>
              </div>

              <div className="booking-calendars">
                <CalendarMonth month={viewMonth} selectedDate={selectedDate} onSelectDate={chooseDate} locale={locale} weekdays={weekdays} />
                <CalendarMonth month={addMonths(viewMonth, 1)} selectedDate={selectedDate} onSelectDate={chooseDate} locale={locale} weekdays={weekdays} />
              </div>

              <section className="booking-time-picker">
                <h4>{selectedDate ? t('booking.availableTimes', { date: selectedDate.toLocaleDateString(locale, { weekday: 'long', day: 'numeric', month: 'long' }) }) : t('booking.selectDayFirst')}</h4>
                <div className="booking-times">
                  {availableTimes.map((time) => (
                    <button
                      className={selectedTime === time ? 'selected' : ''}
                      type="button"
                      aria-pressed={selectedTime === time}
                      onClick={() => setSelectedTime(time)}
                      key={time}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </section>

              <footer className="booking-modal__footer">
                <div className="booking-summary">
                  <span>{t('booking.appointment')}</span>
                  <strong>{selectedDate ? selectedDate.toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' }) : t('booking.chooseDate')}{selectedTime ? ` · ${selectedTime}` : ''}</strong>
                </div>
                <button className="booking-confirm" type="button" disabled={!selectedDate || !selectedTime} onClick={requestAppointment}>{t('booking.confirm')}</button>
              </footer>
            </div>
          </div>
        ),
        document.body,
      )}
    </AppointmentBookingContext.Provider>
  )
}
