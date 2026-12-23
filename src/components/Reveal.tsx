'use client'

import { motion, type HTMLMotionProps } from 'framer-motion'

type RevealProps = HTMLMotionProps<'div'> & { delay?: number; y?: number }

/**
 * Entrada suave al hacer scroll. Se activa apenas asoma el elemento (margen
 * positivo) para no dejar bandas vacías al grabar o al hacer scroll rápido.
 */
export default function Reveal({ delay = 0, y = 18, children, ...rest }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px 15% 0px' }}
      transition={{ duration: 0.55, delay, ease: 'easeOut' }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}
