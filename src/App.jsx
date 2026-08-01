import { useEffect, useRef, useState } from 'react'
import { Link, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import {
  ArrowUpRight,
  ChevronDown,
  Globe2,
  Mail,
  Phone,
} from 'lucide-react'
import ContactForm from './components/ContactForm'
import AnimatedStatValue from './components/AnimatedStatValue'
import { AppointmentBookingProvider } from './components/AppointmentBooking'
import HomeAppointment from './components/HomeAppointment'
import TeamCarousel from './components/TeamCarousel'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import NewsArticlePage from './pages/NewsArticlePage'
import NewsPage from './pages/NewsPage'
import QuotePage from './pages/QuotePage'
import ServicesPage from './pages/ServicesPage'
import TeamPage from './pages/TeamPage'
import { siteMedia } from './data/media'
import { SITE_PAGES } from './data/navigation'
import { localizeNavigation, localizeServices, localizeStats } from './data/localized'
import { LANGUAGES } from './i18n'
import {
  getPhoneHref,
  getWhatsAppHref,
  STUDIO_EMAIL,
  STUDIO_PHONE_PRIMARY,
  STUDIO_PHONE_SECONDARY,
  STUDIO_SOCIAL_LINKS,
} from './data/site'

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function LinkTriangle() {
  return <img className="link-arrow" src={siteMedia.icons.linkTriangle} alt="" aria-hidden="true" />
}

function Header() {
  const { t, i18n } = useTranslation()
  const [open, setOpen] = useState(false)
  const [languageOpen, setLanguageOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const location = useLocation()
  const navigate = useNavigate()
  const languageRef = useRef(null)
  const pages = localizeNavigation(t)
  const activeLanguage = i18n.resolvedLanguage?.startsWith('en') ? 'en' : 'it'

  useEffect(() => {
    const closeLanguageMenu = (event) => {
      if (event.key === 'Escape') setLanguageOpen(false)
      if (event.type === 'pointerdown' && !languageRef.current?.contains(event.target)) setLanguageOpen(false)
    }
    document.addEventListener('pointerdown', closeLanguageMenu)
    document.addEventListener('keydown', closeLanguageMenu)
    return () => {
      document.removeEventListener('pointerdown', closeLanguageMenu)
      document.removeEventListener('keydown', closeLanguageMenu)
    }
  }, [])

  const changeLanguage = (code) => {
    i18n.changeLanguage(code)
    setLanguageOpen(false)
  }
  useEffect(() => {
    let frame = 0
    const updateHeader = () => {
      frame = 0
      const y = Math.max(0, window.scrollY)
      setScrolled(y > 0)
      setScrollProgress(Math.min(y / 140, 1))
    }
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateHeader)
    }
    updateHeader()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    if (!open) return undefined

    const previousOverflow = document.body.style.overflow
    const pageRegions = [...document.querySelectorAll('.route-transition, .footer')]
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const handleResize = () => {
      if (window.innerWidth > 920) setOpen(false)
    }

    document.body.style.overflow = 'hidden'
    pageRegions.forEach((region) => region.setAttribute('inert', ''))
    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('resize', handleResize)

    return () => {
      document.body.style.overflow = previousOverflow
      pageRegions.forEach((region) => region.removeAttribute('inert'))
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('resize', handleResize)
    }
  }, [open])

  const navigateTo = (to) => {
    setOpen(false)
    if (to.startsWith('/#') && location.pathname === '/') {
      scrollTo(to.slice(2))
      return
    }
    if (to === '/' && location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    navigate(to)
  }

  const isActivePage = (path) => (
    (path === '/' && location.pathname === '/')
    || (path !== '/' && (location.pathname === path || location.pathname.startsWith(`${path}/`)))
  )

  return (
    <header
      className={`site-header ${scrolled ? 'is-scrolled' : ''} ${open ? 'menu-open' : ''}`}
      style={{
        '--scroll-progress': scrollProgress,
        '--header-background-alpha': scrollProgress * 0.92,
        '--header-shadow-alpha': scrollProgress * 0.14,
        '--header-blur': `${scrollProgress * 12}px`,
        '--navbar-reduction': `${scrollProgress * 36}px`,
        '--logo-width-reduction': `${scrollProgress * 36}px`,
        '--logo-height-reduction': `${scrollProgress * 28}px`,
        '--nav-font-reduction': `${scrollProgress * 7}px`,
        '--nav-gap-reduction': `${scrollProgress * 18}px`,
        '--mobile-navbar-reduction': `${scrollProgress * 22}px`,
        '--mobile-logo-width-reduction': `${scrollProgress * 26}px`,
        '--mobile-logo-height-reduction': `${scrollProgress * 24}px`,
        '--mobile-menu-reduction': `${scrollProgress * 6}px`,
      }}
    >
      <div className="shell navbar">
        <button className="brand" onClick={() => navigateTo('/')} aria-label={t('navigation.backHome')}>
          <img className="brand__logo" src={siteMedia.brand.logo} alt={t('common.studioFullName')} />
        </button>

        <nav className="desktop-nav" aria-label={t('navigation.mainLabel')}>
          {pages.map(({ label, path }) => (
            <button
              className={isActivePage(path) ? 'active' : ''}
              onClick={() => navigateTo(path)}
              key={path}
            >
              {label}
            </button>
          ))}
        </nav>

        <aside className="navbar-meta" aria-label={t('navigation.quickContacts')}>
          <a className="navbar-meta__contact" href={getPhoneHref(STUDIO_PHONE_PRIMARY)}><Phone aria-hidden="true" />{STUDIO_PHONE_PRIMARY}</a>
          <a className="navbar-meta__contact" href={`mailto:${STUDIO_EMAIL}`}><Mail aria-hidden="true" />{STUDIO_EMAIL}</a>
          <a className="navbar-meta__portal" href="https://www.miocondominio.eu/" target="_blank" rel="noreferrer">{t('navigation.portal')}</a>
        </aside>

        <div className="language-picker" ref={languageRef}>
          <button
            className="language-picker__trigger"
            type="button"
            aria-label={t('language.change')}
            aria-expanded={languageOpen}
            aria-haspopup="menu"
            onClick={() => setLanguageOpen((current) => !current)}
          >
            <Globe2 aria-hidden="true" />
            <span>{activeLanguage === 'it' ? 'IT' : 'EN'}</span>
            <ChevronDown aria-hidden="true" />
          </button>
          <div className={`language-picker__menu ${languageOpen ? 'is-open' : ''}`} role="menu" aria-label={t('language.label')}>
            {LANGUAGES.map((language) => (
              <button
                className={activeLanguage === language.code ? 'active' : ''}
                type="button"
                role="menuitemradio"
                aria-checked={activeLanguage === language.code}
                onClick={() => changeLanguage(language.code)}
                key={language.code}
              >
                <span>{language.shortLabel}</span>{t(language.labelKey)}
              </button>
            ))}
          </div>
        </div>

        <button
          className="menu-button"
          type="button"
          aria-controls="mobile-site-menu"
          aria-expanded={open}
          aria-label={open ? t('navigation.closeMenu') : t('navigation.openMenu')}
          onClick={() => setOpen((current) => !current)}
        >
          <span className="mobile-menu-icon" aria-hidden="true"><span /><span /></span>
        </button>
      </div>

      <nav
        id="mobile-site-menu"
        className={`mobile-nav ${open ? 'open' : ''}`}
        aria-label={t('navigation.mobileLabel')}
        aria-hidden={!open}
      >
        <div className="mobile-nav__inner">
          <div className="mobile-nav__pages">
            {pages.map(({ label, path }, index) => (
              <button
                className={`mobile-nav__item ${isActivePage(path) ? 'active' : ''}`}
                style={{
                  '--mobile-item-delay': `${150 + (index * 48)}ms`,
                  '--mobile-item-exit-delay': `${(pages.length - index - 1) * 24}ms`,
                }}
                onClick={() => navigateTo(path)}
                tabIndex={open ? 0 : -1}
                key={path}
              >
                {label}
              </button>
            ))}
          </div>

          <aside
            className="mobile-nav__meta mobile-nav__item"
            style={{ '--mobile-item-delay': '500ms', '--mobile-item-exit-delay': '0ms' }}
            aria-label={t('navigation.quickContacts')}
          >
            <a href={getPhoneHref(STUDIO_PHONE_PRIMARY)} tabIndex={open ? 0 : -1}><Phone aria-hidden="true" />{STUDIO_PHONE_PRIMARY}</a>
            <a href={`mailto:${STUDIO_EMAIL}`} tabIndex={open ? 0 : -1}><Mail aria-hidden="true" />{STUDIO_EMAIL}</a>
            <div className="mobile-language-switch" aria-label={t('language.change')}>
              {LANGUAGES.map((language, index) => (
                <span key={language.code}>
                  {index > 0 && <span aria-hidden="true">|</span>}
                  <button
                    className={activeLanguage === language.code ? 'active' : ''}
                    type="button"
                    aria-pressed={activeLanguage === language.code}
                    onClick={() => changeLanguage(language.code)}
                    tabIndex={open ? 0 : -1}
                  >
                    {language.shortLabel}
                  </button>
                </span>
              ))}
            </div>
            <a className="mobile-nav__portal" href="https://www.miocondominio.eu/" target="_blank" rel="noreferrer" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
              <span>{t('navigation.portal')}</span>
              <ArrowUpRight aria-hidden="true" />
            </a>
          </aside>
        </div>
      </nav>
    </header>
  )
}

function Hero() {
  const { t } = useTranslation()
  const heroRef = useRef(null)
  const videoRef = useRef(null)
  const loaderStartedAt = useRef(Date.now())
  const readyHandled = useRef(false)
  const hideLoaderTimer = useRef(null)
  const heroVisible = useRef(true)
  const mediaReady = useRef(false)
  const [videoReady, setVideoReady] = useState(false)
  const [showLoader, setShowLoader] = useState(true)

  const syncVideoPlayback = () => {
    const video = videoRef.current
    if (!video || !mediaReady.current) return
    const shouldPlay = heroVisible.current && document.visibilityState === 'visible'
    if (shouldPlay) {
      video.play().catch(() => {})
    } else {
      video.pause()
    }
  }

  const handleVideoReady = () => {
    if (readyHandled.current) return
    readyHandled.current = true
    mediaReady.current = true
    setVideoReady(true)
    syncVideoPlayback()
    const minimumDelay = Math.max(0, 650 - (Date.now() - loaderStartedAt.current))
    hideLoaderTimer.current = window.setTimeout(() => setShowLoader(false), minimumDelay + 380)
  }

  useEffect(() => {
    // Il poster rende gia completa la hero: su hosting statico non teniamo
    // bloccata l'interfaccia se il download del video e piu lento del previsto.
    const fallbackTimer = window.setTimeout(handleVideoReady, 4000)
    return () => {
      window.clearTimeout(fallbackTimer)
      if (hideLoaderTimer.current) window.clearTimeout(hideLoaderTimer.current)
    }
  }, [])

  useEffect(() => {
    const hero = heroRef.current
    if (!hero) return undefined

    const observer = new IntersectionObserver(([entry]) => {
      heroVisible.current = entry.isIntersecting && entry.intersectionRatio >= 0.3
      syncVideoPlayback()
    }, { threshold: [0, 0.3, 0.6] })

    const handleVisibilityChange = () => syncVideoPlayback()
    const handlePageShow = () => syncVideoPlayback()

    observer.observe(hero)
    document.addEventListener('visibilitychange', handleVisibilityChange)
    window.addEventListener('pageshow', handlePageShow)

    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      window.removeEventListener('pageshow', handlePageShow)
    }
  }, [])

  return (
    <section ref={heroRef} id="home" className="hero">
      <video
        ref={videoRef}
        className="hero__video"
        poster={siteMedia.hero.poster}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        onCanPlay={handleVideoReady}
        onError={handleVideoReady}
        aria-label={t('home.hero.videoLabel')}
      >
        <source src={siteMedia.hero.videoMobile} type="video/mp4" media="(max-width: 800px)" />
        <source src={siteMedia.hero.videoDesktop} type="video/mp4" />
      </video>
      <div className="hero__veil" />
      <div className="shell hero__content" data-reveal="up">
        <h1>{t('home.hero.titleLine1')}<br /><span>{t('home.hero.titleLine2')}</span></h1>
        <p className="hero__subtitle">{t('home.hero.subtitle')}</p>
        <Link className="button button--gold" to="/preventivo">{t('common.requestQuote')}</Link>
      </div>
      <button className="scroll-cue" onClick={() => scrollTo('chi-siamo')}>{t('home.hero.discover')} <LinkTriangle /></button>
      {showLoader && (
        <div className={`site-loader ${videoReady ? 'is-ready' : ''}`} role="status" aria-live="polite">
          <div className="site-loader__content">
            <span className="modern-spinner" aria-hidden="true" />
            <p>{t('home.hero.loading')}</p>
          </div>
        </div>
      )}
    </section>
  )
}

