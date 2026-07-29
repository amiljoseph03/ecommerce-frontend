import { useRef } from 'react';
import { motion } from 'framer-motion';
import useInView from '../hooks/useInView';

const Reveal = ({
  children,
  initial = { opacity: 0, y: 24 },
  animate = { opacity: 1, y: 0 },
  transition = { duration: 0.55, ease: 'easeOut' },
  threshold = 0.15,
  once = true,
  className = '',
  ...rest
}) => {
  const ref = useRef(null);
  const inView = useInView(ref, { threshold, once });

  return (
    <motion.div
      ref={ref}
      initial={initial}
      animate={inView ? animate : undefined}
      transition={transition}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
};

export default Reveal;
