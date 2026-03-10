
// // import React, { useEffect, useState } from 'react';
// // import { useDispatch, useSelector } from 'react-redux';
// // import { motion, AnimatePresence } from 'framer-motion';
// // import { Home, Plus, ChevronLeft } from 'lucide-react';
// // // import { RootState } from '../store/store';
// // import SwitchboardConfig from './SwitchboardConfig';
// // import { setCurrentRoom, addRoom } from '../store/houseSlice';
// // // import { FlatData, HouseType } from '../store/types';
// // import { useRef } from 'react';
// // import { deleteRoom } from '../store/houseSlice';
// // import { DEFAULT_ROOMS } from '../components/constants/defaultRooms';
// // import { Trash2 } from 'lucide-react';
// // import { useNavigate } from 'react-router-dom'; 
// // import { useLocation } from "react-router-dom";
// // import axios from 'axios';
// // import { clearFlatData} from '../store/houseSlice';


// // // interface RoomConfigurationProps {
// // //   houseType: HouseType;
// // //   onBack: () => void; 
// // // }

// // const RoomConfiguration= ({ houseType, onBack }) => {
// //   const dispatch = useDispatch();
// //   const navigate = useNavigate(); 
// //   const location = useLocation();

// //   const currentRoom = useSelector((state) => state.house.currentRoom);
// //   const flatData = useSelector((state) => state.house.flatData);
// //   const [showAll, setShowAll] = useState(false);

// //   // prefer selectedEmail from location.state (employee flow), else use logged-in user email
// //   const authUserEmail = useSelector((state) => state.auth.user?.email);
// //   // prefer selectedEmail from location.state (employee flow) else logged-in user email
// //   const selectedEmailFromState = location.state?.selectedEmail;
// //   const effectiveEmail = location.state?.selectedEmail ?? authUserEmail;
// //   // you still have selectedHomeId & selectedEmail available if needed:
// //   const selectedEmail = location.state?.selectedEmail;
// //   const selectedHomeId = location.state?.selectedHomeId;

// //   const role = location.state?.selectedRole || localStorage.getItem("selectedRole");

// //   const initializedRef = useRef(false);
// //   useEffect(() => {
// //         // Avoid running twice (React StrictMode) — we still want to run on mount once
// //     if (initializedRef.current) return;
// //     initializedRef.current = true;
// //     // helper for adding one room object to Redux
// //     const addRoomToRedux = (room) => {
// //       const newRoom= {
// //         name: room.location,
// //         location: room.location,
// //         switchboards: room.switchboards || [],
// //         subLocation: room.subLocation || [],
// //       };
// //       dispatch(addRoom(newRoom));
// //     };

// //     const addDefaultRooms = () => {
// //       if (houseType === 'Custom') return;
// //       const defaultRooms = [
// //         'Living Room',
// //         'Master Bedroom',
// //         ...(houseType === '2BHK' || houseType === '3BHK' || houseType === '4BHK' ? ['Bedroom 2'] : []),
// //         ...(houseType === '3BHK' || houseType === '4BHK' ? ['Bedroom 3'] : []),
// //         ...(houseType === '4BHK' ? ['Bedroom 4'] : []),
// //         'Kitchen',
// //         'Bathroom'
// //       ];

// //       dispatch(clearFlatData());
// //       defaultRooms.forEach(roomLocation => {
// //         const newRoom = {
// //           name: roomLocation,
// //           location: roomLocation,
// //           switchboards: [],
// //           subLocation: []
// //         };
// //         dispatch(addRoom(newRoom));
// //       });
// //       setShowAll(true);
// //     };
  
// //     const loadRooms = async () => {
// //       try {
// //         // If we don't have an email, fallback to defaults (employee might use location.state.selectedEmail)
// //         if (!effectiveEmail) {
// //           console.log('RoomConfiguration: no effectiveEmail, using defaults if needed');
// //           if (flatData.length === 0) addDefaultRooms();
// //           return;
// //         }

// //         console.log('RoomConfiguration: fetching server rooms for', effectiveEmail);
// //         const res = await axios.get(`${import.meta.env.VITE_APP_API_URL}/configurator/get_user_data.php?email=${effectiveEmail}`);
// //         const userData = res.data;
// //         console.log('RoomConfiguration: fetched userData', userData);
// //         if (!userData) {
// //           console.warn('No data returned from server for', effectiveEmail, res?.data);
// //         }
      
// //         const flatConfigs = userData?.flat_configs ?? [];

// //         if (flatConfigs.length > 0) {
// //           // Replace whatever is in Redux with server rooms (clear then add)
// //           dispatch(clearFlatData());

// //           // iterate server-provided flatConfigs -> FlatData
// //            // Add every FlatData entry returned by server
// //           flatConfigs.forEach((fc) => {
// //             (fc.FlatData || []).forEach((room) => {
// //               // add each server room into Redux
// //               addRoomToRedux(room);
// //             });
// //           });

// //           // if no currentRoom selected, pick the first server room
// //           // if (!currentRoom) {
// //             const firstRoom = flatConfigs[0]?.FlatData?.[0]?.location;
// //             if (firstRoom) {
// //               dispatch(setCurrentRoom(firstRoom));
// //             }
// //           // }

// //           setShowAll(true);
// //           console.log('RoomConfiguration: loaded rooms from server, count:', flatData.length);
// //           return;
// //         }

// //         // If server returned no rooms, and Redux empty, add defaults
// //         if (flatData.length === 0) {
// //           addDefaultRooms();
// //         }
// //       } catch (err) {
// //         console.error('Error fetching user data:', err);
// //         // On fetch failure, fall back to defaults if nothing exists
// //         if (flatData.length === 0) {
// //           addDefaultRooms();
// //         }
// //       }
// //     };

// //     loadRooms();
// //     // run when effectiveEmail or houseType changes
// //   }, [dispatch, houseType, effectiveEmail]); // intentionally not depending on flatData to avoid loops

