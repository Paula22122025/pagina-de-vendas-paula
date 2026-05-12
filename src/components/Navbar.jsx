import { motion } from 'framer-motion'

export default function Navbar() {
  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="bg-surface/60 backdrop-blur-xl border-b border-white/10 fixed top-0 left-0 w-full h-20 z-50 flex items-center"
    >
      <div className="flex justify-between items-center px-margin-mobile md:px-margin-desktop h-full w-full max-w-container-max mx-auto">
        <span className="text-body-lg font-montserrat font-bold tracking-tighter text-on-surface uppercase">
          PremiumWatch
        </span>
        
        <nav className="hidden md:flex gap-stack-lg">
          {['beneficios', 'saude', 'especificacoes', 'garantia'].map((item) => (
            <a 
              key={item}
              className="text-on-surface-variant font-inter font-semibold text-[12px] uppercase tracking-wider hover:text-on-surface transition-colors" 
              href={`#${item}`}
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </a>
          ))}
        </nav>

        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-primary-container text-on-primary-container px-6 py-2 rounded-full font-inter font-semibold text-[12px] uppercase glow-primary transition-all"
        >
          Compre Agora
        </motion.button>
      </div>
    </motion.header>
  )
}
