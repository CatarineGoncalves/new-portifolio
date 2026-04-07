import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import ThreeScene from './ThreeScene'

const stagger = {
  container: {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.12, delayChildren: 0.6 }
    }
  },
  item: {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
  }
}

export default function Hero() {
  const handleScroll = (href) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background effects */}
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-100" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(108,99,255,0.12),transparent)]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-electric opacity-[0.04] blur-[120px] pointer-events-none" />

      {/* Three.js canvas */}
      <div className="absolute inset-0 md:left-auto md:right-0 md:w-1/2 opacity-70 md:opacity-100">
        <ThreeScene />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full pt-24 pb-16">
        <motion.div
          variants={stagger.container}
          initial="hidden"
          animate="show"
          className="max-w-xl"
        >
          {/* Status badge */}
          <motion.div variants={stagger.item} className="mb-8">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono text-electric border border-electric-dim bg-electric-dim">
              <span className="w-1.5 h-1.5 rounded-full bg-electric animate-pulse-slow" />
              Disponível para oportunidades
            </span>
          </motion.div>

          {/* Name */}
          <motion.div variants={stagger.item}>
            <h1 className="font-display font-extrabold leading-none tracking-tight mb-2">
              <span className="block text-5xl md:text-7xl text-frost">Catarine</span>
              <span className="block text-5xl md:text-7xl text-gradient">Gonçalves</span>
            </h1>
          </motion.div>

          {/* Title */}
          <motion.div variants={stagger.item} className="mt-6 mb-4">
            <p className="font-mono text-sm text-electric tracking-widest uppercase">
              ← Desenvolvedora Front-end
            </p>
          </motion.div>

          {/* Stack line */}
          <motion.div variants={stagger.item}>
            <p className="font-body text-silver text-lg leading-relaxed">
              Vue.js · React · JavaScript
              <br />
              <span className="text-silver/60 text-base">Interfaces modernas, responsivas e focadas em experiência do usuário.</span>
            </p>
          </motion.div>

          {/* CTAs */}
          <motion.div variants={stagger.item} className="flex flex-wrap gap-4 mt-10">
            <motion.button
              onClick={() => handleScroll('#projetos')}
              className="group relative px-7 py-3.5 rounded-xl font-body font-medium text-sm overflow-hidden"
              style={{ background: 'linear-gradient(135deg, #6c63ff, #8b82ff)' }}
              whileHover={{ scale: 1.03, boxShadow: '0 0 30px rgba(108,99,255,0.4)' }}
              whileTap={{ scale: 0.97 }}
            >
              <span className="relative z-10 text-white">Ver Projetos</span>
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
            </motion.button>

            <motion.button
              onClick={() => handleScroll('#contato')}
              className="px-7 py-3.5 rounded-xl font-body font-medium text-sm border border-border-bright text-silver hover:text-frost hover:border-electric/50 transition-all duration-300"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              Contato
            </motion.button>
          </motion.div>

          {/* Scroll hint */}
          <motion.div
            variants={stagger.item}
            className="flex items-center gap-3 mt-16 text-silver/40"
          >
            <div className="flex flex-col items-center gap-1">
              <div className="w-px h-8 bg-gradient-to-b from-transparent to-silver/20" />
              <motion.div
                animate={{ y: [0, 4, 0] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
                className="w-1 h-1 rounded-full bg-silver/40"
              />
            </div>
            <span className="font-mono text-xs tracking-widest">SCROLL</span>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-void to-transparent" />
    </section>
  )
}
