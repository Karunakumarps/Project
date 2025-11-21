// import React from 'react';
// import { motion } from 'framer-motion';
// import { Power } from 'lucide-react';
// import logo from '../../assets/Aiome Logo Black.png';
// const AnimatedLogo = () => {
//   return (
//     <div className="relative flex items-center">
//       {/* Animated Background Circles */}
//       <motion.div
//         className="absolute -inset-1"
//         animate={{
//           scale: [1, 1.2, 1],
//           opacity: [0.3, 0.1, 0.3],
//         }}
//         transition={{
//           duration: 3,
//           repeat: Infinity,
//           ease: "easeInOut"
//         }}
//       >
//         <div className="absolute inset-0 bg-blue-500/30 rounded-full blur-md" />
//       </motion.div>
      
//       {/* Switchboard Frame */}
//       <motion.div
//         className="relative bg-gradient-to-br from-gray-800 to-gray-900 p-2 rounded-xl border border-gray-700"
//         animate={{
//           boxShadow: [
//             "0 0 0 rgba(59, 130, 246, 0)",
//             "0 0 20px rgba(59, 130, 246, 0.5)",
//             "0 0 0 rgba(59, 130, 246, 0)"
//           ]
//         }}
//         transition={{
//           duration: 3,
//           repeat: Infinity,
//           ease: "easeInOut"
//         }}
//       >
//         {/* Power Icon */}
//         <motion.div
//           animate={{
//             scale: [1, 1.1, 1],
//           }}
//           transition={{
//             duration: 2,
//             repeat: Infinity,
//             ease: "easeInOut"
//           }}
//         >
//           <Power className="w-8 h-8 text-blue-400" />
//         </motion.div>

//         {/* Animated Dots */}
//         <div className="absolute -right-1 -top-1">
//           <motion.div
//             className="w-2 h-2 bg-blue-400 rounded-full"
//             animate={{
//               scale: [1, 1.5, 1],
//               opacity: [1, 0.5, 1],
//             }}
//             transition={{
//               duration: 1.5,
//               repeat: Infinity,
//               ease: "easeInOut"
//             }}
//           />
//         </div>
//         <div className="absolute -left-1 -bottom-1">
//           <motion.div
//             className="w-2 h-2 bg-green-400 rounded-full"
//             animate={{
//               scale: [1, 1.5, 1],
//               opacity: [1, 0.5, 1],
//             }}
//             transition={{
//               duration: 1.5,
//               repeat: Infinity,
//               ease: "easeInOut",
//               delay: 0.5
//             }}
//           />
//         </div>
//       </motion.div>

//       {/* Brand Text */}
//       <motion.div
//         initial={{ opacity: 0, x: -20 }}
//         animate={{ opacity: 1, x: 0 }}
//         className="ml-3"
//       >
//         <h1 className="text-2xl font-bold text-white">Aiome</h1>
//         <motion.p 
//           className="text-xs text-blue-400"
//           animate={{
//             opacity: [1, 0.7, 1]
//           }}
//           transition={{
//             duration: 2,
//             repeat: Infinity,
//             ease: "easeInOut"
//           }}
//         >
//           Bringing Peace to Your Home
//         </motion.p>
//       </motion.div>
//     </div>
//   );
// };

// export default AnimatedLogo;

import React from 'react';
import { motion } from 'framer-motion';
import aiomeLogo from '../../assets/Aiome Logo White.png'; 


const AnimatedLogo = () => {
  return (
    <div className="relative flex items-center">
      {/* Animated Background Circles */}
      <motion.div
        className="absolute -inset-1"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.1, 0.3],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <div className="absolute inset-0 bg-blue-500/30 rounded-full blur-md" />
      </motion.div>
      
      {/* Switchboard Frame */}
      <motion.div
        className="relative bg-gradient-to-br from-gray-800 to-gray-900 p-2 rounded-xl border border-gray-700"
        animate={{
          boxShadow: [
            "0 0 0 rgba(59, 130, 246, 0)",
            "0 0 20px rgba(59, 130, 246, 0.5)",
            "0 0 0 rgba(59, 130, 246, 0)"
          ]
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        {/* Using the imported logo */}
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <img 
            src={aiomeLogo} // Using the imported image variable
            alt="Aiome Brand Logo" 
            className="w-14 h-14 object-contain" // Ensures the image fits within the frame size
          />
        </motion.div>

        {/* Animated Dots*/}
        {/* <div className="absolute -right-1 -top-1">
          <motion.div
            className="w-2 h-2 bg-blue-400 rounded-full"
            animate={{
              scale: [1, 1.5, 1],
              opacity: [1, 0.5, 1],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div> */}
        {/* <div className="absolute -left-1 -bottom-1">
          <motion.div
            className="w-2 h-2 bg-green-400 rounded-full"
            animate={{
              scale: [1, 1.5, 1],
              opacity: [1, 0.5, 1],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5
            }}
          />
        </div> */}
      </motion.div>

      {/* Brand Text */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="ml-3"
      >
        <h1 className="text-2xl font-bold text-white">Aiome</h1>
        <motion.p 
          className="text-xs text-blue-400"
          animate={{
            opacity: [1, 0.7, 1]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          Bringing Peace to Your Home
        </motion.p>
      </motion.div>
    </div>
  );
};

export default AnimatedLogo;