import { motion } from 'framer-motion'

const conures = [
  { id: 1, left: '14%', top: '27%', scale: 0.92, delay: 0, rotate: -4, tone: 'dark' },
  { id: 2, left: '21%', top: '21%', scale: 0.78, delay: 0.8, rotate: 6, tone: 'light' },
  { id: 3, left: '28%', top: '30%', scale: 0.86, delay: 1.4, rotate: -7, tone: 'default' },
]

const dogs = [
  { id: 1, left: '22%', bottom: '20.5vh', scale: 0.94, delay: 0.1 },
  { id: 2, left: '70%', bottom: '19.2vh', scale: 1.02, delay: 0.55 },
]

const walkingConures = [
  { id: 1, left: '58%', bottom: '18.3vh', scale: 0.94, delay: 0.25, tone: 'default' },
]

function GardenCompanions({ pointer }) {
  return (
    <div className="pointer-events-none absolute inset-0 z-[6] overflow-hidden">
      {conures.map((bird) => (
        <motion.div
          key={bird.id}
          className="conure-wrapper"
          style={{
            left: bird.left,
            top: bird.top,
            scale: bird.scale,
            rotate: bird.rotate,
            x: pointer.x * -10,
            y: pointer.y * -6,
          }}
          animate={{
            y: [0, -8, 0, -5, 0],
            x: [0, 10, 22, 10, 0],
            rotate: [bird.rotate, bird.rotate + 2, bird.rotate - 1, bird.rotate],
          }}
          transition={{
            duration: 10 + bird.id,
            delay: bird.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <span className="conure-shadow" />
          <div className={`conure ${bird.tone}`}>
            <span className="conure-tail conure-tail-base" />
            <span className="conure-tail conure-tail-tip" />
            <span className="conure-wing conure-wing-far" />
            <span className="conure-body" />
            <span className="conure-chest" />
            <span className="conure-belly" />
            <span className="conure-wing conure-wing-near" />
            <span className="conure-head" />
            <span className="conure-face-ring" />
            <span className="conure-eye" />
            <span className="conure-beak conure-beak-upper" />
            <span className="conure-beak conure-beak-lower" />
            <span className="conure-feet" />
          </div>
        </motion.div>
      ))}

      {walkingConures.map((bird) => (
        <motion.div
          key={`walker-${bird.id}`}
          className="garden-conure-wrapper"
          style={{
            left: bird.left,
            bottom: bird.bottom,
            scale: bird.scale,
            x: pointer.x * -16,
            y: pointer.y * -2,
          }}
          animate={{
            x: [0, 6, 12, 18, 24, 18, 12, 6, 0],
            y: [0, -1, 0, -1, 0],
          }}
          transition={{
            duration: 7.6,
            delay: bird.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <span className="garden-conure-shadow" />
          <div className={`garden-conure ${bird.tone}`}>
            <span className="garden-conure-tail" />
            <span className="garden-conure-body" />
            <span className="garden-conure-wing" />
            <span className="garden-conure-chest" />
            <span className="garden-conure-belly" />
            <span className="garden-conure-head" />
            <span className="garden-conure-face-ring" />
            <span className="garden-conure-eye" />
            <span className="garden-conure-beak" />
            <span className="garden-conure-leg garden-conure-leg-front" />
            <span className="garden-conure-leg garden-conure-leg-back" />
          </div>
        </motion.div>
      ))}

      {dogs.map((dog) => (
        <motion.div
          key={dog.id}
          className="vietnamese-dog-wrapper"
          style={{
            left: dog.left,
            bottom: dog.bottom,
            scale: dog.scale,
            x: pointer.x * -14,
            y: pointer.y * -4,
          }}
          animate={{
            y: [0, -2, 0],
            rotate: [0, 0.4, 0],
          }}
          transition={{
            duration: 4.6,
            delay: dog.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <span className="dog-shadow" />
          <div className={`vietnamese-dog ${dog.id === 2 ? 'dog-looking-left' : ''}`}>
            <span className="dog-tail" />
            <span className="dog-hip" />
            <span className="dog-body" />
            <span className="dog-chest" />
            <span className="dog-head" />
            <span className="dog-ear dog-ear-front" />
            <span className="dog-ear dog-ear-back" />
            <span className="dog-muzzle" />
            <span className="dog-nose" />
            <span className="dog-leg dog-leg-front" />
            <span className="dog-leg dog-leg-front-back" />
            <span className="dog-leg dog-leg-mid" />
            <span className="dog-leg dog-leg-back" />
          </div>
        </motion.div>
      ))}
    </div>
  )
}

export default GardenCompanions
