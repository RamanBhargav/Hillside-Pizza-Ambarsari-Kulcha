import React from 'react';
import { motion, Variants, HTMLMotionProps } from 'motion/react';

export const ease = [0.22, 1, 0.36, 1] as const;
export const spring = { type: 'spring', stiffness: 260, damping: 26, mass: 0.8 } as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.5, ease } },
};

export const stagger = (delay = 0.08, start = 0.05): Variants => ({
  hidden: {},
  show: {
    transition: {
      staggerChildren: delay,
      delayChildren: start,
    },
  },
});

export const viewportOnce = {
  once: true,
  amount: 0.05,
  margin: '0px 0px 40px 0px',
} as const;

/**
 * Scroll fade-up reveal wrapper
 */
export interface RevealProps extends HTMLMotionProps<'div'> {
  delay?: number;
  direction?: 'up' | 'none';
  children: React.ReactNode;
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  ...props
}) => {
  const variants: Variants = direction === 'up'
    ? {
        hidden: { opacity: 0, y: 24 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.6, delay, ease },
        },
      }
    : {
        hidden: { opacity: 0 },
        show: {
          opacity: 1,
          transition: { duration: 0.5, delay, ease },
        },
      };

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};

/**
 * Stagger container for lists and grids
 */
export interface RevealGroupProps extends HTMLMotionProps<'div'> {
  staggerDelay?: number;
  startDelay?: number;
  children: React.ReactNode;
}

export const RevealGroup: React.FC<RevealGroupProps> = ({
  children,
  className = '',
  staggerDelay = 0.07,
  startDelay = 0.04,
  ...props
}) => {
  return (
    <motion.div
      variants={stagger(staggerDelay, startDelay)}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};

/**
 * Individual staggered child item
 */
export interface RevealItemProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
}

export const RevealItem: React.FC<RevealItemProps> = ({
  children,
  className = '',
  ...props
}) => {
  return (
    <motion.div
      variants={fadeUp}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};

/**
 * Standard card wrapper with subtle hover lift and spring tap
 */
export interface MotionCardProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  hoverLift?: boolean;
}

export const MotionCard: React.FC<MotionCardProps> = ({
  children,
  className = '',
  hoverLift = true,
  ...props
}) => {
  return (
    <motion.div
      whileHover={hoverLift ? { y: -4, transition: { duration: 0.25, ease } } : undefined}
      whileTap={{ scale: 0.99, transition: spring }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};

/**
 * Standard button wrapper with spring tap and subtle hover lift
 */
export interface MotionButtonProps extends HTMLMotionProps<'button'> {
  children: React.ReactNode;
}

export const MotionButton: React.FC<MotionButtonProps> = ({
  children,
  className = '',
  ...props
}) => {
  return (
    <motion.button
      whileHover={{ y: -1.5, transition: { duration: 0.2, ease } }}
      whileTap={{ scale: 0.97, transition: spring }}
      className={className}
      {...props}
    >
      {children}
    </motion.button>
  );
};

/**
 * Image container with smooth scale on card hover
 */
export interface ImageZoomProps {
  src: string;
  alt: string;
  className?: string;
  aspectRatio?: string;
}

export const ImageZoom: React.FC<ImageZoomProps> = ({
  src,
  alt,
  className = '',
  aspectRatio = 'aspect-[4/3]',
}) => {
  return (
    <div className={`overflow-hidden rounded-2xl ${aspectRatio} relative ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        className="w-full h-full object-cover will-change-transform"
        whileHover={{ scale: 1.05, transition: { duration: 0.5, ease } }}
      />
    </div>
  );
};

/**
 * Page transition wrapper for route changes
 */
export interface PageTransitionProps {
  children: React.ReactNode;
  className?: string;
}

export const PageTransition: React.FC<PageTransitionProps> = ({
  children,
  className = '',
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0, transition: { duration: 0.28, ease } }}
      exit={{ opacity: 0, y: -8, transition: { duration: 0.2, ease } }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
