import { motion } from 'framer-motion'

const socialIcons = [
  { name: 'WhatsApp', icon: 'chat_bubble' },
  { name: 'Instagram', icon: 'photo_camera' },
  { name: 'Chamadas', icon: 'call' },
  { name: 'E-mails', icon: 'mail' },
]

export default function Benefits() {
  return (
    <section className="py-section-gap px-margin-mobile md:px-margin-desktop bg-surface-container-lowest overflow-hidden" id="beneficios">
      <div className="max-w-container-max mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-section-gap"
        >
          <h2 className="font-montserrat font-bold text-headline-md md:text-headline-lg mb-stack-md">
            Nunca perca o que é importante.
          </h2>
          <p className="text-on-surface-variant font-inter text-body-lg max-w-2xl mx-auto">
            Receba alertas em tempo real das suas plataformas favoritas diretamente no seu pulso.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden glass-card group"
          >
            <img 
              alt="Interface de notificações" 
              className="w-full h-auto object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" 
              src="/Imagens/img2.png"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent"></div>
          </motion.div>

          <div className="grid grid-cols-2 gap-stack-md">
            {socialIcons.map((item, index) => (
              <motion.div 
                key={item.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card p-stack-lg rounded-xl flex flex-col items-center text-center hover:bg-white/5 transition-colors cursor-default"
              >
                <span className="material-symbols-outlined text-primary-container text-4xl mb-stack-md">
                  {item.icon}
                </span>
                <span className="font-inter font-semibold text-[12px] uppercase tracking-wider text-on-surface">
                  {item.name}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
