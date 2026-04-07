import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="font-display font-bold text-frost">CG</span>
          <span className="text-electric font-bold">.</span>
          <span className="font-mono text-xs text-silver/30 ml-2">Catarine Gonçalves</span>
        </div>

        <p className="font-mono text-xs text-silver/30 text-center">
          © {new Date().getFullYear()} — Desenvolvido com React, Vite & Three.js
        </p>

        <div className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-electric animate-pulse-slow" />
          <span className="font-mono text-xs text-silver/30">Disponível para projetos</span>
        </div>
      </div>
    </footer>
  )
}
