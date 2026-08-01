import { useEffect, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { localizeTeam } from '../data/localized'

function getCardsPerPage() {
  if (typeof window === 'undefined') return 5
  if (window.innerWidth >= 1440) return 5
  if (window.innerWidth >= 1160) return 4
  if (window.innerWidth >= 880) return 3
  if (window.innerWidth >= 600) return 2
  return 1
}

function initialSlideIndex() {
  const perPage = getCardsPerPage()
  const pageCount = Math.ceil(5 / perPage)
  if (pageCount <= 1) return 0
  return 1
}

export default function TeamCarousel({
  className = '',
  labelledBy,
  showRoles = false,
  onMemberClick,
}) {
  const { t, i18n } = useTranslation()
  const teamMembers = useMemo(() => localizeTeam(t), [t, i18n.resolvedLanguage])
  const defaultTeamMemberIndex = Math.max(0, teamMembers.findIndex((member) => member.featured))
  const [cardsPerPage, setCardsPerPage] = useState(getCardsPerPage)
  const [slideIndex, setSlideIndex] = useState(initialSlideIndex)
  const [focusedMember, setFocusedMember] = useState(defaultTeamMemberIndex)
  const [transitionEnabled, setTransitionEnabled] = useState(true)
  const [hoverPaused, setHoverPaused] = useState(false)
  const [focusPaused, setFocusPaused] = useState(false)
  const [longPressPaused, setLongPressPaused] = useState(false)
  const [gesturePaused, setGesturePaused] = useState(false)
  const [isInView, setIsInView] = useState(false)
  const carouselRef = useRef(null)
  const longPressTimer = useRef(null)
  const swipeStart = useRef(null)
  const didSwipe = useRef(false)

  const pages = useMemo(() => {
    const result = []
    for (let index = 0; index < teamMembers.length; index += cardsPerPage) {
      result.push(teamMembers.slice(index, index + cardsPerPage).map((person, pageIndex) => ({
        person,
        memberIndex: index + pageIndex,
      })))
    }
    return result
  }, [cardsPerPage, teamMembers])

  const hasMultiplePages = pages.length > 1
  const loopedPages = useMemo(() => {
    if (!hasMultiplePages) return [{ id: 'page-0', people: pages[0] ?? [] }]
    return [
      { id: 'clone-last', people: pages[pages.length - 1] },
      ...pages.map((people, index) => ({ id: `page-${index}`, people })),
      { id: 'clone-first', people: pages[0] },
    ]
  }, [hasMultiplePages, pages])

  const isPaused = hoverPaused || focusPaused || longPressPaused || gesturePaused
  const activePage = Math.floor(focusedMember / cardsPerPage)
  const cardGap = 24
  const cardBasis = `calc(${100 / cardsPerPage}% - ${(cardGap * (cardsPerPage - 1)) / cardsPerPage}px)`

  useEffect(() => {
    let frame = 0
    const onResize = () => {
      if (frame) window.cancelAnimationFrame(frame)
      frame = window.requestAnimationFrame(() => setCardsPerPage(getCardsPerPage()))
    }
    window.addEventListener('resize', onResize, { passive: true })
    return () => {
      window.removeEventListener('resize', onResize)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    setTransitionEnabled(false)
    const focusedPage = Math.min(Math.floor(focusedMember / cardsPerPage), pages.length - 1)
    setSlideIndex(hasMultiplePages ? focusedPage + 1 : 0)
    const frame = window.requestAnimationFrame(() => setTransitionEnabled(true))
    return () => window.cancelAnimationFrame(frame)
  }, [cardsPerPage, hasMultiplePages, pages.length])

  useEffect(() => {
    if (teamMembers.length < 2 || isPaused || !isInView) return undefined
    const timer = window.setTimeout(() => {
      const nextMember = (focusedMember + 1) % teamMembers.length
      const currentPage = Math.floor(focusedMember / cardsPerPage)
      const nextPage = Math.floor(nextMember / cardsPerPage)

      setTransitionEnabled(true)
      setFocusedMember(nextMember)

      if (hasMultiplePages && nextPage !== currentPage) {
        const wrapsToFirstPage = currentPage === pages.length - 1 && nextPage === 0
        setSlideIndex(wrapsToFirstPage ? pages.length + 1 : nextPage + 1)
      }
    }, 3000)
    return () => window.clearTimeout(timer)
  }, [cardsPerPage, focusedMember, hasMultiplePages, isInView, isPaused, pages.length])

  useEffect(() => {
    const carousel = carouselRef.current
    if (!carousel) return undefined

    const observer = new IntersectionObserver(([entry]) => {
      setIsInView(entry.isIntersecting && entry.intersectionRatio >= 0.35)
    }, { threshold: [0, 0.35, 0.65] })

    observer.observe(carousel)
    return () => observer.disconnect()
  }, [])

  useEffect(() => () => {
    if (longPressTimer.current) window.clearTimeout(longPressTimer.current)
  }, [])

  const jumpWithoutTransition = (target) => {
    setTransitionEnabled(false)
    setSlideIndex(target)
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => setTransitionEnabled(true))
    })
  }

  const handleTransitionEnd = (event) => {
    if (event.target !== event.currentTarget || event.propertyName !== 'transform' || !hasMultiplePages) return
    if (slideIndex === 0) jumpWithoutTransition(pages.length)
    if (slideIndex === pages.length + 1) jumpWithoutTransition(1)
  }

  const startLongPress = (event) => {
    if (event.pointerType === 'mouse') return
    if (longPressTimer.current) window.clearTimeout(longPressTimer.current)
    longPressTimer.current = window.setTimeout(() => setLongPressPaused(true), 400)
  }

  const stopLongPress = () => {
    if (longPressTimer.current) window.clearTimeout(longPressTimer.current)
    longPressTimer.current = null
    setLongPressPaused(false)
  }

  const focusCard = (memberIndex) => {
    setFocusedMember(memberIndex)
    const targetPage = Math.floor(memberIndex / cardsPerPage)
    if (hasMultiplePages && targetPage !== activePage) {
      setTransitionEnabled(true)
      setSlideIndex(targetPage + 1)
    }
  }

  const movePage = (direction) => {
    if (!hasMultiplePages) return
    const currentPage = Math.floor(focusedMember / cardsPerPage)
    const targetPage = (currentPage + direction + pages.length) % pages.length
    const wrapsForward = direction > 0 && currentPage === pages.length - 1
    const wrapsBackward = direction < 0 && currentPage === 0

    setTransitionEnabled(true)
    setFocusedMember(Math.min(targetPage * cardsPerPage, teamMembers.length - 1))
    setSlideIndex(wrapsForward ? pages.length + 1 : wrapsBackward ? 0 : targetPage + 1)
  }

  const startSwipe = (event) => {
    if (event.pointerType === 'mouse') return
    swipeStart.current = { x: event.clientX, y: event.clientY, pointerId: event.pointerId }
    didSwipe.current = false
    setGesturePaused(true)
    event.currentTarget.setPointerCapture?.(event.pointerId)
  }

  const trackSwipe = (event) => {
    const start = swipeStart.current
    if (!start || start.pointerId !== event.pointerId) return
    const horizontalDistance = Math.abs(event.clientX - start.x)
    const verticalDistance = Math.abs(event.clientY - start.y)
    if (horizontalDistance > 10 && horizontalDistance > verticalDistance) didSwipe.current = true
  }

  const finishSwipe = (event, cancelled = false) => {
    const start = swipeStart.current
    if (!start || start.pointerId !== event.pointerId) return
    const deltaX = event.clientX - start.x
    const deltaY = event.clientY - start.y
    const isHorizontalSwipe = !cancelled && Math.abs(deltaX) >= 46 && Math.abs(deltaX) > Math.abs(deltaY) * 1.15

    if (isHorizontalSwipe) {
      didSwipe.current = true
      movePage(deltaX < 0 ? 1 : -1)
    }

    swipeStart.current = null
    setGesturePaused(false)
    stopLongPress()
    event.currentTarget.releasePointerCapture?.(event.pointerId)
    window.requestAnimationFrame(() => { didSwipe.current = false })
  }

  return (
    <div
      ref={carouselRef}
      className={`team-carousel ${className}`.trim()}
      data-reveal="up"
      role="region"
      aria-roledescription={t('accessibility.carousel')}
      aria-label={labelledBy ? undefined : t('accessibility.teamCarousel')}
      aria-labelledby={labelledBy}
      onMouseEnter={() => setHoverPaused(true)}
      onMouseLeave={() => setHoverPaused(false)}
      onFocusCapture={() => setFocusPaused(true)}
      onBlurCapture={() => setFocusPaused(false)}
      onPointerDownCapture={startSwipe}
      onPointerMoveCapture={trackSwipe}
      onPointerUpCapture={(event) => finishSwipe(event)}
      onPointerCancelCapture={(event) => finishSwipe(event, true)}
      onClickCapture={(event) => {
        if (!didSwipe.current) return
        event.preventDefault()
        event.stopPropagation()
      }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') {
          event.preventDefault()
          movePage(-1)
        }
        if (event.key === 'ArrowRight') {
          event.preventDefault()
          movePage(1)
        }
      }}
    >
      <div
        className={`team-track ${transitionEnabled ? '' : 'without-transition'}`}
        style={{ transform: `translate3d(-${slideIndex * 100}%,0,0)` }}
        onTransitionEnd={handleTransitionEnd}
      >
        {loopedPages.map((page) => (
          <div className="team-page" style={{ '--team-card-basis': cardBasis }} key={page.id}>
            {page.people.map(({ person, memberIndex }) => (
              <article
                className={`team-member ${memberIndex === focusedMember ? 'is-active' : ''}`}
                key={`${page.id}-${person.id}`}
                tabIndex="0"
                aria-current={memberIndex === focusedMember ? 'true' : undefined}
                onClick={() => {
                  focusCard(memberIndex)
                  onMemberClick?.(person)
                }}
                onKeyDown={(event) => {
                  if (event.key !== 'Enter' && event.key !== ' ') return
                  event.preventDefault()
                  focusCard(memberIndex)
                  onMemberClick?.(person)
                }}
                onMouseEnter={() => focusCard(memberIndex)}
                onPointerDown={(event) => {
                  focusCard(memberIndex)
                  startLongPress(event)
                }}
                onPointerUp={stopLongPress}
                onPointerCancel={stopLongPress}
                onPointerLeave={stopLongPress}
              >
                <div className="avatar"><img src={person.image} alt={`${person.given} ${person.family}`} /></div>
                <h3><span>{person.given}</span> {person.family}</h3>
                {showRoles && (
                  <p className="team-member__role" aria-hidden={memberIndex !== focusedMember}>
                    {person.role}
                  </p>
                )}
              </article>
            ))}
          </div>
        ))}
      </div>

      {hasMultiplePages && (
        <div className="team-pagination" aria-label={t('accessibility.teamPages')}>
          {pages.map((_, index) => (
            <button
              className={activePage === index ? 'active' : ''}
              type="button"
              aria-label={t('accessibility.goToPage', { page: index + 1 })}
              aria-current={activePage === index ? 'true' : undefined}
              onClick={() => {
                setTransitionEnabled(true)
                setFocusedMember(index * cardsPerPage)
                setSlideIndex(index + 1)
              }}
              key={`team-dot-${index}`}
            />
          ))}
        </div>
      )}
    </div>
  )
}
