import { motion, useTransform } from 'framer-motion'
import { useMemo } from 'react'

function TulipField({ accepted, pointer, scrollYProgress }) {
  const tulips = useMemo(
    () =>
      Array.from({ length: 90 }, (_, index) => {
        const zone = index % 3
        const layerDepth = [0.3, 0.55, 0.9][zone]
        const left = ((index * 17.3) % 100) + Math.sin(index * 2.2) * 1.4
        const bottom = 12 + zone * 10 + ((index * 11) % 9)
        const scale = 0.48 + zone * 0.18 + ((index * 7) % 8) / 25
        const hue = index % 4 === 0 ? 'white' : 'pink'
        const sway = 5 + (index % 6) * 1.35
        const delay = (index % 12) * 0.12
        return {
          id: index,
          left,
          bottom,
          scale,
          hue,
          sway,
          delay,
          depth: layerDepth,
        }
      }),
    [],
  )

  const fieldY = useTransform(scrollYProgress, [0, 1], [0, -140])
  const foregroundY = useTransform(scrollYProgress, [0, 1], [0, -220])

  return (
    <div className="pointer-events-none absolute inset-0 z-[3] overflow-hidden">
      <motion.div
        className="absolute inset-x-[-10%] bottom-[18vh] h-[52vh]"
        style={{
          y: fieldY,
          x: pointer.x * -14,
        }}
      >
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(86,110,77,0.85),rgba(109,135,96,0.54),transparent)]" />
        <div className="absolute inset-x-0 bottom-0 h-[36%] bg-[radial-gradient(circle_at_center,rgba(255,244,231,0.18),transparent_65%)]" />
      </motion.div>

      <motion.div
        className="absolute inset-x-[-5%] bottom-0 h-[62vh]"
        style={{
          y: foregroundY,
          x: pointer.x * -22,
        }}
      >
        <div className="absolute inset-x-0 bottom-0 h-[74%] bg-[linear-gradient(to_top,rgba(66,93,59,0.96),rgba(88,121,76,0.88),rgba(113,141,94,0.14),transparent)]" />
        <div className="absolute inset-x-0 bottom-[28%] h-24 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1),transparent_72%)] blur-2xl" />

        {tulips.map((tulip) => (
          <motion.div
            key={tulip.id}
            className="absolute bottom-0 will-change-transform"
            style={{
              left: `${tulip.left}%`,
              bottom: `${tulip.bottom}px`,
              scale: tulip.scale + (accepted ? 0.06 : 0),
              transformOrigin: 'center bottom',
              filter:
                tulip.depth > 0.7
                  ? 'drop-shadow(0 10px 18px rgba(38,40,23,0.18))'
                  : 'drop-shadow(0 8px 16px rgba(38,40,23,0.1))',
            }}
            initial={{ opacity: 0, scaleY: 0.15, y: 42 }}
            animate={{
              opacity: 1,
              scaleY: accepted ? [1, 1.12, 1] : 1,
              y: 0,
              rotate: [
                -tulip.sway * 0.32,
                tulip.sway * 0.2,
                -tulip.sway * 0.16,
                tulip.sway * 0.26,
                -tulip.sway * 0.32,
              ],
            }}
            transition={{
              opacity: { duration: 1.2, delay: tulip.delay * 0.5 },
              y: { duration: 1.4, delay: tulip.delay * 0.45, ease: [0.22, 1, 0.36, 1] },
              scaleY: {
                duration: accepted ? 2.1 : 1.7,
                delay: tulip.delay,
                ease: [0.22, 1, 0.36, 1],
                repeat: accepted ? 1 : 0,
                repeatDelay: 0.2,
              },
              rotate: {
                duration: 6 + tulip.depth * 2 + (tulip.id % 5) * 0.4,
                delay: tulip.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              },
            }}
          >
            <div className="relative flex items-end justify-center">
              <span className="tulip-stem" />
              <span className={`tulip-leaf tulip-leaf-left ${tulip.hue}`} />
              <span className={`tulip-leaf tulip-leaf-right ${tulip.hue}`} />
              <span className={`tulip-bloom ${tulip.hue}`}>
                <span className="petal petal-left" />
                <span className="petal petal-center" />
                <span className="petal petal-right" />
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}

export default TulipField
