import { ArrowLeft, CalendarDays } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import NewsImage from '../components/NewsImage'
import { localizeNews } from '../data/localized'

export default function NewsArticlePage() {
  const { t } = useTranslation()
  const { slug } = useParams()
  const newsItems = localizeNews(t)
  const item = newsItems.find((news) => news.slug === slug && !news.sourceUrl)

  if (!item) {
    return (
      <main className="inner-page news-article-page">
        <section className="news-not-found">
          <div className="shell">
            <p className="page-kicker">{t('common.news')}</p>
            <h1>{t('news.article.notFound')}</h1>
            <Link className="news-read-link" to="/news"><ArrowLeft aria-hidden="true" /> {t('news.article.backAll')}</Link>
          </div>
        </section>
      </main>
    )
  }

  return (
    <main className="inner-page news-article-page">
      <article>
        <header className="news-article__header">
          <div className="shell">
            <nav className="breadcrumbs news-article__breadcrumbs" aria-label={t('news.article.breadcrumbLabel')} data-reveal="up">
              <Link to="/">{t('navigation.home')}</Link><span>/</span><Link to="/news">{t('navigation.news')}</Link><span>/</span><strong>{t('news.article.article')}</strong>
            </nav>
            <div className="news-article__heading" data-reveal="up">
              <p className="page-kicker">{item.category || t('news.article.studioNews')}</p>
              <h1>{item.title}</h1>
              {item.subtitle && <p>{item.subtitle}</p>}
              {item.date && <time><CalendarDays aria-hidden="true" />{item.date}</time>}
            </div>
          </div>
        </header>

        <div className="shell news-article__hero" data-reveal="scale">
          <NewsImage item={item} eager />
        </div>

        <div className="shell news-article__layout">
          <aside data-reveal="left">
            <span>Studio Taurino</span>
            <p>{t('news.article.aside')}</p>
            <Link to="/news"><ArrowLeft aria-hidden="true" /> {t('news.article.allNews')}</Link>
          </aside>
          <div className="news-article__body" data-reveal="up">
            {item.longDescription.map((paragraph, index) => (
              <p className={index === 0 ? 'news-article__lead' : ''} key={`${item.slug}-${index}`}>{paragraph}</p>
            ))}
            <div className="news-article__note">
              <strong>{t('news.article.note')}</strong>
              <p>{t('news.article.noteText')}</p>
            </div>
          </div>
        </div>
      </article>

      <section className="news-article__cta">
        <div className="shell">
          <p>{t('news.article.ctaLead')}</p>
          <h2>{t('news.article.ctaTitle')}</h2>
          <Link className="button button--gold" to="/contatti">{t('news.article.ctaAction')}</Link>
        </div>
      </section>
    </main>
  )
}
