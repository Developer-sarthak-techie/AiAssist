import { AnimatePresence, motion } from 'framer-motion'
import {
  ChevronLeft,
  ChevronRight,
  LayoutDashboard,
  Layers,
  Maximize2,
  Minimize2,
  Moon,
  PanelLeftClose,
  PanelLeft,
  Sun,
  Sunset,
} from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ArchitectureExplorer } from '../components/ArchitectureExplorer'
import { useTheme } from '../context/ThemeContext'
import { SLIDE_COUNT, SLIDE_TITLES } from './slideMeta'
import { SlideContent } from './Slides'

export function Deck() {
  const { theme, cycleTheme } = useTheme()
  const [index, setIndex] = useState(0)
  const [fs, setFs] = useState(false)
  const [navOpen, setNavOpen] = useState(true)
  const [explorerOpen, setExplorerOpen] = useState(false)
  const shellRef = useRef<HTMLDivElement>(null)

  const go = useCallback(
    (d: number) => {
      setIndex((i) => Math.min(SLIDE_COUNT - 1, Math.max(0, i + d)))
    },
    [],
  )

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
        e.preventDefault()
        go(1)
      }
      if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault()
        go(-1)
      }
      if (e.key === 'Home') setIndex(0)
      if (e.key === 'End') setIndex(SLIDE_COUNT - 1)
      if (e.key === 'Escape') setExplorerOpen(false)
      if (e.key === 'f' || e.key === 'F') {
        if (!document.fullscreenElement) void shellRef.current?.requestFullscreen()
        else void document.exitFullscreen()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go])

  useEffect(() => {
    const onFs = () => setFs(!!document.fullscreenElement)
    document.addEventListener('fullscreenchange', onFs)
    return () => document.removeEventListener('fullscreenchange', onFs)
  }, [])

  const toggleFs = async () => {
    if (!document.fullscreenElement) await shellRef.current?.requestFullscreen()
    else await document.exitFullscreen()
  }

  return (
    <div ref={shellRef} className="mesh-bg relative min-h-full">
      <ArchitectureExplorer open={explorerOpen} onClose={() => setExplorerOpen(false)} />
      {/* Floating controls */}
      <div className="pointer-events-none fixed left-0 right-0 top-0 z-50 flex justify-center p-3 md:p-4">
        <div className="pointer-events-auto flex items-center gap-2 rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] px-2 py-2 shadow-lg backdrop-blur-xl">
          <button
            type="button"
            onClick={() => setNavOpen((v) => !v)}
            className="rounded-xl p-2 text-[var(--text-muted)] transition hover:bg-[var(--accent-soft)] hover:text-[var(--text)]"
            aria-label="Toggle slide list"
          >
            {navOpen ? <PanelLeftClose className="h-5 w-5" /> : <PanelLeft className="h-5 w-5" />}
          </button>
          <span className="hidden text-xs font-bold text-[var(--text-muted)] sm:inline">
            {index + 1} / {SLIDE_COUNT}
          </span>
          <div className="mx-1 h-6 w-px bg-[var(--border)]" />
          <button
            type="button"
            onClick={() => go(-1)}
            className="rounded-xl p-2 transition hover:bg-[var(--accent-soft)]"
            aria-label="Previous slide"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            className="rounded-xl p-2 transition hover:bg-[var(--accent-soft)]"
            aria-label="Next slide"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
          <div className="mx-1 h-6 w-px bg-[var(--border)]" />
          <button
            type="button"
            onClick={() => setExplorerOpen(true)}
            className="flex items-center gap-1 rounded-xl px-2 py-2 text-[var(--text-muted)] transition hover:bg-[var(--accent-soft)]"
            aria-label="Architecture explorer"
          >
            <Layers className="h-5 w-5" />
            <span className="hidden max-w-[5.5rem] truncate text-[10px] font-bold uppercase tracking-wide md:inline">Explorer</span>
          </button>
          <button
            type="button"
            onClick={toggleFs}
            className="rounded-xl p-2 text-[var(--text-muted)] transition hover:bg-[var(--accent-soft)]"
            aria-label="Fullscreen"
          >
            {fs ? <Minimize2 className="h-5 w-5" /> : <Maximize2 className="h-5 w-5" />}
          </button>
          <button
            type="button"
            onClick={cycleTheme}
            className="flex items-center gap-1 rounded-xl p-2 text-[var(--text-muted)] transition hover:bg-[var(--accent-soft)]"
            title={`Theme: ${theme} (click to cycle)`}
            aria-label={`Cycle theme, current: ${theme}`}
          >
            {theme === 'light' ? <Sun className="h-5 w-5" /> : theme === 'dark' ? <Moon className="h-5 w-5" /> : <Sunset className="h-5 w-5 text-[var(--accent)]" />}
          </button>
          <div className="hidden items-center gap-1 rounded-xl bg-[var(--accent-soft)] px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-[var(--text)] md:flex">
            <LayoutDashboard className="h-3.5 w-3.5" />
            Live deck
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-[1600px]">
        {/* Slide rail */}
        <motion.aside
          initial={false}
          animate={{ width: navOpen ? 260 : 0, opacity: navOpen ? 1 : 0 }}
          className="sticky top-0 z-40 hidden h-screen shrink-0 overflow-hidden border-r border-[var(--border)] bg-[var(--bg-elevated)] backdrop-blur-xl md:block"
        >
          <div className="flex h-full w-[260px] flex-col pt-20">
            <p className="px-4 pb-2 text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">Slides</p>
            <nav className="flex-1 overflow-y-auto px-2 pb-6">
              {SLIDE_TITLES.map((t, i) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setIndex(i)}
                  className={`mb-1 flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs transition ${
                    i === index
                      ? 'bg-[var(--accent-soft)] font-bold text-[var(--text)] ring-1 ring-[var(--accent)]/35'
                      : 'text-[var(--text-muted)] hover:bg-[var(--nav-hover)]'
                  }`}
                >
                  <span className="w-5 shrink-0 font-mono text-[10px] opacity-60">{i + 1}</span>
                  <span className="leading-snug">{t}</span>
                </button>
              ))}
            </nav>
          </div>
        </motion.aside>

        {/* Main stage */}
        <main className="relative min-h-screen flex-1 px-4 pb-28 pt-20 md:px-10 md:pb-16 md:pt-24">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto max-w-5xl"
            >
              <SlideContent index={index} />
            </motion.div>
          </AnimatePresence>

          {/* Mobile slide picker */}
          <div className="fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 gap-2 overflow-x-auto rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] px-2 py-2 shadow-lg backdrop-blur-xl md:hidden">
            {SLIDE_TITLES.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIndex(i)}
                className={`h-2.5 w-2.5 shrink-0 rounded-full ${i === index ? 'bg-[var(--accent)] shadow-[0_0_12px_var(--glow)]' : 'bg-[var(--dot-inactive)]'}`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </main>
      </div>
    </div>
  )
}
