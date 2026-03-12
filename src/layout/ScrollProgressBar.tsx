import { motion } from 'framer-motion';
import { useScrollProgress } from '@/hooks';

export default function ScrollProgressBar() {
  const progress = useScrollProgress();

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-gold via-gold-light to-gold"
      style={{ scaleX: progress / 100 }}
    />
  );
}
