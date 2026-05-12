import { motion } from 'framer-motion'

const healthFeatures = [
  {
    title: 'Frequência Cardíaca',
    desc: 'Monitoramento em tempo real com precisão clínica.',
    icon: 'favorite',
    color: 'text-secondary-fixed',
    borderColor: 'border-l-secondary-fixed',
    pulse: true
  },
  {
    title: 'Ciclos de Sono',
    desc: 'Análise profunda da qualidade do seu descanso.',
    icon: 'bedtime',
    color: 'text-primary-container',
    borderColor: 'border-l-primary-container',
    pulse: false
  },
  {
    title: 'Lembretes Inteligentes',
    desc: 'Hidratação, medicação e postura durante o dia.',
    icon: 'water_drop',
    color: 'text-error',
    borderColor: 'border-l-error',
    pulse: false
  }
]

export default function Health() {
  return (
    <section className="py-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto" id="saude">
      <div className="flex flex-col md:flex-row gap-section-gap items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex-1 space-y-stack-lg"
        >
          <h2 className="font-montserrat font-bold text-headline-md md:text-headline-lg leading-tight">
            Seu Assistente Pessoal de Saúde 24h.
          </h2>
          <div className="space-y-stack-md">
            {healthFeatures.map((feature, index) => (
              <motion.div 
                key={feature.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className={`glass-card p-stack-md rounded-xl flex items-center gap-stack-md border-l-4 ${feature.borderColor} ${feature.pulse ? 'pulse-effect' : ''}`}
              >
                <span className={`material-symbols-outlined ${feature.color}`}>
                  {feature.icon}
                </span>
                <div>
                  <h4 className="font-montserrat font-semibold text-body-lg text-on-surface">{feature.title}</h4>
                  <p className="text-on-surface-variant font-inter text-body-md">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="flex-1 grid grid-cols-2 gap-stack-md">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl overflow-hidden aspect-square relative"
          >
            <img 
              alt="Monitoramento de esportes" 
              className="w-full h-full object-cover grayscale-[30%]" 
              src="/Imagens/img3.jpg"
            />
            <div className="absolute top-4 right-4 bg-surface/80 p-2 rounded-full border border-white/10">
              <span className="material-symbols-outlined text-primary-container text-sm">fitness_center</span>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl overflow-hidden aspect-square relative translate-y-stack-lg"
          >
            <img 
              alt="Interface de voz AI" 
              className="w-full h-full object-cover" 
              src="/Imagens/img4.jpg"
            />
            <div className="absolute top-4 right-4 bg-surface/80 p-2 rounded-full border border-white/10">
              <span className="material-symbols-outlined text-primary-container text-sm">mic</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
