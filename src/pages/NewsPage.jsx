import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import NewsImage from '../components/NewsImage'
import { getNewsHref, getNewsSummary } from '../data/news'
import { localizeNews } from '../data/localized'
import { siteMedia } from '../data/media'

const INITIAL_ARCHIVE_COUNT = 3
const ARCHIVE_BATCH_SIZE = 6
const featuredBookUrl = 'https://www.libricondominio.it/quorum-rosa/'

function NewsLink({ item, className, children, ...props }) {
  const href = getNewsHref(item)
  if (item.sourceUrl) {
    return (
      <a className={className} href={href} target="_blank" rel="noreferrer" {...props}>
        {children}
      </a>
    )
  }
  return <Link className={className} to={href} {...props}>{children}</Link>
}

function ReadIcon({ external }) {
  return external ? <ArrowUpRight aria-hidden="true" /> : <ArrowRight aria-hidden="true" />
}

function LatestNewsCard({ item, duplicate = false }) {
  const { t } = useTranslation()
  const linkProps = duplicate ? { tabIndex: -1 } : {}

  return (
    <article className="news-gallery__card">
      <NewsLink item={item} className="news-gallery__visual" {...linkProps}>
        <NewsImage item={item} />
      </NewsLink>
      <div className="news-gallery__meta">
        <span>{item.category || t('common.news')}</span>
        {item.date && <time>{item.date}</time>}
      </div>
      <h3><NewsLink item={item} {...linkProps}>{item.title}</NewsLink></h3>
      {item.subtitle && <h4>{item.subtitle}</h4>}
      <p>{getNewsSummary(item, 135)}</p>
      <NewsLink
        item={item}
        className="news-gallery__read-link"
        aria-label={t('news.readLabel', { title: item.title })}
        {...linkProps}
      >
        <ReadIcon external={Boolean(item.sourceUrl)} />
      </NewsLink>
    </article>
  )
}

function LatestNewsGallery({ items }) {
  const { t } = useTranslation()
  const latestItems = items.slice(0, 4)
  const trackRef = useRef(null)
  const touchStartX = useRef(null)
  const blockedClick = useRef(false)
  const resumeTimer = useRef(null)
  const [interactionPaused, setInteractionPaused] = useState(false)

  useEffect(() => () => {
    if (resumeTimer.current) window.clearTimeout(resumeTimer.current)
  }, [])

  const moveGallery = (direction) => {
    const animation = trackRef.current?.getAnimations().find(({ animationName }) => animationName === 'news-gallery-loop')
    if (!animation || !latestItems.length) return
    const duration = Number(animation.effect?.getTiming().duration) || 54000
    const currentTime = Number(animation.currentTime) || 0
    const cardStep = duration / latestItems.length
    const currentCard = Math.round(currentTime / cardStep)
    const targetTime = ((currentCard + direction) * cardStep + duration) % duration

    if (resumeTimer.current) window.clearTimeout(resumeTimer.current)
    animation.pause()
    animation.currentTime = targetTime
    setInteractionPaused(true)
    resumeTimer.current = window.setTimeout(() => {
      setInteractionPaused(false)
      window.requestAnimationFrame(() => animation.play())
    }, 900)
  }

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0]?.clientX ?? null
    blockedClick.current = false
    setInteractionPaused(true)
  }

  const handleTouchEnd = (event) => {
    const endX = event.changedTouches[0]?.clientX
    if (touchStartX.current !== null && typeof endX === 'number') {
      const delta = endX - touchStartX.current
      if (Math.abs(delta) >= 45) {
        blockedClick.current = true
        moveGallery(delta < 0 ? 1 : -1)
      }
    }
    touchStartX.current = null
    window.setTimeout(() => setInteractionPaused(false), 180)
  }

  const handleClickCapture = (event) => {
    if (!blockedClick.current) return
    event.preventDefault()
    event.stopPropagation()
    blockedClick.current = false
  }

  if (!latestItems.length) return null

  return (
    <div className="shell news-gallery" data-reveal="up">
      <div
        className={`news-gallery__viewport ${interactionPaused ? 'is-paused' : ''}`}
        role="region"
        aria-roledescription={t('news.carouselRole')}
        aria-label={t('news.carouselLabel')}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={() => setInteractionPaused(false)}
        onClickCapture={handleClickCapture}
      >
        <div
          ref={trackRef}
          className="news-gallery__track"
          style={{ '--latest-news-count': latestItems.length }}
        >
          <div className="news-gallery__group">
            {latestItems.map((item) => (
              <LatestNewsCard item={item} key={item.slug} />
            ))}
          </div>
          <div className="news-gallery__group" aria-hidden="true">
            {latestItems.map((item) => (
              <LatestNewsCard item={item} duplicate key={`duplicate-${item.slug}`} />
            ))}
          </div>
        </div>
      </div>
      <div className="news-gallery__controls" aria-label={t('news.controls')}>
        <button type="button" onClick={() => moveGallery(-1)} aria-label={t('news.previous')}>
          <ChevronLeft aria-hidden="true" />
        </button>
        <button type="button" onClick={() => moveGallery(1)} aria-label={t('news.next')}>
          <ChevronRight aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}

