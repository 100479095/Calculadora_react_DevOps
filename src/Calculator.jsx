import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Calculator() {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [newNumber, setNewNumber] = useState(true);

  const handleNumber = (num) => {
    if (newNumber) {
      setDisplay(String(num));
      setNewNumber(false);
    } else {
      setDisplay(display === '0' ? String(num) : display + num);
    }
  };

  const handleOperation = (op) => {
    const currentValue = parseFloat(display);
    
    if (previousValue === null) {
      setPreviousValue(currentValue);
    } else if (operation) {
      const result = calculate(previousValue, currentValue, operation);
      setDisplay(String(result));
      setPreviousValue(result);
    }
    
    setOperation(op);
    setNewNumber(true);
  };

  const calculate = (prev, current, op) => {
    switch (op) {
      case '+': return prev + current;
      case '-': return prev - current;
      case '×': return prev * current;
      case '÷': return current !== 0 ? prev / current : 0;
      default: return current;
    }
  };

  const handleEquals = () => {
    if (operation && previousValue !== null) {
      const result = calculate(previousValue, parseFloat(display), operation);
      setDisplay(String(result));
      setPreviousValue(null);
      setOperation(null);
      setNewNumber(true);
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setNewNumber(true);
  };

  const handleDecimal = () => {
    if (newNumber) {
      setDisplay('0.');
      setNewNumber(false);
    } else if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const handlePercent = () => {
    setDisplay(String(parseFloat(display) / 100));
  };

  const handleToggleSign = () => {
    setDisplay(String(parseFloat(display) * -1));
  };

  const Button = ({ children, onClick, variant = 'default', span = false }) => {
    const variants = {
      default: 'bg-stone-800 hover:bg-stone-700 text-stone-100',
      operator: 'bg-amber-600 hover:bg-amber-500 text-white font-bold',
      function: 'bg-stone-600 hover:bg-stone-500 text-stone-100',
      equals: 'bg-gradient-to-br from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white font-bold'
    };

    return (
      <motion.button
        whileTap={{ scale: 0.95 }}
        whileHover={{ scale: 1.05 }}
        onClick={onClick}
        className={`
          ${variants[variant]}
          ${span ? 'col-span-2' : ''}
          rounded-2xl text-2xl font-medium
          shadow-lg hover:shadow-xl
          transition-all duration-200
          active:shadow-md
          border-2 border-black/10
        `}
      >
        {children}
      </motion.button>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10"
      >
        <div className="bg-gradient-to-br from-stone-900 to-stone-800 rounded-3xl p-6 shadow-2xl border border-stone-700 max-w-md">
          {/* Header */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-6 text-center"
          >
            <h1 className="text-3xl font-bold bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent mb-1" style={{ fontFamily: "'Orbitron', sans-serif" }}>
              CALCULADORA
            </h1>
            <p className="text-stone-400 text-sm" style={{ fontFamily: "'Space Mono', monospace" }}>
              Matemáticas modernas
            </p>
          </motion.div>

          {/* Display */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-gradient-to-br from-stone-950 to-stone-900 rounded-2xl p-6 mb-6 border-2 border-stone-700 shadow-inner"
          >
            {operation && (
              <div className="text-amber-500 text-sm mb-1 font-mono">
                {previousValue} {operation}
              </div>
            )}
            <AnimatePresence mode="wait">
              <motion.div
                key={display}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.15 }}
                className="text-right text-5xl font-bold text-stone-100 overflow-hidden text-ellipsis"
                style={{ fontFamily: "'Orbitron', monospace" }}
              >
                {display}
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Button Grid */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, staggerChildren: 0.05 }}
            className="grid grid-cols-4 gap-3"
          >
            <Button variant="function" onClick={handleClear}>AC</Button>
            <Button variant="function" onClick={handleToggleSign}>±</Button>
            <Button variant="function" onClick={handlePercent}>%</Button>
            <Button variant="operator" onClick={() => handleOperation('÷')}>÷</Button>

            <Button onClick={() => handleNumber(7)}>7</Button>
            <Button onClick={() => handleNumber(8)}>8</Button>
            <Button onClick={() => handleNumber(9)}>9</Button>
            <Button variant="operator" onClick={() => handleOperation('×')}>×</Button>

            <Button onClick={() => handleNumber(4)}>4</Button>
            <Button onClick={() => handleNumber(5)}>5</Button>
            <Button onClick={() => handleNumber(6)}>6</Button>
            <Button variant="operator" onClick={() => handleOperation('-')}>−</Button>

            <Button onClick={() => handleNumber(1)}>1</Button>
            <Button onClick={() => handleNumber(2)}>2</Button>
            <Button onClick={() => handleNumber(3)}>3</Button>
            <Button variant="operator" onClick={() => handleOperation('+')}>+</Button>

            <Button span onClick={() => handleNumber(0)}>0</Button>
            <Button onClick={handleDecimal}>.</Button>
            <Button variant="equals" onClick={handleEquals}>=</Button>
          </motion.div>

          {/* Footer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-6 text-center text-stone-500 text-xs"
            style={{ fontFamily: "'Space Mono', monospace" }}
          >
            Hecho con React & GitHub Actions
          </motion.div>
        </div>
      </motion.div>

      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Space+Mono:wght@400;700&display=swap');
      `}</style>
    </div>
  );
}
