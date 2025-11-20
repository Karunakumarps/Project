// import React from 'react';
// import { motion } from 'framer-motion';
// import SmartHomeLayout from './SmartHome/SmartHomeLayout';

// const RoomSensor = () => {
//   return (
//     <section className="py-24 bg-gradient-to-b from-gray-800 to-gray-900">
//       <div className="container mx-auto px-6">
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.6 }}
//           className="text-center mb-16"
//         >
//           <h2 className="text-4xl font-bold text-white mb-4">
//             Intelligent Motion Sensing
//           </h2>
//           <p className="text-gray-400 max-w-2xl mx-auto">
//             Experience seamless automation as lights respond to your movement throughout your home
//           </p>
//         </motion.div>

//         <motion.div 
//           className="max-w-4xl mx-auto"
//           initial={{ opacity: 0 }}
//           whileInView={{ opacity: 1 }}
//           viewport={{ once: true }}
//         >
//           <SmartHomeLayout />

//           {/* Legend */}
//           <div className="mt-8 flex justify-center gap-8">
//             <div className="flex items-center gap-2">
//               <div className="w-3 h-3 rounded-full bg-green-500" />
//               <span className="text-sm text-gray-400">Active Sensor</span>
//             </div>
//             <div className="flex items-center gap-2">
//               <div className="w-3 h-3 rounded-full bg-red-500" />
//               <span className="text-sm text-gray-400">Inactive Sensor</span>
//             </div>
//           </div>

//           {/* Status Message */}
//           <motion.div 
//             className="mt-4 text-center"
//             animate={{
//               opacity: [0.5, 1, 0.5]
//             }}
//             transition={{
//               duration: 2,
//               repeat: Infinity
//             }}
//           >
//             <p className="text-gray-400">Watch as the smart home responds to movement</p>
//           </motion.div>
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default RoomSensor;