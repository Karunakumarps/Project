import React from 'react';
import { motion } from 'framer-motion';

interface MotionSensorProps {
  position: { top: string; left: string };
  isActive: boolean;
}

const MotionSensor: React.FC<MotionSensorProps> = ({ position, isActive }) => {
  return (
    <motion.div
      className="absolute w-3 h-3"
      style={position}
    >
      {/* Sensor Ring */}
      <motion.div
        className="absolute inset-0 rounded-full"
        animate={{
          backgroundColor: isActive ? '#4ADE80' : '#EF4444',
          boxShadow: isActive 
            ? '0 0 20px rgba(74, 222, 128, 0.5)'
            : '0 0 20px rgba(239, 68, 68, 0.5)'
        }}
      />
      
      {/* Active Sensor Ripple */}
      {isActive && (
        <motion.div
          className="absolute inset-0 rounded-full bg-green-500"
          animate={{
            scale: [1, 2, 1],
            opacity: [0.5, 0, 0.5]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      )}
    </motion.div>
  );
};

export default MotionSensor;