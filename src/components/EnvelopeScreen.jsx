import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './EnvelopeScreen.module.css';

export default function EnvelopeScreen({ onOpen }) {
  return (
    <motion.div 
      className={styles.container}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 2 } }}
    >
      <div className={styles.particles}></div>
      <motion.div 
        className={styles.envelopeWrapper}
        whileHover={{ scale: 1.05 }}
        onClick={onOpen}
      >
        <img src="/assets/envelope.png" alt="Elegant Envelope" className={styles.envelopeImg} />
        <p className={styles.instruction}>Click to Open</p>
      </motion.div>
    </motion.div>
  );
}