// //   const handleAddRoom = (roomName) => {
// //     const newRoom = {
// //       name: roomName,
// //       location: roomName,
// //       switchboards: [],
// //       subLocation: []
// //     };
// //     dispatch(addRoom(newRoom));
// //   };

// //   const handleAddCustomRoom = () => {
// //     const roomLocation = prompt('Enter room location:');
// //     if (roomLocation && !flatData.some(room => room.location.toLowerCase() === roomLocation.toLowerCase())) {
// //       const newRoom= {
// //         name: roomLocation,
// //         location: roomLocation,
// //         switchboards: [],
// //         subLocation: []
// //       };
// //       dispatch(addRoom(newRoom));
// //       setShowAll(true);
// //     } else if (roomLocation) {
// //       alert('A room with this location already exists. Please choose a different location.');
// //     }
// //   };

// //   const handleRoomSelect = (location) => {
// //     dispatch(setCurrentRoom(location));
// //     setShowAll(false);
// //   };

// //   const handleDeleteRoom = (location) => {
// //     if (window.confirm(`Are you sure you want to delete "${location}"?`)) {
// //       dispatch(deleteRoom(location));
// //     }
// //   };

// //   return (
// //     // <div
// //     //   className="
// //     //     grid grid-cols-[250px_1fr]
// //     //     h-dvh
// //     //     overflow-auto
// //     //     bg-gray-900 text-white
// //     //   "
// //     // >
// //     <div
// //    className="
// //    /*  Use flex-col for mobile, switch to md:grid for desktop */
// //    flex flex-col md:grid md:grid-cols-[250px_1fr] 
// //    min-h-screen /* Use min-h-screen instead of h-dvh for better compatibility */
// //    overflow-y-auto /* Allow vertical scrolling */
// //    bg-gray-900 text-white
// //    "
// //   >
// //       {/* Sidebar */}
// //       {/* <aside className="bg-gray-800 py-6 px-4"> */}
// //       <aside className="bg-gray-800 py-4 px-4 w-full md:w-auto border-b border-gray-700 md:border-b-0">
// //         <button
// //           onClick={onBack}
// //           className="flex items-center text-white mb-4 hover:text-blue-400 transition-colors"
// //         >
// //           <ChevronLeft className="mr-2" />
// //           Back to House Types
// //         </button>

// //         <h2 className="text-xl text-white font-bold mb-4">{houseType}</h2>

// //         {/* <div className="flex flex-col space-y-2 overflow-y-auto max-h-[75vh] pr-1"> */}
// //         <div className="flex flex-col space-y-2 pr-1">
// //           {flatData.map(room => (
// //             <motion.div
// //               key={room.location}
// //               initial={{ opacity: 0, x: -10 }}
// //               animate={{ opacity: 1, x: 0 }}
// //               className={`flex items-center justify-between px-3 py-2 rounded-lg transition-all duration-200 cursor-pointer ${
// //                 currentRoom === room.location && !showAll
// //                   ? 'bg-blue-600 text-white'
// //                   : 'text-gray-300 hover:bg-gray-700'
// //               }`}
// //               onClick={() => handleRoomSelect(room.location)}
// //             >
// //               <div className="flex items-center gap-2">
// //                 <Home size={18} />
// //                 <span>{room.location}</span>
// //               </div>

// //               {!DEFAULT_ROOMS.includes(room.location) && (
// //                 <button
// //                   onClick={(e) => {
// //                     e.stopPropagation();
// //                     handleDeleteRoom(room.location);
// //                   }}
// //                   className="text-red-500 hover:text-red-700"
// //                   title="Delete Room"
// //                 >
// //                   <Trash2 size={16} />
// //                 </button>
// //               )}
// //             </motion.div>
// //           ))}

// //           <button
// //             onClick={handleAddCustomRoom}
// //             className="flex items-center px-3 py-2 rounded-lg text-gray-300 hover:bg-gray-700 transition-colors"
// //           >
// //             <Plus className="mr-2" size={18} />
// //             Add Room
// //           </button>
// //           {role === 'employee' && (
// //             <button
// //               onClick={() => navigate('/employee')}
// //               className="mt-4 flex items-center justify-center bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-4 py-2 rounded-lg shadow-md transition-colors"
// //             >
// //               <ChevronLeft className="mr-2" size={18} />
// //               Back to Overview
// //             </button>
// //           )}
// //         </div>
// //       </aside>

// //       {/* Main Config Section */}
// //       {/* <main className="flex-1 flex flex-col p-6 mt-10 overflow-y-auto bg-white bg-opacity-10 backdrop-blur-md rounded-lg"> */}
// //       {/* <main className="flex-1 flex flex-col p-4 md:p-6 overflow-y-auto w-full">  */} {/* Changed p-6 to p-4 for mobile */}
// //       <main className="relative flex-1 flex flex-col p-4 md:p-6 overflow-y-auto w-full">
// //         {/* <div className="flex justify-between items-center mb-4 px-4"> */}
// //         {/* Simplified the button alignment block */}
// //    <div className="flex justify-end items-center mb-8 px-0 md:px-4">
// //           <div className="w-1/3" />
// //           <div className="w-1/3 flex justify-center">
// //             {/* {flatData.length > 0 && (
// //               <button
// //                 onClick={() => setShowAll(prev => !prev)}
// //                 className="px-4 py-2 mb-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
// //               >
// //                 {showAll ? 'Back to Single Room View' : 'Show All Rooms'}
// //               </button>
// //             )} */}
// //           </div>
// //           <div className="w-1/3" />
// //         </div>

