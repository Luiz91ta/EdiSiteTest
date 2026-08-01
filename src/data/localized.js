import { SITE_PAGES } from './navigation'
import { newsItems } from './news'
import { studioServices } from './services'
import { SITE_STATS } from './stats'
import { teamMembers } from './team'

export function localizeNavigation(t) {
  return SITE_PAGES.map((page) => ({ ...page, label: t(`navigation.${page.id}`) }))
}

export function localizeStats(t) {
  const keyById = {
    'managed-buildings': 'managedBuildings',
    'experience-years': 'experienceYears',
    professionals: 'professionals',
  }
  return SITE_STATS.map((stat) => ({
    ...stat,
    homeLabel: t(`stats.${keyById[stat.id]}.home`),
    servicesLabel: t(`stats.${keyById[stat.id]}.services`),
  }))
}

export function localizeServices(t) {
  return studioServices.map((service) => ({
    ...service,
    ...t(`serviceItems.${service.id}`, { returnObjects: true }),
  }))
}

export function localizeTeam(t) {
  return teamMembers.map((member) => ({
    ...member,
    ...t(`teamMembers.${member.id}`, { returnObjects: true }),
  }))
}

export function localizeNews(t) {
  return newsItems.map((item) => ({
    ...item,
    ...t(`news.items.${item.slug}`, { returnObjects: true }),
  }))
}
