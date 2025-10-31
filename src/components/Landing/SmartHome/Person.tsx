import React from 'react';
import { motion } from 'framer-motion';

const Person: React.FC<{ currentRoom: string }> = ({ currentRoom }) => {
  // Updated position coordinates to match room layout
  const positions = {
    livingRoom: { x: '15%', y: '25%' },
    kitchen: { x: '45%', y: '25%' },
    bedroom: { x: '85%', y: '25%' },
    dining: { x: '45%', y: '75%' }
  };

  return (
    <motion.div
      className="absolute z-10"
      initial={positions.livingRoom}
      animate={positions[currentRoom as keyof typeof positions]}
      transition={{
        type: "spring",
        stiffness: 100,
        damping: 20,
        duration: 1
      }}
    >
      <div className="relative">
        <img 
          src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M12 2a5 5 0 015 5v2a5 5 0 01-10 0V7a5 5 0 015-5zM7.5 21.75c-.414 0-.75-.336-.75-.75v-4h-.25a2.5 2.5 0 00-2.5 2.5v1.5h13v-1.5a2.5 2.5 0 00-2.5-2.5H14v4c0 .414-.336.75-.75.75h-5.5z'/%3E%3C/svg%3E"
          alt="Person"
          className="w-12 h-12 text-white"
          style={{ filter: 'drop-shadow(0 0 8px rgba(59, 130, 246, 0.5))' }}
        />
        <motion.div
          className="absolute -bottom-2 left-1/2 transform -translate-x-1/2"
          animate={{
            y: [0, -2, 0],
            rotate: [-5, 5, -5]
          }}
          transition={{
            duration: 0.5,
            repeat: Infinity,
            ease: "linear"
          }}
        >
          <div className="w-8 h-1 bg-blue-400/50 rounded-full blur-sm" />
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Person;