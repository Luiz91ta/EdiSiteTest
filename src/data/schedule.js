/*
 * Configurazione unica degli orari dello Studio e degli appuntamenti.
 *
 * Ogni giorno usa il numero restituito da Date.getDay():
 * 0 = domenica, 1 = lunedì, ... 6 = sabato.
 *
 * È possibile inserire più fasce nello stesso giorno, ad esempio:
 * 1: [{ start: '09:00', end: '12:30' }, { start: '16:00', end: '19:00' }]
 *
 * Gli orari di apertura alimentano il sottotitolo della Home. Gli orari degli
 * appuntamenti alimentano sia il sottotitolo sia giorni e slot del calendario.
 */
export const STUDIO_OPENING_HOURS = {
  1: [{ start: '17:00', end: '20:00' }],
  2: [{ start: '09:00', end: '12:30' }],
  3: [{ start: '17:00', end: '20:00' }],
  4: [{ start: '09:00', end: '12:30' }],
  5: [{ start: '09:00', end: '16:00' }],
}

export const APPOINTMENT_HOURS = {
  1: [{ start: '17:00', end: '20:00' }],
  2: [{ start: '09:00', end: '12:30' }],
  3: [{ start: '17:00', end: '20:00' }],
  4: [{ start: '09:00', end: '12:30' }],
  5: [{ start: '09:00', end: '16:00' }],
}

export const APPOINTMENT_SLOT_MINUTES = 30

// Date eccezionalmente non prenotabili, nel formato AAAA-MM-GG.
export const APPOINTMENT_CLOSED_DATES = []

function timeToMinutes(time) {
  const [hours, minutes] = time.split(':').map(Number)
  return (hours * 60) + minutes
}

function minutesToTime(minutes) {
  const hours = String(Math.floor(minutes / 60)).padStart(2, '0')
  const remainder = String(minutes % 60).padStart(2, '0')
  return `${hours}:${remainder}`
}

function localDateKey(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function rangesKey(ranges) {
  return ranges.map(({ start, end }) => `${start}-${end}`).join('|')
}

function formatRanges(ranges) {
  return ranges.map(({ start, end }) => `${start}–${end}`).join(', ')
}

export function formatWeeklySchedule(schedule, dayLabels = ['Dom', 'Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab']) {
  const groups = []

  dayLabels.forEach((dayLabel, day) => {
    const ranges = schedule[day]
    if (!ranges?.length) return
    const key = rangesKey(ranges)
    const existingGroup = groups.find((group) => group.key === key)

    if (existingGroup) {
      existingGroup.days.push(dayLabel)
    } else {
      groups.push({ key, days: [dayLabel], ranges })
    }
  })

  return groups
    .map(({ days, ranges }) => `${days.join('/')}: ${formatRanges(ranges)}`)
    .join('. ')
}

export function isAppointmentDateAvailable(date) {
  if (!date || APPOINTMENT_CLOSED_DATES.includes(localDateKey(date))) return false
  return Boolean(APPOINTMENT_HOURS[date.getDay()]?.length)
}

export function getAppointmentTimes(date) {
  if (!isAppointmentDateAvailable(date)) return []

  return APPOINTMENT_HOURS[date.getDay()].flatMap(({ start, end }) => {
    const times = []
    const startMinutes = timeToMinutes(start)
    const endMinutes = timeToMinutes(end)

    for (let minutes = startMinutes; minutes < endMinutes; minutes += APPOINTMENT_SLOT_MINUTES) {
      times.push(minutesToTime(minutes))
    }

    return times
  })
}
