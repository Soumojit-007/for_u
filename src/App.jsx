import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import EnvelopeScreen from './components/EnvelopeScreen';
import MainScreen from './components/MainScreen';

function App() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <AnimatePresence>
        {!isOpen && <EnvelopeScreen key="envelope" onOpen={() => setIsOpen(true)} />}
      </AnimatePresence>
      {isOpen && <MainScreen />}
    </>
  );
}

export default App;
