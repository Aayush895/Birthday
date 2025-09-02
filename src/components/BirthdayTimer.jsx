import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import BirthdayCard from './BirthdayCard'

function BirthdayTimer() {
  const [timer, setTimer] = useState(10)
  const [khusbooBirthday, setKhusbooBirthday] = useState(false)

  useEffect(() => {
    if (timer === 0) {
      setKhusbooBirthday(true)
      return
    }

    const timerId = setTimeout(() => {
      setTimer((prevTime) => prevTime - 1)
    }, 1000)

    return () => clearTimeout(timerId)
  }, [timer])

  return (
    <div className="timer-container">
      <AnimatePresence>
        {!khusbooBirthday && (
          <motion.div
            key="timer"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.6 }}
            className="timer-text"
          >
            {timer}
          </motion.div>
        )}

        {khusbooBirthday && (
          <motion.div
            key="birthday"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="birthday-card-wrapper"
          >
            <BirthdayCard />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default BirthdayTimer