// //         <AnimatePresence mode="wait">
// //           {showAll ? (
// //             <motion.div
// //               initial={{ opacity: 0 }}
// //               animate={{ opacity: 1 }}
// //               exit={{ opacity: 0 }}
// //               className="space-y-6"
// //             >
// //               {flatData.map(room => (
// //                 <motion.div
// //                   key={room.location}
// //                   initial={{ opacity: 0, y: 10 }}
// //                   animate={{ opacity: 1, y: 0 }}
// //                   transition={{ duration: 0.3 }}
// //                   className="bg-white bg-opacity-10 backdrop-blur-md rounded-xl shadow p-4 text-white"
// //                 >
// //                   <h3 className="text-lg font-bold mb-2">{room.location}</h3>
// //                   <SwitchboardConfig roomName={room.location} />
// //                 </motion.div>
// //               ))}
// //             </motion.div>
// //           ) : currentRoom ? (
// //             <motion.div
// //               key={currentRoom}
// //               layout
// //               initial={{ opacity: 0, x: 20 }}
// //               animate={{ opacity: 1, x: 0 }}
// //               exit={{ opacity: 0, x: -20 }}
// //               transition={{ duration: 0.2 }}
// //               className="text-white"
// //             >
// //               <SwitchboardConfig roomName={currentRoom} />
// //             </motion.div>
// //           ) : (
// //             <motion.div
// //               initial={{ opacity: 0 }}
// //               animate={{ opacity: 1 }}
// //               className="h-full flex items-center justify-center text-gray-200"
// //             >
// //               {flatData.length === 0 ? (
// //                 <div className="text-center">
// //                   <h3 className="text-xl mb-4">Start by adding a room to your house</h3>
// //                   <button
// //                     onClick={handleAddCustomRoom}
// //                     className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-colors"
// //                   >
// //                     <Plus className="inline mr-2" size={20} />
// //                     Add First Room
// //                   </button>
// //                 </div>
// //               ) : (
// //                 'Select a room to configure switchboards'
// //               )}
// //             </motion.div>
// //           )}
// //         </AnimatePresence>
// //       </main>
// //     </div>
// //   );
// // };

// // export default RoomConfiguration;


// import React, { useEffect, useState, useRef } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { motion, AnimatePresence } from 'framer-motion';
// import { Home, Plus, ChevronLeft, Trash2 } from 'lucide-react';
// import { useNavigate, useLocation } from 'react-router-dom';
// import axios from 'axios';

// import SwitchboardConfig from './SwitchboardConfig';
// import { setCurrentRoom, addRoom, deleteRoom, clearFlatData } from '../store/houseSlice';
// import { DEFAULT_ROOMS } from '../components/constants/defaultRooms';

// const RoomConfiguration = ({ houseType, onBack }) => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const location = useLocation();

//   const currentRoom = useSelector((state) => state.house.currentRoom);
//   const flatData = useSelector((state) => state.house.flatData);
//   const [showAll, setShowAll] = useState(false);

//   const authUserEmail = useSelector((state) => state.auth.user?.email);
//   const effectiveEmail = location.state?.selectedEmail ?? authUserEmail;
//   const role = location.state?.selectedRole || localStorage.getItem("selectedRole");

//   const initializedRef = useRef(false);

//   useEffect(() => {
//     if (initializedRef.current) return;
//     initializedRef.current = true;

//     const addRoomToRedux = (room) => {
//       const newRoom = {
//         name: room.location,
//         location: room.location,
//         switchboards: room.switchboards || [],
//         subLocation: room.subLocation || [],
//       };
//       dispatch(addRoom(newRoom));
//     };

//     const addDefaultRooms = () => {
//       if (houseType === 'Custom') return;
//       const defaultRooms = [
//         'Living Room',
//         'Master Bedroom',
//         ...(houseType === '2BHK' || houseType === '3BHK' || houseType === '4BHK' ? ['Bedroom 2'] : []),
//         ...(houseType === '3BHK' || houseType === '4BHK' ? ['Bedroom 3'] : []),
//         ...(houseType === '4BHK' ? ['Bedroom 4'] : []),
//         'Kitchen',
//         'Bathroom'
//       ];

//       dispatch(clearFlatData());
//       defaultRooms.forEach(roomLocation => {
//         const newRoom = {
//           name: roomLocation,
//           location: roomLocation,
//           switchboards: [],
//           subLocation: []
//         };
//         dispatch(addRoom(newRoom));
//       });
//       setShowAll(true);
//     };

//     const loadRooms = async () => {
//       try {
//         if (!effectiveEmail) {
//           if (flatData.length === 0) addDefaultRooms();
//           return;
//         }

//         const res = await axios.get(`${import.meta.env.VITE_APP_API_URL}/configurator/get_user_data.php?email=${effectiveEmail}`);
//         const userData = res.data;
//         const flatConfigs = userData?.flat_configs ?? [];

//         if (flatConfigs.length > 0) {
//           dispatch(clearFlatData());
//           flatConfigs.forEach((fc) => {
//             (fc.FlatData || []).forEach((room) => {
//               addRoomToRedux(room);
//             });
//           });

//           const firstRoom = flatConfigs[0]?.FlatData?.[0]?.location;
//           if (firstRoom) {
//             dispatch(setCurrentRoom(firstRoom));
//           }
//           setShowAll(true);
//           return;
//         }

//         if (flatData.length === 0) {
//           addDefaultRooms();
//         }
//       } catch (err) {
//         console.error('Error fetching user data:', err);
//         if (flatData.length === 0) {
//           addDefaultRooms();
//         }
//       }
//     };

//     loadRooms();
//   }, [dispatch, houseType, effectiveEmail]);

//   const handleAddCustomRoom = () => {
//     const roomLocation = prompt('Enter room location:');
//     if (roomLocation && !flatData.some(room => room.location.toLowerCase() === roomLocation.toLowerCase())) {
//       const newRoom = {
//         name: roomLocation,
//         location: roomLocation,
//         switchboards: [],
//         subLocation: []
//       };
//       dispatch(addRoom(newRoom));
//       setShowAll(true);
//     } else if (roomLocation) {
//       alert('A room with this location already exists. Please choose a different location.');
//     }
//   };

