import { useEffect, useRef, useState } from 'react'

export default function AnimatedStatValue({ value }) {
  const target = Number.parseInt(value, 10)
  const suffix = value.replace(String(target), '')
  const [displayValue, setDisplayValue] = useState(0)
  const valueRef = useRef(null)

  useEffect(() => {
    const element = valueRef.current
    if (!element) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayValue(target)
      return undefined
    }

    let animationFrame = 0
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      const startedAt = performance.now()
      const duration = 1350
      const animate = (now) => {
        const progress = Math.min((now - startedAt) / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 3)
        setDisplayValue(Math.round(target * eased))
        if (progress < 1) animationFrame = window.requestAnimationFrame(animate)
      }
      animationFrame = window.requestAnimationFrame(animate)
      observer.unobserve(element)
    }, { threshold: 0.45 })

    observer.observe(element)
    return () => {
      observer.disconnect()
      if (animationFrame) window.cancelAnimationFrame(animationFrame)
    }
  }, [target])

  return <strong ref={valueRef} aria-label={value}>{displayValue}{suffix}</strong>
}
