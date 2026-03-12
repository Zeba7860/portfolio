import { type ReactNode, useRef, useMemo } from 'react';
import { motion, useInView, type Variants } from 'framer-motion';

interface Props {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  once?: boolean;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  distance?: number;
}

const directionMap: Record<string, { x?: number; y?: number }> = {
  up: { y: 40 },
  down: { y: -40 },
  left: { x: 40 },
  right: { x: -40 },
  none: {},
};

export default function FadeIn({
  children,
  className,
  delay = 0,
  duration = 0.7,
  once = true,
  direction = 'up',
  distance = 40,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, margin: '-60px' });

  const variants: Variants = useMemo(() => {
    const dir = directionMap[direction];
    const scaledDir: Record<string, number> = {};
    if (dir.x !== undefined) scaledDir.x = (dir.x / 40) * distance;
    if (dir.y !== undefined) scaledDir.y = (dir.y / 40) * distance;

    return {
      hidden: { opacity: 0, ...scaledDir },
      visible: {
        opacity: 1,
        x: 0,
        y: 0,
        transition: { duration, delay, ease: [0.25, 0.4, 0.25, 1] },
      },
    };
  }, [direction, distance, duration, delay]);

  return (
    <motion.div
      ref={ref}
      variants={variants}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      className={className}
    >
      {children}
    </motion.div>
  );
}