//   const handleRoomSelect = (location) => {
//     dispatch(setCurrentRoom(location));
//     setShowAll(false);
//   };

//   const handleDeleteRoom = (location) => {
//     if (window.confirm(`Are you sure you want to delete "${location}"?`)) {
//       dispatch(deleteRoom(location));
//     }
//   };

//   return (
//     // FIX:
//     // 1. min-h-screen for Mobile (allows full page scroll)
//     // 2. md:h-screen + md:overflow-hidden for Desktop (locks layout, enables internal scrolling)
//     <div className="flex flex-col md:grid md:grid-cols-[250px_1fr] min-h-screen md:h-screen bg-gray-900 text-white md:overflow-hidden">
      
//       {/* Sidebar */}
//       <aside className="bg-gray-800 py-4 px-4 w-full md:w-auto border-b border-gray-700 md:border-b-0 md:border-r flex flex-col md:h-full z-20">
//         <button
//           onClick={onBack}
//           className="flex items-center text-gray-400 text-sm mb-6 hover:text-blue-400 transition-colors"
//         >
//           <ChevronLeft className="mr-1" size={16} />
//           Back to House Types
//         </button>

//         <h2 className="text-xl text-white font-bold mb-4 px-1">{houseType}</h2>

//         {/* List Container:
//             Mobile: max-h-[30vh] so it doesn't take whole screen, user can scroll it
//             Desktop: flex-1 to take full height
//         */}
//         <div className="flex flex-col space-y-2 pr-1 overflow-y-auto max-h-[30vh] md:max-h-none md:flex-1">
//           {flatData.map(room => (
//             <motion.div
//               key={room.location}
//               initial={{ opacity: 0, x: -10 }}
//               animate={{ opacity: 1, x: 0 }}
//               className={`flex items-center justify-between px-3 py-2 rounded-lg transition-all duration-200 cursor-pointer ${
//                 currentRoom === room.location && !showAll
//                   ? 'bg-blue-600 text-white'
//                   : 'text-gray-300 hover:bg-gray-700'
//               }`}
//               onClick={() => handleRoomSelect(room.location)}
//             >
//               <div className="flex items-center gap-2 min-w-0">
//                 <Home size={18} className="shrink-0" />
//                 <span className="truncate">{room.location}</span>
//               </div>

//               {!DEFAULT_ROOMS.includes(room.location) && (
//                 <button
//                   onClick={(e) => {
//                     e.stopPropagation();
//                     handleDeleteRoom(room.location);
//                   }}
//                   className="text-red-500 hover:text-red-700"
//                   title="Delete Room"
//                 >
//                   <Trash2 size={16} />
//                 </button>
//               )}
//             </motion.div>
//           ))}

//           <button
//             onClick={handleAddCustomRoom}
//             className="flex items-center px-3 py-2 rounded-lg text-gray-300 hover:bg-gray-700 transition-colors"
//           >
//             <Plus className="mr-2" size={18} />
//             Add Room
//           </button>
//         </div>

//         {role === 'employee' && (
//           <div className="mt-4 pt-4 border-t border-gray-700">
//             <button
//               onClick={() => navigate('/employee')}
//               className="w-full flex items-center justify-center bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-4 py-2 rounded-lg shadow-md transition-colors"
//             >
//               <ChevronLeft className="mr-2" size={18} />
//               Back to Overview
//             </button>
//           </div>
//         )}
//       </aside>

//       {/* Main Config Section */}
//       {/* FIX:
//           Mobile: h-auto (expands naturally)
//           Desktop: h-full + overflow-y-auto (independent scroll)
//       */}
//       <main className="relative flex-1 flex flex-col p-4 md:p-6 w-full md:h-full md:overflow-y-auto bg-gray-900">
        
//         {/* Hidden spacer div just to keep layout consistent */}
//         <div className="flex justify-end items-center mb-4 px-0 md:px-4 h-0 md:h-auto"></div>

//         <AnimatePresence mode="wait">
//           {showAll ? (
//             <motion.div
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               className="space-y-6"
//             >
//               {flatData.map(room => (
//                 <motion.div
//                   key={room.location}
//                   initial={{ opacity: 0, y: 10 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ duration: 0.3 }}
//                   className="bg-white bg-opacity-10 backdrop-blur-md rounded-xl shadow p-4 text-white"
//                 >
//                   <h3 className="text-lg font-bold mb-2">{room.location}</h3>
//                   <SwitchboardConfig roomName={room.location} />
//                 </motion.div>
//               ))}
//             </motion.div>
//           ) : currentRoom ? (
//             <motion.div
//               key={currentRoom}
//               layout
//               initial={{ opacity: 0, x: 20 }}
//               animate={{ opacity: 1, x: 0 }}
//               exit={{ opacity: 0, x: -20 }}
//               transition={{ duration: 0.2 }}
//               className="text-white"
//             >
//               {/* We pass the exact Room Name component here */}
//               <SwitchboardConfig roomName={currentRoom} />
//             </motion.div>
//           ) : (
//             <motion.div
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               className="h-full flex items-center justify-center text-gray-200"
//             >
//               {flatData.length === 0 ? (
//                 <div className="text-center">
//                   <h3 className="text-xl mb-4">Start by adding a room to your house</h3>
//                   <button
//                     onClick={handleAddCustomRoom}
//                     className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-colors"
//                   >
//                     <Plus className="inline mr-2" size={20} />
//                     Add First Room
//                   </button>
//                 </div>
//               ) : (
//                 'Select a room to configure switchboards'
//               )}
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </main>
//     </div>
//   );
// };

// export default RoomConfiguration;
import React, { useEffect, useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, Plus, ChevronLeft, Trash2, Minus } from 'lucide-react'; 
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';

