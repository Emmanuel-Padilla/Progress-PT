import { useReducedMotion } from '@/hooks/useReducedMotion';
import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: 'div' | 'li';
}

export function Reveal({ children, className, delay = 0, as = 'div' }: RevealProps) {
  const Component = motion[as];
  const reduced = useReducedMotion();
  return (
    <Component
      className={cn(className)}
      initial={false}
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      variants={{ visible: { y: reduced ? 0 : [10, 0], transition: { duration: 0.5, delay } } }}
      transition={{ delay }}
    >
      {children}
    </Component>
  );
}
