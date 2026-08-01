import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { localizeTeam } from '../data/localized'

export default function TeamPage() {
  const { t } = useTranslation()
  const teamMembers = localizeTeam(t)
  const founder = teamMembers.find((person) => person.featured) ?? teamMembers[0]
  const collaborators = teamMembers.filter((person) => person.id !== founder.id)
  const founderAreas = founder.expertise
    .split('·')
    .map((area) => area.trim())
    .filter(Boolean)

  return (
    <main className="inner-page team-page-view">
      <section className="team-hero" id={founder.id}>
        <div className="team-hero__stage">
          <div className="shell team-hero__grid">
            <div className="team-hero__copy" data-reveal="left">
              <p className="page-kicker">{t('teamPage.kicker')}</p>
              <h1>{t('teamPage.title')}<br /><span>{t('teamPage.titleAccent')}</span></h1>
              <p className="team-hero__lead">{t('teamPage.lead')}</p>
              <div className="team-hero__signature">
                <span>{t('teamPage.founder')}</span>
                <strong>{founder.given} {founder.family}</strong>
              </div>
            </div>

            <div className="team-hero__visual" data-reveal="right">
              <div className="team-hero__portrait">
                <img src={founder.image} alt={`${founder.given} ${founder.family}`} />
              </div>
              <span className="team-hero__portrait-label">{founder.role}</span>
            </div>
          </div>
        </div>

        <div className="team-hero__band">
          <div className="shell team-hero__band-grid">
            <div className="team-hero__founder" data-reveal="left">
              <span>{t('teamPage.administrator')}</span>
              <h2>{founder.given} <em>{founder.family}</em></h2>
              <p>{founder.description}</p>
            </div>

            <div className="team-hero__areas" data-reveal="right" aria-label={t('teamPage.expertiseLabel')}>
              {founderAreas.map((area, index) => (
                <div className="team-hero__area" key={area}>
                  <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                  <strong>{area}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="editorial-team">
        <div className="shell editorial-team__grid">
          {collaborators.map((person, index) => (
            <article
              id={person.id}
              className="editorial-member"
              data-reveal={index % 2 === 0 ? 'left' : 'right'}
              key={person.id}
            >
              <div className="editorial-member__portrait">
                <img src={person.image} alt={`${person.given} ${person.family}`} />
              </div>
              <div className="editorial-member__content">
                <div className="editorial-member__title">
                  <h2>{person.given} <span>{person.family}</span></h2>
                </div>
                <div className="editorial-member__meta">
                  <strong>{person.role}</strong>
                  <p>{person.expertise}</p>
                </div>
                <p className="editorial-member__description">{person.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="team-page-cta closing-cta" data-reveal="scale">
        <div className="shell">
          <p>{t('teamPage.ctaLead')}</p>
          <h2>{t('teamPage.ctaTitle')}</h2>
          <Link className="button button--gold" to="/#appuntamento">
            {t('common.requestAppointment')} <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  )
}
