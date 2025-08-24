"use client"

import type React from "react"

import { useEffect, useRef } from "react"

export default function GSAPScrollAnimations({ children }: { children: React.ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // GSAP-like scroll animations using Intersection Observer
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const element = entry.target as HTMLElement

          // Add animation classes based on data attributes
          const animationType = element.dataset.gsapAnimation

          switch (animationType) {
            case "fadeInUp":
              element.style.transform = "translateY(0)"
              element.style.opacity = "1"
              break
            case "fadeInLeft":
              element.style.transform = "translateX(0)"
              element.style.opacity = "1"
              break
            case "fadeInRight":
              element.style.transform = "translateX(0)"
              element.style.opacity = "1"
              break
            case "scaleIn":
              element.style.transform = "scale(1)"
              element.style.opacity = "1"
              break
            case "rotateIn":
              element.style.transform = "rotate(0deg) scale(1)"
              element.style.opacity = "1"
              break
            default:
              element.style.opacity = "1"
              element.style.transform = "translateY(0)"
          }

          // Add stagger delay if specified
          const staggerDelay = element.dataset.gsapStagger
          if (staggerDelay) {
            element.style.transitionDelay = staggerDelay
          }
        }
      })
    }, observerOptions)

    // Observe all elements with gsap animation data attributes
    const animatedElements = containerRef.current?.querySelectorAll("[data-gsap-animation]")
    animatedElements?.forEach((el) => {
      const element = el as HTMLElement

      // Set initial states
      const animationType = element.dataset.gsapAnimation
      element.style.transition = "all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)"

      switch (animationType) {
        case "fadeInUp":
          element.style.transform = "translateY(60px)"
          element.style.opacity = "0"
          break
        case "fadeInLeft":
          element.style.transform = "translateX(-60px)"
          element.style.opacity = "0"
          break
        case "fadeInRight":
          element.style.transform = "translateX(60px)"
          element.style.opacity = "0"
          break
        case "scaleIn":
          element.style.transform = "scale(0.8)"
          element.style.opacity = "0"
          break
        case "rotateIn":
          element.style.transform = "rotate(-10deg) scale(0.9)"
          element.style.opacity = "0"
          break
        default:
          element.style.opacity = "0"
          element.style.transform = "translateY(30px)"
      }

      observer.observe(element)
    })

    return () => {
      observer.disconnect()
    }
  }, [])

  return <div ref={containerRef}>{children}</div>
}
