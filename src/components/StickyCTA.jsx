import { motion } from 'framer-motion'

export default function StickyCTA() {
  return (
    <motion.div 
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ delay: 2, duration: 0.5 }}
      className="fixed bottom-margin-mobile left-1/2 -translate-x-1/2 z-[100] w-[calc(100%-40px)] max-w-md"
    >
      <motion.button 
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full bg-primary-container text-on-primary-container py-5 px-8 rounded-full font-montserrat font-bold text-[18px] uppercase glow-primary shadow-2xl flex justify-between items-center group transition-all"
      >
        <span>Compre Agora</span>
        <span className="font-montserrat font-extrabold text-headline-md group-hover:scale-110 transition-transform">
          R$ 187,00
        </span>
      </motion.button>
    </motion.div>
  )
}
