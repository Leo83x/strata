import React, { useEffect, useRef, useState } from 'react'

interface RevealProps {
  children: React.ReactNode
  delay?: number
  className?: string
}

export const Reveal: React.FC<RevealProps> = ({ children, delay = 0, className = '' }) => {
  const ref = useRef<HTMLDivElement | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      setVisible(true)
      return
    }

    const checkInView = () => {
      const rect = el.getBoundingClientRect()
      if (rect.top < window.innerHeight + 60 && rect.bottom > -60) {
        setVisible(true)
        return true
      }
      return false
    }

    if (checkInView()) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true)
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.02, rootMargin: '40px 0px 40px 0px' },
    )

    observer.observe(el)
    window.addEventListener('hashchange', checkInView)
    return () => {
      observer.disconnect()
      window.removeEventListener('hashchange', checkInView)
    }
  }, [])

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal-hidden ${visible ? 'reveal-visible' : ''} ${className}`}
    >
      {children}
    </div>
  )
}
