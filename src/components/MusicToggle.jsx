import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

function MusicToggle() {
  const [enabled, setEnabled] = useState(false)
  const audioRef = useRef(null)

  useEffect(() => {
    const base = import.meta.env.BASE_URL || './'
    const audio = new Audio(`${base}love-music.mp3`)
    audio.loop = true
    audio.preload = 'auto'
    audio.volume = 0.72
    audioRef.current = audio

    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current.currentTime = 0
      }
    }
  }, [])

  const toggleAudio = async () => {
    const audio = audioRef.current
    if (!audio) return

    if (!enabled) {
      try {
        await audio.play()
        setEnabled(true)
      } catch (error) {
        console.error('Không thể phát nhạc:', error)
      }
    } else {
      audio.pause()
      setEnabled(false)
    }
  }

  return (
    <motion.button
      type="button"
      onClick={toggleAudio}
      whileHover={{ scale: 1.04, y: -1 }}
      whileTap={{ scale: 0.96 }}
      className="fixed right-4 top-4 z-50 flex items-center gap-3 rounded-full border border-white/25 bg-white/15 px-4 py-2.5 text-sm text-white shadow-[0_14px_30px_rgba(63,35,31,0.16)] backdrop-blur-xl transition-colors duration-500 hover:bg-white/20 sm:right-6 sm:top-6"
    >
      <span className="text-base">{enabled ? '♫' : '♪'}</span>
      <span className="tracking-[0.16em] text-white/90">{enabled ? 'MUSIC ON' : 'MUSIC OFF'}</span>
    </motion.button>
  )
}

export default MusicToggle
