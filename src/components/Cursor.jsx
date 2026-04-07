import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function Cursor() {
  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)
  const [isHovering, setIsHovering] = useState(false)
  const [isClicking, setIsClicking] = useState(false)

  const springConfig = { damping: 25, stiffness: 300 }
  const springX = useSpring(cursorX, springConfig)
  const springY = useSpring(cursorY, springConfig)

  const trailX = useSpring(cursorX, { damping: 40, stiffness: 150 })
  const trailY = useSpring(cursorY, { damping: 40, stiffness: 150 })

  useEffect(() => {
    const moveCursor = (e) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
    }

    const handleMouseDown = () => setIsClicking(true)
    const handleMouseUp = () => setIsClicking(false)

    const handleMouseEnter = (e) => {
      if (e.target.closest('a, button, [data-hover]')) {
        setIsHovering(true)
      }
    }
    const handleMouseLeave = (e) => {
      if (e.target.closest('a, button, [data-hover]')) {
        setIsHovering(false)
      }
    }

    window.addEventListener('mousemove', moveCursor)
    window.addEventListener('mousedown', handleMouseDown)
    window.addEventListener('mouseup', handleMouseUp)
    document.addEventListener('mouseover', handleMouseEnter)
    document.addEventListener('mouseout', handleMouseLeave)

    return () => {
      window.removeEventListener('mousemove', moveCursor)
      window.removeEventListener('mousedown', handleMouseDown)
      window.removeEventListener('mouseup', handleMouseUp)
      document.removeEventListener('mouseover', handleMouseEnter)
      document.removeEventListener('mouseout', handleMouseLeave)
    }
  }, [])

  return (
    <>
      {/* Trail dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998] mix-blend-screen"
        style={{
          x: trailX,
          y: trailY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      >
        <div
          className="rounded-full transition-all duration-300"
          style={{
            width: isHovering ? 48 : 8,
            height: isHovering ? 48 : 8,
            background: isHovering
              ? 'rgba(108,99,255,0.15)'
              : 'rgba(108,99,255,0.4)',
            border: isHovering ? '1px solid rgba(108,99,255,0.5)' : 'none',
          }}
        />
      </motion.div>

      {/* Main cursor */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{
          x: springX,
          y: springY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      >
        <div
          className="rounded-full transition-all duration-150"
          style={{
            width: isClicking ? 4 : 6,
            height: isClicking ? 4 : 6,
            background: '#6c63ff',
            boxShadow: '0 0 8px rgba(108,99,255,0.8)',
          }}
        />
      </motion.div>
    </>
  )
}
