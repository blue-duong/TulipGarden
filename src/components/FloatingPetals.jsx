import { motion } from 'framer-motion'
import { useMemo } from 'react'

function FloatingPetals({ accepted }) {
  const petals = useMemo(
    () =>
      Array.from({ length: 18 }, (_, index) => ({
        id: index,
        left: `${(index * 7.2) % 100}%`,
        top: `${8 + ((index * 13) % 40)}%`,
        size: 8 + (index % 5) * 4,
        duration: 13 + (index % 6) * 2.2,
        delay: index * 0.45,
        drift: 80 + (index % 4) * 36,
      })),
    [],
  )

  const extraPetals = useMemo(
    () =>
      Array.from({ length: 12 }, (_, index) => ({
        id: `extra-${index}`,
        left: `${12 + ((index * 11) % 78)}%`,
        size: 10 + (index % 3) * 5,
        duration: 6.5 + (index % 4),
        delay: index * 0.08,
        drift: -140 + index * 22,
      })),
    [],
  )

  return (
    <div className="pointer-events-none absolute inset-0 z-[8] overflow-hidden">
      {petals.map((petal) => (
        <motion.span
          key={petal.id}
          className="floating-petal"
          style={{
            top: petal.top,
            left: petal.left,
            width: petal.size,
            height: petal.size * 1.7,
          }}
          animate={{
            x: [0, petal.drift * 0.35, petal.drift, petal.drift * 1.25],
            y: [0, 60, 180, 320, 480],
            rotate: [0, 60, 140, 280],
            opacity: [0, 0.6, 0.9, 0.55, 0],
          }}
          transition={{
            duration: petal.duration,
            repeat: Infinity,
            delay: petal.delay,
            ease: 'linear',
          }}
        />
      ))}

      {accepted &&
        extraPetals.map((petal) => (
          <motion.span
            key={petal.id}
            className="floating-petal bloom-petal"
            style={{
              top: '-8%',
              left: petal.left,
              width: petal.size,
              height: petal.size * 1.55,
            }}
            initial={{ opacity: 0, y: -30, x: 0, rotate: 0 }}
            animate={{
              opacity: [0, 0.95, 0.85, 0],
              y: ['0vh', '20vh', '58vh', '105vh'],
              x: [0, petal.drift * 0.25, petal.drift * 0.85, petal.drift],
              rotate: [0, 120, 280],
            }}
            transition={{
              duration: petal.duration,
              delay: petal.delay,
              ease: 'easeOut',
            }}
          />
        ))}
    </div>
  )
}

export default FloatingPetals