function Intro() {
  const { t } = useTranslation()
  const stats = localizeStats(t)
  return (
    <section id="chi-siamo" className="intro section-light">
      <div className="shell intro__heading" data-reveal="up">
        <h2>{t('home.intro.titleStart')} <span>{t('home.intro.titleAccent')}</span></h2>
        <p>{t('home.intro.description')}</p>
      </div>
      <div className="city-panorama" data-reveal="scale">
        <img src={siteMedia.home.cityPanorama} alt={t('home.intro.cityAlt')} />
      </div>
      <div className="shell stats-grid" data-reveal="up">
        {stats.map(({ id, value, homeLabel, icon }) => (
          <article className="stat" key={id}>
            <img className="stat__icon" src={icon} alt="" aria-hidden="true" />
            <AnimatedStatValue value={value} />
            <span>{homeLabel}</span>
          </article>
        ))}
      </div>
      <button className="text-link centered home-intro-cta" onClick={() => scrollTo('amministratrice')}>
        <span>{t('home.intro.cta')}</span>
        <LinkTriangle />
      </button>
    </section>
  )
}

function Administrator() {
  const { t } = useTranslation()
  return (
    <section id="amministratrice" className="administrator">
      <div className="shell administrator__grid">
        <div className="administrator__copy" data-reveal="left">
          <p className="eyebrow">{t('home.administrator.kicker')}</p>
          <h2>Egidia Taurino</h2>
          <p>{t('home.administrator.description')}</p>
          <button className="figma-link" onClick={() => scrollTo('appuntamento')}>{t('common.requestAppointment')} <LinkTriangle /></button>
        </div>
        <div className="administrator__visual" data-reveal="right">
          <div className="portrait-card portrait-card--large">
            <img src={siteMedia.home.administrator} alt={t('home.administrator.imageAlt')} />
          </div>
        </div>
      </div>
    </section>
  )
}

