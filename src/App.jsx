import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { useEffect, useMemo, useRef, useState } from 'react'
import FloatingPetals from './components/FloatingPetals'
import GardenCompanions from './components/GardenCompanions'
import MusicToggle from './components/MusicToggle'
import TulipField from './components/TulipField'

function App() {
  const [accepted, setAccepted] = useState(false)
  const [pointer, setPointer] = useState({ x: 0, y: 0 })
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll()

  const skyShift = useTransform(scrollYProgress, [0, 1], [0, 80])
  const heroY = useTransform(scrollYProgress, [0, 1], [0, -140])
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.08])
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -60])
  const titleOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0.15])
  const pathwayY = useTransform(scrollYProgress, [0, 1], [0, -200])

  const confetti = useMemo(
    () =>
      Array.from({ length: 26 }, (_, index) => ({
        id: index,
        left: `${Math.random() * 100}%`,
        delay: Math.random() * 0.9,
        duration: 2.6 + Math.random() * 1.5,
        drift: -90 + Math.random() * 180,
        rotate: -140 + Math.random() * 280,
        color: ['#fff4f7', '#ffd7df', '#ffe8ba', '#f0d3da'][index % 4],
      })),
    [],
  )

  useEffect(() => {
    const handleMouseMove = (event) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 2
      const y = (event.clientY / window.innerHeight - 0.5) * 2
      setPointer({ x, y })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <main
      ref={containerRef}
      className={`relative min-h-[230vh] overflow-hidden bg-[#fffaf4] text-white transition-colors duration-[2200ms] ${
        accepted ? 'accepted-garden' : ''
      }`}
    >
      <motion.div
        className="absolute inset-0"
        style={{ y: skyShift, scale: heroScale }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#fff2df_0%,#f7c5bc_23%,#e9b899_43%,#82926b_100%)] opacity-95" />
        <motion.div
          className="sun-glow"
          animate={{
            scale: accepted ? 1.12 : 1,
            opacity: accepted ? 1 : 0.86,
            filter: accepted ? 'blur(2px)' : 'blur(0px)',
          }}
          transition={{ duration: 2.4, ease: 'easeOut' }}
        />
        <div className="lens-flare lens-flare-lg" />
        <div className="lens-flare lens-flare-sm" />
        <motion.div
          className="absolute inset-x-0 top-[8%] h-44 bg-[radial-gradient(circle_at_center,rgba(255,244,213,0.56),transparent_65%)]"
          animate={{ opacity: accepted ? 0.9 : 0.6 }}
        />
        <div className="fog fog-back" />
        <div className="fog fog-front" />
        <div className="birds-layer">
          <span />
          <span />
          <span />
        </div>
      </motion.div>

      <motion.div
        className="absolute inset-x-0 top-[52vh] z-[2] flex justify-center"
        style={{ y: pathwayY }}
      >
        <div className="stone-path" />
      </motion.div>

      <GardenCompanions pointer={pointer} />
      <TulipField accepted={accepted} pointer={pointer} scrollYProgress={scrollYProgress} />
      <FloatingPetals accepted={accepted} />

      <div className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.1),transparent_22%,transparent_70%,rgba(19,27,16,0.12))]" />

      <motion.section
        className="sticky top-0 z-20 flex h-screen items-center justify-center px-6"
        style={{ y: heroY }}
      >
        <motion.div
          className="mx-auto max-w-4xl text-center"
          style={{ y: titleY, opacity: titleOpacity }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="mx-auto mb-6 h-px w-24 bg-white/50"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.4 }}
          />
          <motion.h1
            className="mx-auto max-w-3xl text-[clamp(2.4rem,6vw,5.6rem)] font-semibold leading-[1.08] tracking-[-0.04em] text-white drop-shadow-[0_16px_34px_rgba(76,46,40,0.28)]"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.9, delay: 0.15 }}
          >
            Em cho anh cơ hội làm lại nha.
          </motion.h1>
          <motion.p
            className="mt-5 text-[clamp(1.05rem,2.2vw,1.5rem)] font-medium tracking-[0.18em] text-white/88"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, delay: 0.65 }}
          >
            Anh yêu em. ❤️
          </motion.p>
        </motion.div>
      </motion.section>

      <section className="relative z-30 flex min-h-[130vh] items-end justify-center px-5 pb-10 pt-[82vh] sm:px-8 sm:pb-14">
        <motion.div
          className="w-full max-w-2xl rounded-[2rem] border border-white/20 bg-white/10 p-5 shadow-[0_24px_80px_rgba(67,40,36,0.18)] backdrop-blur-xl sm:p-7"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.1 }}
        >
          <div className="mb-5 flex items-center justify-center gap-3 text-center text-[0.72rem] uppercase tracking-[0.34em] text-white/70">
            <span className="h-px w-8 bg-white/25" />
            Vườn Tulip anh tặng em
            <span className="h-px w-8 bg-white/25" />
          </div>

          <motion.button
            type="button"
            onClick={() => setAccepted(true)}
            whileHover={{ scale: 1.02, y: -1 }}
            whileTap={{ scale: 0.985 }}
            className="group relative flex w-full items-center justify-center overflow-hidden rounded-full border border-white/30 bg-white/85 px-5 py-4 text-center text-[clamp(1rem,2vw,1.22rem)] font-semibold tracking-[-0.02em] text-[#6d4d57] shadow-[0_18px_40px_rgba(255,236,226,0.38)] transition-all duration-500 hover:bg-white"
          >
            <span className="absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0)_0%,rgba(255,247,240,0.85)_40%,rgba(255,255,255,0)_70%)] opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
            <span className="relative">❤️ Đồng ý làm bạn gái anh nhé?</span>
          </motion.button>

          <AnimatePresence>
            {accepted && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.9, ease: 'easeOut' }}
                className="mt-5 rounded-[1.6rem] border border-white/20 bg-[linear-gradient(135deg,rgba(255,255,255,0.26),rgba(255,232,236,0.15))] px-5 py-4 text-center text-[clamp(1rem,2vw,1.18rem)] text-white shadow-[0_14px_36px_rgba(80,40,40,0.16)]"
              >
                Cảm ơn em. Yêu em với các con nhiều nhiều
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </section>

      <AnimatePresence>
        {accepted && (
          <div className="pointer-events-none absolute inset-0 z-40 overflow-hidden">
            {confetti.map((piece) => (
              <motion.span
                key={piece.id}
                className="confetti-piece"
                style={{ left: piece.left, backgroundColor: piece.color }}
                initial={{ opacity: 0, y: '-8vh', x: 0, rotate: 0 }}
                animate={{
                  opacity: [0, 1, 1, 0],
                  y: ['-8vh', '30vh', '70vh', '108vh'],
                  x: [0, piece.drift * 0.15, piece.drift * 0.5, piece.drift],
                  rotate: [0, piece.rotate * 0.35, piece.rotate],
                }}
                transition={{
                  duration: piece.duration,
                  delay: piece.delay,
                  ease: 'easeOut',
                }}
              />
            ))}
          </div>
        )}
      </AnimatePresence>

      <MusicToggle />
    </main>
  )
}

export default App
