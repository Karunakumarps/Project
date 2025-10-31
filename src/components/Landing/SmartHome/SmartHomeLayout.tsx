// import React, { useEffect, useState } from 'react';
// import { motion } from 'framer-motion';
// import Room from './Room';
// import Person from './Person';
// import { rooms, roomSequence } from './constants';

// const SmartHomeLayout: React.FC = () => {
//   const [currentRoom, setCurrentRoom] = useState('livingRoom');
//   const [isVisible, setIsVisible] = useState(false);
//   const [pathPosition, setPathPosition] = useState(0); // Track position along the path

//   useEffect(() => {
//     let currentIndex = 0;
//     let isAnimating = true;

//     const animate = async () => {
//       while (isAnimating) {
//         // Update room and path position
//         setCurrentRoom(roomSequence[currentIndex]);
//         setPathPosition(currentIndex / (roomSequence.length - 1));
        
//         await new Promise(resolve => setTimeout(resolve, 3000));
//         currentIndex = (currentIndex + 1) % roomSequence.length;
//       }
//     };

//     if (isVisible) {
//       animate();
//     }

//     return () => {
//       isAnimating = false;
//     };
//   }, [isVisible]);

//   return (
//     <motion.div 
//       className="relative aspect-[16/9] bg-gray-800 rounded-2xl overflow-hidden shadow-2xl"
//       onViewportEnter={() => setIsVisible(true)}
//       onViewportLeave={() => setIsVisible(false)}
//     >
//       {/* Background Pattern */}
//       <div className="absolute inset-0 bg-gray-900/50 backdrop-blur-sm" />
      
//       {/* Floor Pattern */}
//       <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:20px_20px]" />

//       {/* Path Indicator */}
//       <motion.div
//         className="absolute h-1 bg-blue-400/30 bottom-10 left-[10%] right-[10%] rounded-full"
//         style={{
//           backgroundImage: 'linear-gradient(90deg, rgba(96, 165, 250, 0.5) 0%, rgba(96, 165, 250, 0.1) 100%)',
//           backgroundSize: '200% 100%',
//           backgroundPosition: `${pathPosition * 100}% 0`
//         }}
//       />

//       {/* Rooms */}
//       {rooms.map(room => (
//         <Room
//           key={room.id}
//           name={room.name}
//           position={room.position}
//           isActive={currentRoom === room.id}
//           furniture={[]}
//           icon={room.icon}
//         />
//       ))}

//       {/* Person */}
//       <Person currentRoom={currentRoom} />

//       {/* Light Bulbs */}
//       {rooms.map(room => (
//         <motion.div
//           key={`light-${room.id}`}
//           className="absolute w-6 h-6"
//           style={{
//             top: room.position.includes('top') ? '15%' : '75%',
//             left: room.position.includes('left') ? '15%' : 
//                   room.position.includes('right') ? '85%' : '50%',
//             transform: 'translate(-50%, -50%)'
//           }}
//         >
//           <motion.div
//             className="w-full h-full rounded-full"
//             animate={{
//               backgroundColor: currentRoom === room.id ? '#FCD34D' : '#4B5563',
//               boxShadow: currentRoom === room.id 
//                 ? '0 0 20px rgba(252, 211, 77, 0.7)' 
//                 : '0 0 0 rgba(75, 85, 99, 0)'
//             }}
//             transition={{ duration: 0.3 }}
//           />
//           <motion.div
//             className="absolute top-1/2 left-1/2 -translate-x-1/2 w-[2px] h-4 bg-gray-600"
//             style={{ transformOrigin: 'top' }}
//           />
//         </motion.div>
//       ))}
//     </motion.div>
//   );
// };

// export default SmartHomeLayout;
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Room from './Room';
import Person from './Person';
import { rooms, roomSequence } from './constants';

const SmartHomeLayout: React.FC = () => {
  const [currentRoom, setCurrentRoom] = useState('livingRoom');
  const [isVisible, setIsVisible] = useState(false);
  const [pathPosition, setPathPosition] = useState(0);
  const [showAll, setShowAll] = useState(false); // 👈 new state

  useEffect(() => {
    let currentIndex = 0;
    let isAnimating = true;

    const animate = async () => {
      while (isAnimating) {
        setCurrentRoom(roomSequence[currentIndex]);
        setPathPosition(currentIndex / (roomSequence.length - 1));
        await new Promise(resolve => setTimeout(resolve, 3000));
        currentIndex = (currentIndex + 1) % roomSequence.length;
      }
    };

    if (isVisible && !showAll) {
      animate();
    }

    return () => {
      isAnimating = false;
    };
  }, [isVisible, showAll]);

  return (
    <div className="relative w-full h-full flex flex-col items-center">
      {/* Toggle Button */}
      <button
        onClick={() => setShowAll(prev => !prev)}
        className="mb-2 px-4 py-2 bg-blue-600 text-white rounded-lg z-10"
      >
        {showAll ? 'Back to Normal View' : 'Show All Rooms'}
      </button>

      <motion.div
        className={`relative aspect-[16/9] bg-gray-800 rounded-2xl overflow-hidden shadow-2xl transition-transform duration-500`}
        onViewportEnter={() => setIsVisible(true)}
        onViewportLeave={() => setIsVisible(false)}
        style={{
          transform: showAll ? 'scale(0.8)' : 'scale(1)',
          transformOrigin: 'top center',
        }}
      >
        <div className="absolute inset-0 bg-gray-900/50 backdrop-blur-sm" />

        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:20px_20px]" />

        <motion.div
          className="absolute h-1 bg-blue-400/30 bottom-10 left-[10%] right-[10%] rounded-full"
          style={{
            backgroundImage: 'linear-gradient(90deg, rgba(96, 165, 250, 0.5) 0%, rgba(96, 165, 250, 0.1) 100%)',
            backgroundSize: '200% 100%',
            backgroundPosition: `${pathPosition * 100}% 0`,
          }}
        />

        {rooms.map(room => (
          <Room
            key={room.id}
            name={room.name}
            position={room.position}
            isActive={currentRoom === room.id}
            furniture={[]}
            icon={room.icon}
          />
        ))}

        {!showAll && <Person currentRoom={currentRoom} />}

        {rooms.map(room => (
          <motion.div
            key={`light-${room.id}`}
            className="absolute w-6 h-6"
            style={{
              top: room.position.includes('top') ? '15%' : '75%',
              left: room.position.includes('left') ? '15%' : 
                    room.position.includes('right') ? '85%' : '50%',
              transform: 'translate(-50%, -50%)'
            }}
          >
            <motion.div
              className="w-full h-full rounded-full"
              animate={{
                backgroundColor: currentRoom === room.id ? '#FCD34D' : '#4B5563',
                boxShadow: currentRoom === room.id 
                  ? '0 0 20px rgba(252, 211, 77, 0.7)' 
                  : '0 0 0 rgba(75, 85, 99, 0)'
              }}
              transition={{ duration: 0.3 }}
            />
            <motion.div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 w-[2px] h-4 bg-gray-600"
              style={{ transformOrigin: 'top' }}
            />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default SmartHomeLayout;
