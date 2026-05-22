'use client';

import { motion } from 'framer-motion';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  text?: string;
  fullScreen?: boolean;
}

export function LoadingSpinner({ size = 'md', text, fullScreen = false }: LoadingSpinnerProps) {
  const sizeMap = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
  };

  const dotSize = {
    sm: 'w-1.5 h-1.5',
    md: 'w-2 h-2',
    lg: 'w-3 h-3',
  };

  const containerClass = fullScreen
    ? 'fixed inset-0 flex items-center justify-center bg-background/80 backdrop-blur-sm z-50'
    : 'flex items-center justify-center';

  return (
    <div className={containerClass}>
      <div className="flex flex-col items-center gap-4">
        <div className={`${sizeMap[size]} relative`}>
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className={`absolute ${dotSize[size]} bg-primary rounded-full`}
              animate={{
                opacity: [1, 0.3, 1],
                scale: [1, 0.8, 1],
              }}
              transition={{
                duration: 1.2,
                delay: i * 0.2,
                repeat: Infinity,
              }}
              style={{
                top: '50%',
                left: '50%',
                transform: `rotate(${i * 120}deg) translateX(${size === 'sm' ? 12 : size === 'md' ? 16 : 20}px)`,
              }}
            />
          ))}
        </div>
        {text && (
          <motion.p
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-sm font-medium text-muted-foreground"
          >
            {text}
          </motion.p>
        )}
      </div>
    </div>
  );
}
