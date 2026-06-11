import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import ParticleSystem from './ParticleSystem';
import styles from './MainScreen.module.css';

const poemLines = [
  "May your days be filled with joy,",
  "your heart with peace,",
  "and your journey with countless beautiful memories.",
  "Thank you for the light you bring into the lives of others.",
  "May every dream you cherish find its way to bloom.",
  "Happy Birthday."
];

export default function MainScreen() {
  const [lanterns, setLanterns] = useState([]);

  useEffect(() => {
    // Generate lanterns periodically
    const interval = setInterval(() => {
      setLanterns(prev => [...prev, {
        id: Date.now(),
        left: Math.random() * 100,
        duration: Math.random() * 10 + 15
      }]);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // Clean up old lanterns
  useEffect(() => {
    if (lanterns.length > 20) {
      setLanterns(prev => prev.slice(prev.length - 15));
    }
  }, [lanterns]);

  return (
    <motion.div 
      className={styles.container}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 3, ease: 'easeInOut' }}
    >
      <div className={styles.bgContainer}>
        <motion.img 
          src="/assets/bg.png" 
          className={styles.bgImg}
          initial={{ scale: 1, opacity: 0 }}
          animate={{ scale: 1.1, opacity: 0.5 }}
          transition={{ 
            opacity: { duration: 5 },
            scale: { duration: 30, ease: 'linear' } 
          }}
        />
        <div className={styles.vignette}></div>
      </div>

      <ParticleSystem />

      <motion.div 
        className={styles.centerpieceContainer}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 4 }}
      >
        <img src="/assets/cake.png" alt="Floral Birthday Cake" className={styles.cakeImg} />
      </motion.div>

      <motion.div 
        className={styles.messageContainer}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4, duration: 5 }}
      >
        <h1 className={styles.mainTitle}>HAPPY BIRTHDAY</h1>
        <div className={styles.poem}>
          {poemLines.map((line, idx) => (
            <motion.p
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 6 + (idx * 1.5), duration: 2 }}
            >
              {line}
            </motion.p>
          ))}
        </div>
      </motion.div>

      <div className={styles.lanternsContainer}>
        {lanterns.map(l => (
          <div 
            key={l.id} 
            className={styles.lantern} 
            style={{ 
              left: `${l.left}vw`, 
              animationDuration: `${l.duration}s` 
            }} 
          />
        ))}
      </div>
    </motion.div>
  );
}
