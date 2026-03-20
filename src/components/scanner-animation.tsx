import { motion } from 'framer-motion';

const ScannerAnimation = () => (
  <motion.div
    className="absolute top-0 left-0 right-0 h-1.5 bg-accent/80 shadow-[0_0_15px_2px_hsl(var(--accent))]"
    initial={{ y: 0, opacity: 0.8 }}
    animate={{
      y: [0, 'calc(100% - 1.5px)', 0],
      opacity: [0.8, 0.8, 0.8],
    }}
    transition={{
      duration: 3,
      repeat: Infinity,
      ease: 'easeInOut',
      repeatType: 'loop',
    }}
  />
);

export default ScannerAnimation;
