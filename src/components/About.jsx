import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import SectionLabel from './SectionLabel'

const skills = [
  'Vue.js', 'React.js', 'JavaScript', 'TypeScript',
  'Quasar', 'Firebase', 'UI/UX', 'Responsividade',
  'Performance', 'REST APIs', 'Git', 'SCSS'
]

const stats = [
  { value: '5+', label: 'Anos de experiência' },
  { value: '10+', label: 'Projetos entregues' },
  { value: '100%', label: 'Foco em qualidade' },
]

export default function About() {
  const [ref, inView] = useInView(0.1)

  return (
    <section id="sobre" className="relative py-32 overflow-hidden">
      {/* bg accent */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-electric opacity-[0.03] blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6" ref={ref}>
        <SectionLabel number="01" label="Sobre mim" />

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Text */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-bold text-4xl md:text-5xl leading-tight text-frost mb-8"
            >
              Criando interfaces que
              <span className="text-gradient-electric"> impressionam.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="font-body text-silver leading-relaxed text-base mb-6"
            >
              Sou desenvolvedora front-end com experiência na criação de interfaces modernas, responsivas e focadas em experiência do usuário. Tenho atuação com Vue.js, React, JavaScript e construção de soluções visuais que unem performance, usabilidade e organização de código.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="font-body text-silver/70 leading-relaxed text-sm"
            >
              Cada projeto que construo é pensado para ser não apenas funcional, mas visualmente coerente e prazeroso de usar. Acredito que bom código e bom design andam juntos.
            </motion.p>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="flex gap-8 mt-10"
            >
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display font-bold text-2xl text-gradient-electric">{stat.value}</p>
                  <p className="font-body text-xs text-silver/60 mt-0.5">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Skills badges */}
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="font-mono text-xs text-silver/40 tracking-widest uppercase mb-6"
            >
              Stack & Ferramentas
            </motion.p>

            <div className="flex flex-wrap gap-2.5">
              {skills.map((skill, i) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className="group px-4 py-2 glass border border-border hover:border-electric/30 rounded-lg font-body text-sm text-silver hover:text-frost transition-all duration-300 cursor-default"
                  data-hover
                >
                  {skill}
                </motion.span>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 p-5 glass border border-border rounded-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-electric/40 to-transparent" />
              <p className="font-mono text-xs text-electric/60 mb-2 tracking-widest">// FILOSOFIA</p>
              <p className="font-body text-sm text-silver/80 leading-relaxed italic">
                "Código limpo, interface elegante, experiência que fica na memória."
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
