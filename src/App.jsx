import { useEffect, useRef, useState } from 'react'
import Scene from './Scene'
import './css/index.css'

export default function App() {
  const scrollRef = useRef(0)
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      const maxScroll = document.body.scrollHeight - window.innerHeight
      const progress = Math.min(scrollY / maxScroll, 1)
      scrollRef.current = scrollY
      setScrollProgress(progress)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const fadeInBetween = (start, end) => {
    if (scrollProgress < start) return 0
    if (scrollProgress > end) return 1
    return (scrollProgress - start) / (end - start)
  }

  return (
    <div className="layout-wrapper">
      {/* Background */}
      <img src="/1Stars.svg" className="bg-global" />
      <img
        src="/2Planets.svg"
        className="bg-layer"
        style={{ opacity: fadeInBetween(0.05, 0.2) }}
      />
      <img
        src="/3Mountain.svg"
        className="bg-layer"
        style={{ opacity: fadeInBetween(0.20, 0.35) }}
      />
      <img
        src="/4Mountain.svg"
        className="bg-layer"
        style={{ opacity: fadeInBetween(0.25, 0.35) }}
      />
      <img
        src="/5Crater.svg"
        className="bg-layer"
        style={{ opacity: fadeInBetween(0.4, 0.5) }}
      />
      <img
        src="/6Sun.svg"
        className="bg-layer"
        style={{
      opacity: fadeInBetween(0.5, 0.6),
     filter: 'opacity(50%)'
  }}
      />

      {/* Model */}
      <div className="model-wrapper">
        <Scene scrollRef={scrollRef} />
      </div>

      {/* Content */}
      <div className="column content-column">
        <section className="section">Lorem ipsum dolor sit amet.</section>
        <section className="section">Consectetur adipiscing elit.</section>
        <section className="section">Sed do eiusmod tempor incididunt.</section>
        <section className="section">Ut labore et dolore magna aliqua.</section>
        {/* <section className="section">Ut Consectetur et tempor magna aliqua.</section> */}
      </div>

      {/* Spacer for scroll
      <div className="scroll-buffer" /> */}
    </div>
  )
}
