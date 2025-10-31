import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RoomProps } from './types';

const Room: React.FC<RoomProps> = ({ 
  name, 
  position, 
  isActive,
  furniture,
  icon 
}) => {
  return (
    <div 
      className={`absolute ${position} rounded-lg overflow-hidden`}
      style={{ width: '32%', height: '45%' }}
    >
      {/* Room Background */}
      <motion.div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${icon})` }}
        animate={{
          opacity: isActive ? 1 : 0.3,
          filter: isActive ? 'brightness(1.2)' : 'brightness(0.5)'
        }}
        transition={{ duration: 0.5 }}
      />

      {/* Overlay for active state */}
      <motion.div
        className="absolute inset-0"
        animate={{
          backgroundColor: isActive ? 'rgba(252, 211, 77, 0.2)' : 'rgba(0, 0, 0, 0.4)'
        }}
        transition={{ duration: 0.5 }}
      />
      
      {/* Room Label */}
      <div className="relative z-10 p-4">
        <div className="text-white font-medium mb-2">{name}</div>
      </div>

      {/* Light Effect */}
      <AnimatePresence>
        {isActive && (
          <motion.div
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Ceiling light effect */}
            <motion.div
              className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32"
              animate={{
                opacity: [0.4, 0.6, 0.4],
                scale: [1, 1.1, 1]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <div className="w-full h-full -400/20 blur-2xl rounded-full" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 -400/40 rounded-full" />
            </motion.div>
            
            {/* Room ambient light */}
            <div className="absolute inset-0 bg-gradient-to-b from-yellow-400/20 via-transparent to-transparent" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Room;