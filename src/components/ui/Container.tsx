import type { ElementType, ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface ContainerProps {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  narrow?: boolean;
}

export function Container({ children, className, as: Component = 'div', narrow = false }: ContainerProps) {
  return (
    <Component className={cn('mx-auto w-full px-5 sm:px-8 lg:px-10', narrow ? 'max-w-4xl' : 'max-w-7xl', className)}>
      {children}
    </Component>
  );
}