import SwitchboardConfig from './SwitchboardConfig';
import SaveConfig from './SaveConfig'; 
import { setCurrentRoom, addRoom, deleteRoom, clearFlatData } from '../store/houseSlice';
import { DEFAULT_ROOMS } from '../components/constants/defaultRooms';

const RoomConfiguration = ({ houseType, onBack }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const currentRoom = useSelector((state) => state.house.currentRoom);
  const flatData = useSelector((state) => state.house.flatData);

  const [showAll, setShowAll] = useState(false);
  const [selectedRooms, setSelectedRooms] = useState([]); // NEW
  const [isMobile, setIsMobile] = useState(() => window.matchMedia("(max-width: 768px)").matches);

  const authUserEmail = useSelector((state) => state.auth.user?.email);
  const effectiveEmail = location.state?.selectedEmail ?? authUserEmail;
  const role = location.state?.selectedRole || localStorage.getItem("selectedRole");

  const initializedRef = useRef(false);

  /* ---------------- ROOM ORDER TOGGLE ---------------- */
  const handleToggleRoomOrder = (roomLocation) => {
    setSelectedRooms(prev => {
      if (prev.includes(roomLocation)) {
        return prev.filter(r => r !== roomLocation); // MINUS
      } else {
        return [...prev, roomLocation]; // PLUS
      }
    });
  };

  const orderedRooms = [
    ...selectedRooms
      .map(loc => flatData.find(r => r.location === loc))
      .filter(Boolean),
    ...flatData.filter(r => !selectedRooms.includes(r.location))
  ];
  /* ---------------------------------------------------- */

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 768px)");
    const handleChange = (e) => setIsMobile(e.matches);
    mediaQuery.addEventListener('change', handleChange);
    setIsMobile(mediaQuery.matches);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;

    const addDefaultRooms = () => {
      if (houseType === 'Custom') return;
      const defaultRooms = [
        'Living Room', 'Master Bedroom',
        ...(houseType === '2BHK' ? ['Bedroom 2'] : []),
        'Kitchen', 'Bathroom'
      ];
      dispatch(clearFlatData());
      defaultRooms.forEach(room =>
        dispatch(addRoom({ name: room, location: room, switchboards: [], subLocation: [] }))
      );
      setShowAll(true);
    };

    if (flatData.length === 0) addDefaultRooms();
  }, [dispatch, houseType]);

  const handleAddCustomRoom = () => {
    const roomLocation = prompt('Enter room location:');
    if (roomLocation && !flatData.some(r => r.location === roomLocation)) {
      dispatch(addRoom({ name: roomLocation, location: roomLocation, switchboards: [], subLocation: [] }));
    }
  };

  const handleRoomSelect = (location) => {
    dispatch(setCurrentRoom(location));
    setShowAll(false);
  };

  const handleDeleteRoom = (location) => {
    if (window.confirm(`Delete "${location}"?`)) {
      dispatch(deleteRoom(location));
      setSelectedRooms(prev => prev.filter(r => r !== location));
    }
  };

  return (
    <div className="flex h-screen bg-gray-900 text-white pt-16">

      {/* SIDEBAR */}
      <aside className="bg-gray-800 p-4 w-64 border-r border-gray-700">
        <h2 className="text-xl font-bold mb-4">{houseType}</h2>

        {orderedRooms.map(room => {
          const isSelected = selectedRooms.includes(room.location);

          return (
            <motion.div
              key={room.location}
              layout
              className={`flex items-center justify-between px-3 py-2 rounded-lg cursor-pointer mb-2 ${
                currentRoom === room.location ? 'bg-blue-600' : 'hover:bg-gray-700'
              }`}
              onClick={() => handleRoomSelect(room.location)}
            >
              <div className="flex items-center gap-2">
                <Home size={18} />
                <span>{room.location}</span>
              </div>

              <div className="flex items-center gap-2">
                {/* PLUS / MINUS */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleToggleRoomOrder(room.location);
                  }}
                  className="text-blue-400 hover:text-blue-600"
                >
                  {isSelected ? <Minus size={16} /> : <Plus size={16} />}
                </button>

                {!DEFAULT_ROOMS.includes(room.location) && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteRoom(room.location);
                    }}
                    className="text-red-500 hover:text-red-700"
                  >
                    <Trash2 size={16} />
                  </button>
                )}
              </div>
            </motion.div>
          );
        })}

        <button
          onClick={handleAddCustomRoom}
          className="flex items-center mt-3 px-3 py-2 rounded-lg hover:bg-gray-700"
        >
          <Plus size={18} className="mr-2" /> Add Room
        </button>
      </aside>

      {/* MAIN */}
      <main className="flex-1 p-6 overflow-y-auto">
        {currentRoom && <SwitchboardConfig roomName={currentRoom} />}
        {flatData.length > 0 && (
          <div className="mt-6 flex justify-end">
            <SaveConfig selectedRooms={selectedRooms}/>
          </div>
        )}
      </main>
    </div>
  );
};

export default RoomConfiguration;


// import React, { useEffect, useState, useRef } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { motion, AnimatePresence } from 'framer-motion';
// import { Home, Plus, ChevronLeft, Trash2 } from 'lucide-react'; 
// import { useNavigate, useLocation } from 'react-router-dom';
// import axios from 'axios';

// import SwitchboardConfig from './SwitchboardConfig';
// import SaveConfig from './SaveConfig'; 
// import { setCurrentRoom, addRoom, deleteRoom, clearFlatData } from '../store/houseSlice';
// import { DEFAULT_ROOMS } from '../components/constants/defaultRooms';

// const RoomConfiguration = ({ houseType, onBack }) => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const location = useLocation();

//   const currentRoom = useSelector((state) => state.house.currentRoom);
//   const flatData = useSelector((state) => state.house.flatData);
//   const [showAll, setShowAll] = useState(false);
//   const [isMobile, setIsMobile] = useState(() => window.matchMedia("(max-width: 768px)").matches);

