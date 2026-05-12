import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section className="pt-32 pb-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto min-h-screen flex flex-col md:flex-row items-center gap-gutter">
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="flex-1 space-y-stack-lg text-center md:text-left"
      >
        <div className="space-y-stack-md">
          <span className="text-primary-container font-inter font-semibold text-[12px] tracking-[0.2em] uppercase">
            TECNOLOGIA ORIGINAL
          </span>
          <h1 className="font-montserrat font-bold text-headline-lg-mobile md:text-display-lg leading-tight">
            Conexão Total, Saúde Sob Controle: <span className="text-primary-container">O Seu Novo Assistente de Pulso.</span>
          </h1>
          <p className="font-inter text-body-lg text-on-surface-variant max-w-xl mx-auto md:mx-0">
            Produtividade, estilo e tecnologia original em um só lugar. Projetado para quem não abre mão do desempenho.
          </p>
        </div>

        <div className="glass-card p-stack-lg rounded-xl inline-block border-primary/20">
          <div className="flex items-baseline justify-center md:justify-start gap-stack-sm mb-stack-sm">
            <span className="text-on-surface-variant line-through text-body-md">R$ 289,00</span>
            <span className="text-primary-container font-montserrat font-bold text-headline-md">R$ 187,00</span>
          </div>
          <p className="text-on-surface-variant font-inter font-semibold text-[12px] uppercase mb-stack-md">
            Oferta por tempo limitado
          </p>
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full bg-primary-container text-on-primary-container px-8 py-4 rounded-xl font-montserrat font-semibold text-[18px] uppercase glow-primary transition-all"
          >
            GARANTIR MEU SMARTWATCH
          </motion.button>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="flex-1 relative flex justify-center items-center"
      >
        <div className="absolute w-[80%] h-[80%] bg-primary-container/10 rounded-full blur-[120px]"></div>
        <img 
          alt="Smartwatch Premium" 
          className="relative z-10 w-full max-w-[500px] object-contain drop-shadow-2xl" 
          src="/Imagens/img1.png"
        />
      </motion.div>
    </section>
  )
}
