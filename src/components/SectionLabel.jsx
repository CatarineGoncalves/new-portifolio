export default function SectionLabel({ number, label }) {
  return (
    <div className="flex items-center gap-3 mb-12">
      <span className="font-mono text-xs text-electric/60">{number}</span>
      <div className="w-8 h-px bg-electric/30" />
      <span className="font-mono text-xs text-electric/60 tracking-widest uppercase">{label}</span>
    </div>
  )
}
