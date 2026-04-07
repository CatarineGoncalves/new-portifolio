import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import SectionLabel from './SectionLabel'
import ProjectCard from './ProjectCard'

const projects = [
  {
    title: 'Sistema de Gestão de Banners',
    description: 'Plataforma para gerenciamento de banners com upload de imagens mobile e desktop, controle de datas, ativação dinâmica e integração com Firebase.',
    stack: ['Vue.js', 'Quasar', 'Firebase'],
    accent: '#6c63ff',
    demo: '#',
    github: '#',
  },
  {
    title: 'Sistema de Negociação de Títulos',
    description: 'Interface para negociação de títulos financeiros com filtros avançados, cálculos em lote, ações individuais e integração com API.',
    stack: ['Vue.js', 'Quasar', 'JavaScript'],
    accent: '#a78bfa',
    demo: '#',
    github: '#',
  },
  {
    title: 'Landing Pages Responsivas',
    description: 'Desenvolvimento de páginas institucionais e promocionais com foco em experiência do usuário, responsividade e apresentação visual moderna.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Vue.js'],
    accent: '#60a5fa',
    demo: '#',
    github: '#',
  },
]

export default function Projects() {
  const [ref, inView] = useInView(0.05)

  return (
    <section id="projetos" className="relative py-32 overflow-hidden">
      {/* bg */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_50%,rgba(108,99,255,0.04),transparent)]" />

      <div className="max-w-6xl mx-auto px-6" ref={ref}>
        <SectionLabel number="02" label="Projetos" />

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-bold text-4xl md:text-5xl text-frost leading-tight"
          >
            Trabalhos
            <span className="block text-gradient-electric">selecionados.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="font-body text-sm text-silver/50 max-w-xs"
          >
            Projetos desenvolvidos com foco em performance, usabilidade e excelência visual.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