//   const authUserEmail = useSelector((state) => state.auth.user?.email);
//   const effectiveEmail = location.state?.selectedEmail ?? authUserEmail;
//   const role = location.state?.selectedRole || localStorage.getItem("selectedRole");

//   const initializedRef = useRef(false);

//   useEffect(() => {
//     const mediaQuery = window.matchMedia("(max-width: 768px)");
//     const handleChange = (e) => setIsMobile(e.matches);
//     mediaQuery.addEventListener('change', handleChange);
//     setIsMobile(mediaQuery.matches);
//     return () => mediaQuery.removeEventListener('change', handleChange);
//   }, []);

//   // --- ROOM LOADING LOGIC ---
//   useEffect(() => {
//     if (initializedRef.current) return;
//     initializedRef.current = true;

//     const addRoomToRedux = (room) => {
//       const newRoom = {
//         name: room.location,
//         location: room.location,
//         switchboards: room.switchboards || [],
//         subLocation: room.subLocation || [],
//       };
//       dispatch(addRoom(newRoom));
//     };
          
//     const addDefaultRooms = () => {
//       if (houseType === 'Custom') return;
//       const defaultRooms = [
//         'Living Room', 'Master Bedroom',
//         ...(houseType === '2BHK' || houseType === '3BHK' || houseType === '4BHK' ? ['Bedroom 2'] : []),
//         ...(houseType === '3BHK' || houseType === '4BHK' ? ['Bedroom 3'] : []),
//         ...(houseType === '4BHK' ? ['Bedroom 4'] : []),
//         'Kitchen', 'Bathroom'
//       ];
//       dispatch(clearFlatData());
//       defaultRooms.forEach(roomLocation => {
//         dispatch(addRoom({ name: roomLocation, location: roomLocation, switchboards: [], subLocation: [] }));
//       });
//       setShowAll(true);
//     };

//     const loadRooms = async () => {
//       try {
//         if (!effectiveEmail) {
//           if (flatData.length === 0) addDefaultRooms();
//           return;
//         }
//         const res = await axios.get(`${import.meta.env.VITE_APP_API_URL}/configurator/get_user_data.php?email=${effectiveEmail}`);
//         const userData = res.data;
//         const flatConfigs = userData?.flat_configs ?? [];

//         if (flatConfigs.length > 0) {
//           dispatch(clearFlatData());
//           flatConfigs.forEach((fc) => {
//             (fc.FlatData || []).forEach((room) => addRoomToRedux(room));
//           });
//           const firstRoom = flatConfigs[0]?.FlatData?.[0]?.location;
//           if (firstRoom) dispatch(setCurrentRoom(firstRoom));
//           setShowAll(true);
//           return;
//         }
//         if (flatData.length === 0) addDefaultRooms();
//       } catch (err) {
//         if (flatData.length === 0) addDefaultRooms();
//       }
//     };
//     loadRooms();
//   }, [dispatch, houseType, effectiveEmail]);
  
//   const handleAddCustomRoom = () => {
//     const roomLocation = prompt('Enter room location:');
//     if (roomLocation && !flatData.some(room => room.location.toLowerCase() === roomLocation.toLowerCase())) {
//       dispatch(addRoom({ name: roomLocation, location: roomLocation, switchboards: [], subLocation: [] }));
//       setShowAll(true);
//     } else if (roomLocation) {
//       alert('A room with this location already exists.');
//     }
//   };

//   const handleRoomSelect = (location) => {
//     dispatch(setCurrentRoom(location));
//     setShowAll(false);
//   };

//   const handleDeleteRoom = (location) => {
//     if (window.confirm(`Are you sure you want to delete "${location}"?`)) {
//       dispatch(deleteRoom(location));
//     }
//   };

//   return (
//     <div className="flex flex-col md:grid md:grid-cols-[250px_1fr] h-screen bg-gray-900 text-white overflow-hidden relative pt-20 md:pt-16">
      
//       {/* SIDEBAR */}
//       <aside className="bg-gray-800 py-2 md:pt-4 md:pb-4 px-4 w-full md:w-auto border-b border-gray-700 md:border-b-0 md:border-r flex flex-row md:flex-col items-center md:items-stretch gap-4 md:gap-0 z-20 shrink-0 overflow-x-auto md:overflow-visible no-scrollbar">
//         <h2 className="text-xl text-white font-bold md:mb-4 px-1 hidden md:block">{houseType}</h2>

//         <div className="flex flex-row md:flex-col gap-3 md:gap-2 flex-1 md:flex-none items-center md:items-stretch overflow-x-auto md:overflow-visible no-scrollbar">
//           {flatData.map(room => (
//             <motion.div
//               key={room.location}
//               layout 
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               className={`flex items-center justify-between px-3 py-2 rounded-lg transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
//                 currentRoom === room.location && !showAll ? 'bg-blue-600 text-white' : 'text-gray-300 hover:bg-gray-700'
//               }`}
//               onClick={() => handleRoomSelect(room.location)}
//             >
//               <div className="flex items-center gap-2">
//                 <Home size={18} className="shrink-0" />
//                 <span>{room.location}</span>
//               </div>
//               {!DEFAULT_ROOMS.includes(room.location) && (
//                 <button
//                   onClick={(e) => { e.stopPropagation(); handleDeleteRoom(room.location); }}
//                   className="text-red-500 hover:text-red-700 ml-2"
//                 >
//                   <Trash2 size={16} />
//                 </button>
//               )}
//             </motion.div>
//           ))}
          
//           <button onClick={handleAddCustomRoom} className="flex items-center px-3 py-2 rounded-lg text-gray-300 hover:bg-gray-700 transition-colors whitespace-nowrap shrink-0 border border-gray-600 md:border-none">
//             <Plus className="md:mr-2" size={18} />
//             <span className="hidden md:inline">Add Room</span>
//             <span className="md:hidden">Add Room</span>
//           </button>
//         </div>