function Pillars() {
  const { t } = useTranslation()
  const paragraphs = t('home.pillars.paragraphs', { returnObjects: true })
  return (
    <section className="pillars">
      <div className="pillars__art" data-reveal="left">
        <p>{t('home.pillars.why')}</p>
        <div className="columns-art"><img src={siteMedia.home.columns} alt={t('home.pillars.imageAlt')} /></div>
      </div>
      <div className="pillars__copy" data-reveal="right">
        <p className="eyebrow light">{t('home.pillars.kicker')}</p>
        <h2>{t('home.pillars.title')}</h2>
        <p className="pillars__description">{paragraphs.map((paragraph, index) => <span key={paragraph}>{index > 0 && <br />}{paragraph}</span>)}</p>
        <button className="figma-link figma-link--light" onClick={() => scrollTo('servizi')}>{t('home.pillars.cta')} <LinkTriangle /></button>
      </div>
    </section>
  )
}

function Services() {
  const { t } = useTranslation()
  const services = localizeServices(t)
  return (
    <section id="servizi" className="services section-light">
      <div className="shell">
        <h2 className="section-title" data-reveal="up">{t('home.services.title')} <span>{t('home.services.titleAccent')}</span></h2>
        <div className="services-grid" data-reveal="up">
          {services.map(({ id, title, icon }) => (
            <article className="service" key={id}>
              <img className="service__icon" src={icon} alt="" aria-hidden="true" />
              <h3>{title}</h3>
            </article>
          ))}
        </div>
        <Link className="text-link centered services-home-cta" to="/servizi"><span>{t('home.services.cta')}</span><LinkTriangle /></Link>
      </div>
    </section>
  )
}

