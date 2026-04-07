import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'

export default function ProjectCard({ project, index }) {
  const [ref, inView] = useInView(0.1)

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="group relative glass border border-border hover:border-electric/20 rounded-2xl overflow-hidden transition-all duration-500 hover:shadow-[0_0_60px_rgba(108,99,255,0.08)]"
      data-hover
    >
      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-electric/0 to-transparent group-hover:via-electric/50 transition-all duration-500" />

      {/* Image placeholder */}
      <div className="relative h-48 overflow-hidden bg-graphite">
        {/* Abstract visual mock */}
        <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-30" />
        <div className="absolute inset-0" style={{
          background: `radial-gradient(ellipse at 30% 50%, ${project.accent}20, transparent 70%)`
        }} />

        {/* Mock UI lines */}
        <div className="absolute inset-0 flex flex-col justify-center items-start p-8 gap-2">
          <div className="h-2 rounded-full opacity-20" style={{ width: '60%', background: project.accent }} />
          <div className="h-1.5 rounded-full bg-silver/10" style={{ width: '80%' }} />
          <div className="h-1.5 rounded-full bg-silver/10" style={{ width: '50%' }} />
          <div className="mt-3 flex gap-2">
            <div className="h-6 w-16 rounded bg-silver/10" />
            <div className="h-6 w-20 rounded" style={{ background: `${project.accent}30` }} />
          </div>
        </div>

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-graphite via-transparent to-transparent opacity-60" />

        {/* Number */}
        <div className="absolute top-4 right-4 font-mono text-xs text-silver/20">
          {String(index + 1).padStart(2, '0')}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="font-display font-bold text-lg text-frost mb-2 group-hover:text-gradient transition-all duration-300">
          {project.title}
        </h3>
        <p className="font-body text-sm text-silver/70 leading-relaxed mb-5">
          {project.description}
        </p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 text-xs font-mono rounded-md border border-border text-silver/60"
              style={{ background: `${project.accent}08` }}
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <motion.a
            href={project.demo || '#'}
            className="flex-1 py-2.5 rounded-lg text-xs font-body font-medium text-center transition-all duration-300 border border-electric/30 text-electric hover:bg-electric-dim"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Ver Demo →
          </motion.a>
          <motion.a
            href={project.github || '#'}
            className="flex-1 py-2.5 rounded-lg text-xs font-body font-medium text-center transition-all duration-300 border border-border text-silver/60 hover:text-frost hover:border-silver/30"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            GitHub
          </motion.a>
        </div>
      </div>
    </motion.article>
  )
}