//         {role === 'employee' && (
//           <div className="hidden md:block mt-4 pt-4 border-t border-gray-700">
//             <button onClick={() => navigate('/employee')} className="w-full flex items-center justify-center bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-4 py-2 rounded-lg shadow-md transition-colors">
//               <ChevronLeft className="mr-2" size={18} /> Back to Overview
//             </button>
//           </div>
//         )}
//       </aside>

//       {/* MAIN CONTENT AREA */}
//       <main className="relative flex-1 flex flex-col p-4 md:p-6 w-full h-full overflow-y-auto bg-gray-900 pb-10">
//         <AnimatePresence mode="wait">
//           {showAll ? (
//             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6">
//               {flatData.map(room => (
//                 <motion.div key={room.location} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className="bg-white bg-opacity-10 backdrop-blur-md rounded-xl shadow p-4 text-white">
//                   <h3 className="text-lg font-bold mb-2">{room.location}</h3>
//                   <SwitchboardConfig roomName={room.location} />
//                 </motion.div>
//               ))}
//             </motion.div>
//           ) : currentRoom ? (
//             <motion.div key={currentRoom} layout initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.2 }} className="text-white">
//               <SwitchboardConfig roomName={currentRoom} />
//             </motion.div>
//           ) : (
//             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-full flex items-center justify-center text-gray-200">
//               {flatData.length === 0 ? (
//                 <div className="text-center">
//                   <h3 className="text-xl mb-4">Start by adding a room to your house</h3>
//                   <button onClick={handleAddCustomRoom} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-colors">
//                     <Plus className="inline mr-2" size={20} /> Add First Room
//                   </button>
//                 </div>
//               ) : 'Select a room to configure switchboards'}
//             </motion.div>
//           )}
//         </AnimatePresence>

//         {/* SAVE BUTTON */}
//         {flatData.length > 0 && (
//           <div className="w-full flex justify-end mt-8 mb-4 shrink-0">
//              <SaveConfig 
//                className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg shadow-lg transition-transform hover:scale-105 flex items-center gap-2 font-bold" 
//              />
//           </div>
//         )}
//       </main>
//     </div>
//   );
// };

// export default RoomConfiguration;

// import React, { useEffect, useState, useRef } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { motion, AnimatePresence } from 'framer-motion';
// import { Home, Plus, ChevronLeft, Trash2 } from 'lucide-react'; 
// import { useNavigate, useLocation } from 'react-router-dom';
// import axios from 'axios';

// import SwitchboardConfig from './SwitchboardConfig';
// import SaveConfig from './SaveConfig'; 
// import { setCurrentRoom, addRoom, deleteRoom, clearFlatData } from '../store/houseSlice';
// import { DEFAULT_ROOMS } from '../components/constants/defaultRooms';

// const RoomConfiguration = ({ houseType, onBack }) => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const location = useLocation();

//   const currentRoom = useSelector((state) => state.house.currentRoom);
//   const flatData = useSelector((state) => state.house.flatData);
//   const [showAll, setShowAll] = useState(false);

//   // State to track screen size
//   const [isMobile, setIsMobile] = useState(() => window.matchMedia("(max-width: 768px)").matches);

//   const authUserEmail = useSelector((state) => state.auth.user?.email);
//   const effectiveEmail = location.state?.selectedEmail ?? authUserEmail;
//   const role = location.state?.selectedRole || localStorage.getItem("selectedRole");

//   const initializedRef = useRef(false);

//   useEffect(() => {
//     const mediaQuery = window.matchMedia("(max-width: 768px)");
//     const handleChange = (e) => setIsMobile(e.matches);
//     mediaQuery.addEventListener('change', handleChange);
//     setIsMobile(mediaQuery.matches);
//     return () => mediaQuery.removeEventListener('change', handleChange);
//   }, []);

//   // --- ROOM LOADING LOGIC ---
//   useEffect(() => {
//     if (initializedRef.current) return;
//     initializedRef.current = true;

//     const addRoomToRedux = (room) => {
//       const newRoom = {
//         name: room.location,
//         location: room.location,
//         switchboards: room.switchboards || [],
//         subLocation: room.subLocation || [],
//       };
//       dispatch(addRoom(newRoom));
//     };
         
//     const addDefaultRooms = () => {
//       if (houseType === 'Custom') return;
//       const defaultRooms = [
//         'Living Room', 'Master Bedroom',
//         ...(houseType === '2BHK' || houseType === '3BHK' || houseType === '4BHK' ? ['Bedroom 2'] : []),
//         ...(houseType === '3BHK' || houseType === '4BHK' ? ['Bedroom 3'] : []),
//         ...(houseType === '4BHK' ? ['Bedroom 4'] : []),
//         'Kitchen', 'Bathroom'
//       ];
//       dispatch(clearFlatData());
//       defaultRooms.forEach(roomLocation => {
//         dispatch(addRoom({ name: roomLocation, location: roomLocation, switchboards: [], subLocation: [] }));
//       });
//       setShowAll(true);
//     };

//     const loadRooms = async () => {
//       try {
//         if (!effectiveEmail) {
//           if (flatData.length === 0) addDefaultRooms();
//           return;
//         }
//         const res = await axios.get(`${import.meta.env.VITE_APP_API_URL}/configurator/get_user_data.php?email=${effectiveEmail}`);
//         const userData = res.data;
//         const flatConfigs = userData?.flat_configs ?? [];

