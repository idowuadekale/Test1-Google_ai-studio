import * as React from 'react';
import { cn } from '../../lib/utils';
import { motion } from 'motion/react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className, hover = true }: CardProps) {
  return (
    <motion.div
      whileHover={hover ? { y: -5, boxShadow: '0 20px 40px rgba(0,0,0,0.05)' } : {}}
      className={cn(
        'bg-white rounded-3xl border border-slate-100 p-8 transition-all duration-300',
        className
      )}
    >
      {children}
    </motion.div>
  );
}
