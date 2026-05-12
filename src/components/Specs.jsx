import { motion } from 'framer-motion'

export default function Specs() {
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  return (
    <section className="py-section-gap px-margin-mobile md:px-margin-desktop bg-surface-container-lowest" id="especificacoes">
      <div className="max-w-container-max mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-section-gap"
        >
          <span className="font-inter font-semibold text-[12px] text-on-surface-variant mb-stack-sm block uppercase tracking-widest">
            Performance Extrema
          </span>
          <h2 className="font-montserrat font-bold text-headline-md md:text-headline-lg">Especificações Técnicas</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter">
          {/* Watch Faces */}
          <motion.div 
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="md:col-span-2 glass-card rounded-3xl p-stack-lg flex flex-col justify-between h-[400px]"
          >
            <div>
              <h3 className="font-montserrat font-semibold text-headline-md mb-stack-sm">Infinitas Possibilidades</h3>
              <p className="text-on-surface-variant font-inter">Troque o mostrador de acordo com seu estilo e humor diário.</p>
            </div>
            <img 
              alt="Variedade de mostradores" 
              className="w-full h-48 object-contain mt-stack-lg" 
              src="/Imagens/img5.jpg"
            />
          </motion.div>

          {/* Metrics */}
          <motion.div 
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="glass-card rounded-3xl p-stack-lg flex flex-col items-center justify-center text-center border-b-4 border-b-secondary-fixed"
          >
            <span className="text-secondary-fixed font-montserrat font-extrabold text-metric-xl mb-2">100+</span>
            <p className="font-inter font-semibold text-[12px] uppercase tracking-wider text-on-surface-variant">MODOS ESPORTIVOS</p>
          </motion.div>

          {/* Language */}
          <motion.div 
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="glass-card rounded-3xl p-stack-lg flex flex-col items-center justify-center text-center"
          >
            <span className="material-symbols-outlined text-primary-container text-[64px] mb-4">translate</span>
            <h4 className="font-montserrat font-semibold text-headline-md">Português Nativo</h4>
            <p className="text-on-surface-variant font-inter text-body-md mt-2">Interface 100% traduzida</p>
          </motion.div>

          {/* Water Resistance */}
          <motion.div 
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="glass-card rounded-3xl p-stack-lg flex flex-col justify-between h-[200px] overflow-hidden relative group"
          >
            <div className="flex items-center gap-stack-md relative z-10">
              <span className="material-symbols-outlined text-primary-container">tsunami</span>
              <span className="font-montserrat font-semibold text-body-lg uppercase tracking-wider">Resistente à Água</span>
            </div>
            <p className="text-on-surface-variant font-inter text-body-md relative z-10">Certificação IP68 para enfrentar qualquer clima.</p>
            <img 
              src="/Imagens/img6.jpg" 
              alt="Resistência à água"
              className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-40 transition-opacity"
            />
          </motion.div>

          {/* Steps/Kilometers */}
          <motion.div 
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="md:col-span-2 glass-card rounded-3xl p-stack-lg flex items-center justify-around"
          >
            <div className="text-center">
              <span className="material-symbols-outlined text-primary-container text-4xl">directions_run</span>
              <p className="font-inter font-semibold text-[12px] uppercase tracking-wider mt-2">Métricas de Exercício</p>
            </div>
            <div className="h-12 w-[1px] bg-outline-variant"></div>
            <div className="text-center">
              <span className="material-symbols-outlined text-primary-container text-4xl">local_fire_department</span>
              <p className="font-inter font-semibold text-[12px] uppercase tracking-wider mt-2">Queima Calórica</p>
            </div>
          </motion.div>

          {/* Warranty Badge */}
          <motion.div 
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="glass-card rounded-3xl p-stack-lg flex flex-col items-center justify-center text-center border-primary-container/20 border-2" 
            id="garantia"
          >
            <span className="material-symbols-outlined text-primary-container text-5xl mb-4">verified</span>
            <h4 className="font-inter font-semibold text-[12px] uppercase tracking-widest text-primary-container">PRODUTO ORIGINAL</h4>
            <p className="text-on-surface-variant font-inter text-body-md mt-2">Garantia total de autenticidade</p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