//         if (flatConfigs.length > 0) {
//           dispatch(clearFlatData());
//           flatConfigs.forEach((fc) => {
//             (fc.FlatData || []).forEach((room) => addRoomToRedux(room));
//           });
//           const firstRoom = flatConfigs[0]?.FlatData?.[0]?.location;
//           if (firstRoom) dispatch(setCurrentRoom(firstRoom));
//           setShowAll(true);
//           return;
//         }
//         if (flatData.length === 0) addDefaultRooms();
//       } catch (err) {
//         if (flatData.length === 0) addDefaultRooms();
//       }
//     };
//     loadRooms();
//   }, [dispatch, houseType, effectiveEmail]);
//   // -------------------------

//   const handleAddCustomRoom = () => {
//     const roomLocation = prompt('Enter room location:');
//     if (roomLocation && !flatData.some(room => room.location.toLowerCase() === roomLocation.toLowerCase())) {
//       dispatch(addRoom({ name: roomLocation, location: roomLocation, switchboards: [], subLocation: [] }));
//       setShowAll(true);
//     } else if (roomLocation) {
//       alert('A room with this location already exists.');
//     }
//   };

//   const handleRoomSelect = (location) => {
//     dispatch(setCurrentRoom(location));
//     setShowAll(false);
//   };

//   const handleDeleteRoom = (location) => {
//     if (window.confirm(`Are you sure you want to delete "${location}"?`)) {
//       dispatch(deleteRoom(location));
//     }
//   };

//   return (
//     <div className="flex flex-col md:grid md:grid-cols-[250px_1fr] h-screen bg-gray-900 text-white overflow-hidden relative pt-20 md:pt-16">
      
//       {/* SIDEBAR */}
//       {/* UPDATE: Removed 'Back Button' code and cleaned up top padding (md:pt-4) to remove the gap */}
//       <aside className="bg-gray-800 py-2 md:pt-4 md:pb-4 px-4 w-full md:w-auto border-b border-gray-700 md:border-b-0 md:border-r flex flex-row md:flex-col items-center md:items-stretch gap-4 md:gap-0 z-20 shrink-0 overflow-x-auto md:overflow-visible no-scrollbar">
        
//         {/* Back Button Removed Here */}

//         <h2 className="text-xl text-white font-bold md:mb-4 px-1 hidden md:block">{houseType}</h2>

//         {/* Room List Container */}
//         <div className="flex flex-row md:flex-col gap-3 md:gap-2 flex-1 md:flex-none items-center md:items-stretch overflow-x-auto md:overflow-visible no-scrollbar">
//           {flatData.map(room => (
//             <motion.div
//               key={room.location}
//               layout 
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               className={`flex items-center justify-between px-3 py-2 rounded-lg transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
//                 currentRoom === room.location && !showAll ? 'bg-blue-600 text-white' : 'text-gray-300 hover:bg-gray-700'
//               }`}
//               onClick={() => handleRoomSelect(room.location)}
//             >
//               <div className="flex items-center gap-2">
//                 <Home size={18} className="shrink-0" />
//                 <span>{room.location}</span>
//               </div>
//               {!DEFAULT_ROOMS.includes(room.location) && (
//                 <button
//                   onClick={(e) => { e.stopPropagation(); handleDeleteRoom(room.location); }}
//                   className="text-red-500 hover:text-red-700 ml-2"
//                 >
//                   <Trash2 size={16} />
//                 </button>
//               )}
//             </motion.div>
//           ))}
          
//           <button onClick={handleAddCustomRoom} className="flex items-center px-3 py-2 rounded-lg text-gray-300 hover:bg-gray-700 transition-colors whitespace-nowrap shrink-0 border border-gray-600 md:border-none">
//             <Plus className="md:mr-2" size={18} />
//             <span className="hidden md:inline">Add Room</span>
//             <span className="md:hidden">Add Room</span>
//           </button>
//         </div>

//         {role === 'employee' && (
//           <div className="hidden md:block mt-4 pt-4 border-t border-gray-700">
//             <button onClick={() => navigate('/employee')} className="w-full flex items-center justify-center bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-4 py-2 rounded-lg shadow-md transition-colors">
//               <ChevronLeft className="mr-2" size={18} /> Back to Overview
//             </button>
//           </div>
//         )}
//       </aside>

//       {/* MAIN CONTENT AREA */}
//       <main className="relative flex-1 flex flex-col p-4 md:p-6 w-full h-full overflow-y-auto bg-gray-900 pb-32 md:pb-6">
        
//         {/* MOBILE SAVE BUTTON: Only visible on mobile */}
//         {isMobile && (
//            <div className="w-full mb-6 shrink-0 md:hidden">
//               <SaveConfig className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-bold shadow-lg flex items-center justify-center gap-2" />
//            </div>
//         )}

//         <AnimatePresence mode="wait">
//           {showAll ? (
//             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6">
//               {flatData.map(room => (
//                 <motion.div key={room.location} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className="bg-white bg-opacity-10 backdrop-blur-md rounded-xl shadow p-4 text-white">
//                   <h3 className="text-lg font-bold mb-2">{room.location}</h3>
//                   <SwitchboardConfig roomName={room.location} />
//                 </motion.div>
//               ))}
//             </motion.div>
//           ) : currentRoom ? (
//             <motion.div key={currentRoom} layout initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.2 }} className="text-white">
//               <SwitchboardConfig roomName={currentRoom} />
//             </motion.div>
//           ) : (
//             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-full flex items-center justify-center text-gray-200">
//               {flatData.length === 0 ? (
//                 <div className="text-center">
//                   <h3 className="text-xl mb-4">Start by adding a room to your house</h3>
//                   <button onClick={handleAddCustomRoom} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-colors">
//                     <Plus className="inline mr-2" size={20} /> Add First Room
//                   </button>
//                 </div>
//               ) : 'Select a room to configure switchboards'}
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </main>

//       {/* DESKTOP SAVE BUTTON */}
//       {!isMobile && (
//         <SaveConfig className="hidden md:flex fixed bottom-6 right-6 z-50 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg shadow-lg transition-colors items-center gap-2" />
//       )}

//     </div>
//   );
// };

// export default RoomConfiguration;