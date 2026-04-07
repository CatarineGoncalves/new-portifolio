import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import SectionLabel from './SectionLabel'

const skillGroups = [
  {
    category: 'Front-end',
    icon: '◈',
    items: [
      { name: 'Vue.js', level: 92 },
      { name: 'React', level: 75 },
      { name: 'JavaScript', level: 90 },
      { name: 'TypeScript', level: 72 },
    ]
  },
  {
    category: 'Frameworks & Libs',
    icon: '◇',
    items: [
      { name: 'Quasar', level: 88 },
      { name: 'Tailwind CSS', level: 70 },
      { name: 'SCSS / CSS3', level: 85 },
      { name: 'Framer Motion', level: 70 },
    ]
  },
  {
    category: 'Backend & Cloud',
    icon: '◉',
    items: [
      { name: 'Firebase', level: 78 },
      { name: 'REST APIs', level: 85 },
      { name: 'Git / GitHub', level: 88 },
      { name: 'Node.js básico', level: 55 },
    ]
  },
  {
    category: 'Design & UX',
    icon: '◆',
    items: [
      { name: 'Responsividade', level: 95 },
      { name: 'Performance Web', level: 82 },
      { name: 'UI/UX Principles', level: 80 },
      { name: 'Componentização', level: 90 },
    ]
  },
]

function SkillBar({ name, level, delay }) {
  const [ref, inView] = useInView(0.1)

  return (
    <div ref={ref} className="group">
      <div className="flex justify-between mb-1.5">
        <span className="font-body text-sm text-silver/80 group-hover:text-frost transition-colors duration-200">{name}</span>
        <motion.span
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: delay + 0.4 }}
          className="font-mono text-xs text-electric/60"
        >
          {level}%
        </motion.span>
      </div>
      <div className="h-px bg-border rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{ duration: 1.2, delay, ease: [0.22, 1, 0.36, 1] }}
          className="h-full rounded-full"
          style={{ background: 'linear-gradient(90deg, #6c63ff, #a78bfa)' }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  const [ref, inView] = useInView(0.05)

  return (
    <section id="skills" className="relative py-32 overflow-hidden">
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-electric opacity-[0.03] blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6" ref={ref}>
        <SectionLabel number="03" label="Skills" />

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-bold text-4xl md:text-5xl text-frost leading-tight"
          >
            Minhas
            <span className="text-gradient-electric"> competências.</span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: gi * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="glass border border-border rounded-2xl p-6 relative overflow-hidden"
            >
              {/* top accent */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-electric/30 to-transparent" />

              <div className="flex items-center gap-2 mb-6">
                <span className="text-electric text-sm">{group.icon}</span>
                <p className="font-mono text-xs text-silver/50 tracking-widest uppercase">{group.category}</p>
              </div>

              <div className="flex flex-col gap-4">
                {group.items.map((skill, i) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    delay={gi * 0.1 + i * 0.08}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