function NewsArchive({ items }) {
  const { t } = useTranslation()
  const [visibleCount, setVisibleCount] = useState(() => Math.min(INITIAL_ARCHIVE_COUNT, items.length))
  const visibleItems = items.slice(0, visibleCount)
  const hasMore = visibleCount < items.length

  return (
    <>
      <div className="shell news-grid">
        {visibleItems.map((item, index) => (
          <article
            className="news-card"
            style={{ '--news-card-order': index % ARCHIVE_BATCH_SIZE }}
            key={item.slug}
          >
            <NewsLink item={item} className="news-card__visual">
              <NewsImage item={item} />
              <span className="news-card__number">{String(index + 1).padStart(2, '0')}</span>
            </NewsLink>
            <div className="news-card__body">
              <div className="news-card__meta">
                <span>{item.category || t('common.news')}</span>
                {item.date && <time>{item.date}</time>}
              </div>
              <h3>{item.title}</h3>
              {item.subtitle && <h4>{item.subtitle}</h4>}
              <p>{getNewsSummary(item)}</p>
              <NewsLink item={item} className="news-read-link">
                {item.sourceUrl ? t('news.externalSource') : t('news.continueReading')}
                <ReadIcon external={Boolean(item.sourceUrl)} />
              </NewsLink>
            </div>
          </article>
        ))}
      </div>
      {hasMore && (
        <div className="shell news-load-more">
          <button
            className="text-link"
            type="button"
            onClick={() => setVisibleCount((count) => Math.min(count + ARCHIVE_BATCH_SIZE, items.length))}
          >
            {t('news.loadMore')}
            <img className="link-arrow" src={siteMedia.icons.linkTriangle} alt="" aria-hidden="true" />
          </button>
        </div>
      )}
    </>
  )
}

export default function NewsPage() {
  const { t } = useTranslation()
  const articles = localizeNews(t)

  return (
    <main className="inner-page news-page-view">
      <section className="news-latest news-latest--hero">
        <div className="shell news-latest__heading" data-reveal="up">
          <p className="page-kicker">{t('news.latestKicker')}</p>
          <h2>{t('news.latestTitle')}<br /><span>{t('news.latestAccent')}</span></h2>
        </div>
        <LatestNewsGallery items={articles} />
      </section>

      <section className="news-featured news-featured--book" id="news-in-evidenza">
        <div className="shell news-featured__grid">
          <a
            className="news-featured__visual news-featured__visual--book"
            href={featuredBookUrl}
            target="_blank"
            rel="noreferrer"
            data-reveal="left"
            aria-label={t('news.featuredBookAria')}
          >
            <img
              src={siteMedia.news.featuredBook}
              alt={t('news.featuredBookAlt')}
            />
            <span>Quorum Rosa</span>
          </a>
          <article className="news-featured__content" data-reveal="right">
            <div className="news-card__meta">
              <span>{t('news.featuredBookLabel')}</span>
            </div>
            <h2>{t('news.featuredBookTitle')}</h2>
            <h3>{t('news.featuredBookSubtitle')}</h3>
            <p>{t('news.featuredBookDescription')}</p>
            <a
              className="news-read-link"
              href={featuredBookUrl}
              target="_blank"
              rel="noreferrer"
            >
              {t('news.featuredBookAction')}
              <ArrowUpRight aria-hidden="true" />
            </a>
          </article>
        </div>
      </section>

      <section className="news-hero">
        <div className="news-hero__visual" data-reveal="left">
          <img src={siteMedia.news.hero} alt={t('news.heroAlt')} />
          <div className="news-hero__image-copy">
            <span>Studio Taurino</span>
            <strong>{t('news.heroImageText')}</strong>
          </div>
        </div>
        <div className="news-hero__content">
          <div className="news-hero__heading" data-reveal="right">
            <p className="page-kicker">{t('news.heroKicker')}</p>
            <h1>{t('news.heroTitle')}<br /><em>{t('news.heroAccent')}</em></h1>
            <p className="news-hero__lead">{t('news.heroLead')}</p>
            <Link className="news-hero__scroll-link" to="#archivio-news">
              {t('news.discover')} <ArrowDown aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="news-archive" id="archivio-news">
        <div className="shell news-archive__heading" data-reveal="up">
          <p className="page-kicker">{t('news.archiveKicker')}</p>
          <h2>{t('news.archiveTitle')}<br /><span>{t('news.archiveAccent')}</span></h2>
          <p>{t('news.archiveLead')}</p>
        </div>
        <NewsArchive items={articles} />
      </section>

      <section className="news-cta closing-cta" data-reveal="scale">
        <div className="shell">
          <p>{t('news.ctaLead')}</p>
          <h2>{t('news.ctaTitle')}</h2>
          <Link className="button button--gold" to="/contatti">{t('news.ctaAction')} <ArrowRight aria-hidden="true" /></Link>
        </div>
      </section>
    </main>
  )
}