function Team() {
  const { t } = useTranslation()
  const navigate = useNavigate()

  return (
    <section id="team" className="team-section">
      <div className="shell">
        <h2 className="section-title section-title--light" data-reveal="up">{t('home.team.title')}</h2>
        <p className="team-subtitle" data-reveal="up">{t('home.team.subtitle')}</p>
        <TeamCarousel
          showRoles
          onMemberClick={(person) => navigate(`/team#${person.id}`)}
        />
        <button className="figma-link figma-link--light team-cta" onClick={() => scrollTo('appuntamento')}>{t('common.requestAppointment')} <LinkTriangle /></button>
      </div>
    </section>
  )
}

function Footer() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const pages = localizeNavigation(t)

  return (
    <footer id="contatti" className="footer">
      <div className="shell footer__main">
        <div className="footer__details" data-reveal="left">
          <div className="footer-brand"><h2>{t('common.contacts')}</h2></div>
          <div className="detail-block"><h3><img className="footer-icon" src={siteMedia.icons.footer.mail} alt="" aria-hidden="true" />{t('common.email')}</h3><a href={`mailto:${STUDIO_EMAIL}`}>{STUDIO_EMAIL}</a></div>
          <div className="detail-block"><h3><img className="footer-icon" src={siteMedia.icons.footer.telephone} alt="" aria-hidden="true" />{t('common.phone')}</h3><a href={getPhoneHref(STUDIO_PHONE_PRIMARY)}>{STUDIO_PHONE_PRIMARY}</a><a href={getPhoneHref(STUDIO_PHONE_SECONDARY)}>{STUDIO_PHONE_SECONDARY}</a></div>
          <div className="detail-block"><h3><img className="footer-icon" src={siteMedia.icons.footer.marker} alt="" aria-hidden="true" />{t('common.addressLabel')}</h3><p>{t('common.address')}</p></div>
          <div className="detail-block"><h3><img className="footer-icon" src={siteMedia.icons.footer.web} alt="" aria-hidden="true" />{t('common.social')}</h3><div className="socials"><a href={STUDIO_SOCIAL_LINKS.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><img src={siteMedia.icons.footer.facebook} alt="" aria-hidden="true" /></a><a href={STUDIO_SOCIAL_LINKS.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><img src={siteMedia.icons.footer.instagram} alt="" aria-hidden="true" /></a><a href={STUDIO_SOCIAL_LINKS.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><img src={siteMedia.icons.footer.linkedin} alt="" aria-hidden="true" /></a><a href={getWhatsAppHref()} target="_blank" rel="noreferrer" aria-label="WhatsApp"><img src={siteMedia.icons.footer.whatsapp} alt="" aria-hidden="true" /></a></div></div>
        </div>
        <ContactForm />
      </div>
      <div className="shell footer__bottom" data-reveal="up">
        <button className="brand footer__brand" onClick={() => navigate('/')}><img className="brand__logo" src={siteMedia.brand.logo} alt={t('common.studioFullName')} /></button>
        <nav aria-label={t('navigation.footerLabel')}>
          {pages.map(({ label, path }) => <Link to={path} key={path}>{label}</Link>)}
        </nav>
        <a
          className="footer__credit"
          href="https://it.linkedin.com/in/luis-olimpio"
          target="_blank"
          rel="noreferrer"
          aria-label={t('home.footer.creatorLabel')}
        >
          <span>{t('home.footer.websiteBy')} <strong>Luis Olimpio</strong></span>
          <img src={siteMedia.icons.footer.linkedin} alt="" aria-hidden="true" />
        </a>
      </div>
    </footer>
  )
}

function HomePage() {
  return (
    <main>
      <Hero />
      <Intro />
      <Administrator />
      <Pillars />
      <Services />
      <Team />
      <HomeAppointment />
    </main>
  )
}

export default function App() {
  const location = useLocation()

  const routeComponents = {
    home: HomePage,
    about: AboutPage,
    services: ServicesPage,
    team: TeamPage,
    news: NewsPage,
    contact: ContactPage,
    quote: QuotePage,
  }

  useEffect(() => {
    const preventImageDrag = (event) => {
      if (event.target instanceof HTMLImageElement) event.preventDefault()
    }
    document.addEventListener('dragstart', preventImageDrag)
    return () => document.removeEventListener('dragstart', preventImageDrag)
  }, [])

  useEffect(() => {
    const scrollFrame = window.requestAnimationFrame(() => {
      if (location.hash) {
        const target = document.getElementById(location.hash.slice(1))
        if (target) target.scrollIntoView({ behavior: 'auto', block: 'start' })
      } else {
        window.scrollTo(0, 0)
      }
    })

    const elements = [...document.querySelectorAll('[data-reveal]')]
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      elements.forEach((element) => element.classList.add('is-visible'))
      return () => window.cancelAnimationFrame(scrollFrame)
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      })
    }, { threshold: 0.16, rootMargin: '0px 0px -7% 0px' })
    elements.forEach((element) => observer.observe(element))
    return () => {
      window.cancelAnimationFrame(scrollFrame)
      observer.disconnect()
    }
  }, [location.pathname, location.hash])

  return (
    <AppointmentBookingProvider>
      <ToastContainer
        position="bottom-right"
        autoClose={4800}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnFocusLoss
        pauseOnHover
        theme="light"
        toastClassName="studio-toast"
        progressClassName="studio-toast__progress"
      />
      <Header />
      <div className="route-transition" key={location.pathname}>
        <Routes location={location}>
          {SITE_PAGES.map(({ id, path }) => {
            const PageComponent = routeComponents[id]
            return PageComponent ? <Route path={path} element={<PageComponent />} key={path} /> : null
          })}
          <Route path="/news/:slug" element={<NewsArticlePage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </div>
      <Footer />
    </AppointmentBookingProvider>
  )
}
