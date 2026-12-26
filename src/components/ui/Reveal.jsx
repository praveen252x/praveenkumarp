import { motion, useReducedMotion } from "framer-motion";

/**
 * Reveal — fades + slides content up into view once, when it enters the
 * viewport. Respects prefers-reduced-motion by skipping the animation.
 */
export default function Reveal({ children, delay = 0, y = 24, className = "", as = "div", ...rest }) {
  const shouldReduceMotion = useReducedMotion();
  const Component = motion[as] || motion.div;

  return (
    <Component
      className={className}
      initial={shouldReduceMotion ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      {...rest}
    >
      {children}
    </Component>
  );
}
