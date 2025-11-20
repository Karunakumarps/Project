// import React, { useState,useEffect, useRef  } from 'react';
// import { useSelector } from "react-redux";

// import { motion, AnimatePresence } from 'framer-motion';
// import { 
//   Lightbulb, Fan, Tv, DoorClosed, Power, Trash2, X, Plus, 
//   Wifi, Camera, Speaker, Thermometer, Lock, Phone,
//   Smartphone, Mic, Radio, Printer, Monitor, Coffee,
//   Lamp, Wind, VideoIcon, Gamepad, Music, Bluetooth
// } from 'lucide-react';
// import { useDispatch } from 'react-redux';
// // import {  Switch,Switchboard,  BoardType,SwitchInfo } from '../store/types';//, Switch,
// import { LongPressPopup } from "./ui/LongPressPopup";
// import { toggleDecorativeMode } from '../store/houseSlice';
// //import serverFlatData from '../path-to-serverFlatData'; // Adjust the path
// import { loadHouseDataFromServer } from '../store/houseSlice';
// // import { RootState } from '../store/store';
// import { updateSwitchPosition,updateSensorPosition } from '../store/houseSlice';

// import { SensorPositionPopup } from './SensorPositionPopup';

// const SwitchboardList = ({
//   //switchboards = sampleResponse.flat_configs[0].FlatData[0].switchboards,
//   switchboards,
//   material,
//   onAddSwitch,
//   onRemoveSwitch,
//   onRemoveSwitchboard, 
//   onToggleRocker,
//   onBoardTypeChange,
//   onBoardMaterialChange, // Use this prop
//   startIndex,
//   roomName, 
//   isAttached = false
// }) => {
//   const [sensorEditingSide, setSensorEditingSide] = useState(null);
//   const currentRoom = useSelector((state) => state.house.currentRoom);
// //const rooms = useSelector((state: RootState) => state.house.flatData);
// const [hoveredBoard, setHoveredBoard] = useState(null);
//   const [showMoreOptions, setShowMoreOptions] = useState(null);
//   const [openBoardDropdown, setOpenBoardDropdown] = useState(null);
//   const [searchTerm,         setSearchTerm]       = useState('');
//      const [showModal, setShowModal] = useState(false);
//   const [selectedSwitch, setSelectedSwitch] = useState(null);
//  const [showSensorPositionModal, setShowSensorPositionModal] = useState(false);
// const [selectedSensorBoardId, setSelectedSensorBoardId] = useState(null);
//  //const [positionsMap, setPositionsMap] = useState<{[id: string]: {left: string|null; right: string|null}}>({});
// // const [selectedAhValue, setSelectedAhValue] = useState<string | null>(null);
// // const [selectedOpenValue, setSelectedOpenValue] = useState<string | null>(null);

// const [selectedOpenValue, setSelectedOpenValue] = useState(''); 
// const [selectedAhValue,   setSelectedAhValue]   = useState('');
// const [selectedSensorSide, setSelectedSensorSide] = useState({});  
// const longPressTimers = useRef({});
//  // CHANGED: refs to detect outside clicks
//  const [selectedSwitchPosition, setSelectedSwitchPosition] = useState(null);
//    const buttonRef = useRef<HTMLButtonElement>(null);
//    const dropdownRef = useRef<HTMLDivElement>(null);
 
   
//   const dispatch = useDispatch();
// const rooms = useSelector((state) =>
//   state.house.flatData.map((room) => room.location)
// );

//  // Initialize sensor side states
// useEffect(() => {
//   const initial = {};
//   switchboards.forEach((board) => {
//     // Preserve existing values if already present
//     const prev = selectedSensorSide[board.id];
//     // initial[board.id] = { left: false, right: false };
//     initial[board.id] = {
//       left: prev?.left ?? false,
//       right: prev?.right ?? false,
//     };
//   });
//   setSelectedSensorSide(initial);
// }, [switchboards]);
//   // Click outside to close dropdown
//    useEffect(() => {
//     function handleClickOutside(event) {
//       if (openBoardDropdown && dropdownRef.current && buttonRef.current) {
//         const target = event.target;
//         if (
//           !dropdownRef.current.contains(target) &&
//           !buttonRef.current.contains(target)
//         ) {
//           setOpenBoardDropdown(null);
//         }
//       }
//     }
//     document.addEventListener('mousedown', handleClickOutside);
//     return () => document.removeEventListener('mousedown', handleClickOutside);
//   }, [openBoardDropdown]);


 
// // Early return if no boards
// if (!Array.isArray(switchboards) || switchboards.length === 0) {
//       return <div style={{ color: 'white' }}>No switchboards available.</div>;
//     }
  
//      // CHANGED: close dropdown when clicking outside
//    // Log props for debugging – verify that server data is passed correctly.
//   console.log('SwitchboardList props:', { switchboards, roomName, isAttached });
  
//     console.log("Switchboards Data:", switchboards);

    

//   const primarySwitchTypes = [
//     { name: 'Light', icon: Lightbulb },
//     { name: 'Fan', icon: Fan },
//     { name: 'TV', icon: Tv },
//     { name: 'Door', icon: DoorClosed },
//     { name: 'Socket', icon: Power },
//   ];

//   const additionalSwitchItems= [
//     { name: 'Speaker', icon: Speaker },
//     { name: 'TV Box', icon: Tv },
//     { name: 'Gaming', icon: Gamepad },
//     { name: 'Projector', icon: VideoIcon },
//     { name: 'Music', icon: Music },
//     { name: 'Radio', icon: Radio },
//     { name: 'Camera', icon: Camera },
//     { name: 'Security', icon: Lock },
//     { name: 'Intercom', icon: Phone },
//     { name: 'Monitor', icon: Monitor },
//     { name: 'WiFi', icon: Wifi },
//     { name: 'Bluetooth', icon: Bluetooth },
//     { name: 'Smart Phone', icon: Smartphone },
//     { name: 'Microphone', icon: Mic },
//     { name: 'Printer', icon: Printer },
//     { name: 'Temperature', icon: Thermometer },
//     { name: 'Coffee Maker', icon: Coffee },
//     { name: 'Table Lamp', icon: Lamp },
//     { name: 'Ventilation', icon: Wind },
//   ];

  
//   // Filter the additional items based on the search term (case-insensitive)
//   const filteredAdditionalItems = additionalSwitchItems.filter(item =>
//     item.name.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   // const handleLongPress = (sw: Switch, sbId: string) => {
//   //   setSelectedSwitch({ switch: sw, switchboardId: sbId });
//   //   setShowModal(true);
//   // };

//   const handleLongPress = (sw, sbId) => {
//   setSelectedSwitch({ switch: sw, switchboardId: sbId });

//   //  If position is saved on the switch, retrieve it
//   const previousLeft = sw.position?.left || 'Normal';
//   const previousRight = sw.position?.right || null;

//   // Store for passing into LongPressPopup
//   setSelectedSwitchPosition({
//     left: previousLeft,
//     right: previousRight,
//   });

//   setShowModal(true);
// };


//     // const handlePositionSelect = (right: 'A' | 'H1' | 'H2' | 'H3') => {
//     const handlePositionSelect = (value) => {
//     if (selectedSwitch) {
//       dispatch(updateSwitchPosition({
//         switchId: selectedSwitch.switch.id,
//         switchboardId: selectedSwitch.switchboardId,
//         location: roomName,
//         position:{
//         // left: selectedSwitch.switch.position?.left ?? 'Normal', // fallback if no left
//         // right: right,
//         left: value.left,
//         right: value.right,
//       },
//         isAttached,
//       }));
//     }
//     setShowModal(false);
//   };
// const handleSensorPositionSelect = () => {
//     if (!selectedSensorBoardId || !sensorEditingSide) return;

//     // at least one side must be chosen:
//     if (!selectedOpenValue && !selectedAhValue) return;

//    dispatch(updateSensorPosition({
//      location:      roomName,
//      switchboardId: selectedSensorBoardId,
//      side:          sensorEditingSide,    // 'left' or 'right'
//      choice: {
//        open: selectedOpenValue,
//        ah:   selectedAhValue,
//      },
//      isAttached,
//    }));

//    setShowSensorPositionModal(false);
//  };
//   const handleToggleDecorative = (boardId) => {
//     dispatch(toggleDecorativeMode({ location: roomName, switchboardId: boardId, isAttached }));
//   };

//   const getBoardStyle = (material, isDecorative) => {
//     const baseStyle = 'relative rounded-3xl shadow-[0_8px_32px_rgba(0,0,0,0.1)] backdrop-blur-sm transition-all duration-300 hover:shadow-[0_12px_40px_rgba(0,0,0,0.15)] w-[320px] h-[280px] overflow-visible';//changed this to overflow-hidden this overflow-visible
    
//     if (isDecorative) {
//       return `${baseStyle} bg-gradient-to-br from-amber-100 to-rose-100 border-2 border-gold-300 shadow-[0_0_20px_rgba(251,191,36,0.3)]`;
//     }
    
//     switch (material) {
//       case 'wood':
//         return `${baseStyle} bg-[linear-gradient(135deg,#f3e6d8,#e6d5c3)] before:absolute before:inset-0 before:bg-[url('https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&q=80&w=1000')] before:opacity-30 before:bg-cover before:rounded-3xl before:z-0`;
//       case 'glass':
//         return `${baseStyle} bg-gradient-to-br from-white/40 to-white/20 border border-white/30`;
//       default:
//         return `${baseStyle} bg-gradient-to-br from-gray-100 to-gray-50`;
//     }
//   };

//   const getSwitchStyle = (material) => {
//     const baseStyle = 'relative p-2 rounded-lg transition-all duration-200 group';
    
//     switch (material) {
//       case 'wood':
//         return `${baseStyle} bg-[#654321]/20 hover:bg-[#654321]/30`;
//       case 'glass':
//         return `${baseStyle} bg-white/10 hover:bg-white/20 backdrop-blur-md`;
//       default:
//         return `${baseStyle} bg-gray-200/90 hover:bg-gray-300/90`;
//     }
//   };

//   // const handleSensorTypeChange = (boardId: string, isSensor: boolean) => {
//   //   onBoardTypeChange(boardId, isSensor ? 'sensor' : 'none');
   
//   // };
//   const handleSensorTypeChange = (boardId, isSensor) => {
//   onBoardTypeChange(boardId, isSensor ? 'sensor' : 'none'); // always call this
//  // Always update selected board and open popup if sensor
//   if (isSensor
//   ) {  
//     setSelectedSensorBoardId(boardId);
//     //setShowSensorPositionModal(true); // open popup for sensor
//   }
// };




// const renderBoardTypeSelector = (board) => {
//   const isSensor = board.boardType === 'sensor';

//   const leftChoice = board.sensorPosition?.left;
//   const rightChoice = board.sensorPosition?.right;

//   const leftActive = leftChoice?.open && leftChoice?.ah;
//   const rightActive = rightChoice?.open && rightChoice?.ah;

//   return (
//     <div className="flex  flex-col gap-2 mb-3">
//       {/* Sensor / Non‑Sensor toggle */}
//       <div className="flex items-center gap-1 p-1 rounded-lg bg-black/5">
//         <motion.label
//           onClick={() => {
//             onBoardTypeChange(board.id, 'sensor');
//             setSelectedSensorBoardId(board.id);
//           }}
//           className={`flex-1 px-2 py-1 text-xs text-center cursor-pointer transition-colors ${
//             isSensor ? 'bg-blue-500 text-white' : 'text-gray-600 hover:bg-black/5'
//           }`}
//         >
//           Sensor
//         </motion.label>
//         {/* <motion.label
//           onClick={() => onBoardTypeChange(board.id, 'none')}
//           className={`flex-1 px-2 py-1 text-xs text-center cursor-pointer transition-colors ${
//             !isSensor ? 'bg-blue-500 text-white' : 'text-gray-600 hover:bg-black/5'
//           }`}
//         > */}
//         <motion.label
//          onClick={() => {
//          // If the board is currently decorative, turn it OFF
//          if (board.isDecorative) {
//          handleToggleDecorative(board.id);
//           }
//            // Now, set the board type to 'none'
//            onBoardTypeChange(board.id, 'none');
//            }}
//            className={`flex-1 px-2 py-1 text-xs text-center cursor-pointer transition-colors ${
//            !isSensor ? 'bg-blue-500 text-white' : 'text-gray-600 hover:bg-black/5'
//            }`}
//          >
//           Non‑Sensor
//         </motion.label>
//       </div>

//       {/* Left & Right Sensor buttons (if board is sensor type) */}
//       {isSensor && (
//         <div className="flex items-center gap-1 p-1 rounded-lg bg-black/5">
//           <button
//             onClick={() => {
//               setSelectedSensorBoardId(board.id);
//               setSensorEditingSide('left');
//               setShowSensorPositionModal(true);
//             }}
//             className={`flex-1 py-2 rounded text-xs transition-colors ${
//               leftActive ? 'bg-blue-500 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'
//             }`}
//           >
//             Left Sensor
//           </button>
//           <button
//             onClick={() => {
//               setSelectedSensorBoardId(board.id);
//               setSensorEditingSide('right');
//               setShowSensorPositionModal(true);
//             }}
//             className={`flex-1 py-2 rounded text-xs transition-colors ${
//               rightActive ? 'bg-blue-500 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'
//             }`}
//           >
//             Right Sensor
//           </button>
//         </div>
//       )}
//     </div>
//   );
// };

//   return (
//     <AnimatePresence>
//       <motion.div 
//        key="board-grid-1"

//     initial={{ opacity: 0 }}
//     // layout="position" 
//     animate={{ opacity: 1 }}
//     exit={{ opacity: 0 }}
//     className="flex flex-wrap gap-6">
//         {switchboards.map((board, index) => (
//           <motion.div
            
//             key={board.id}
//             layout="position"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}  
//             exit={{ opacity: 0 }}
//             className={getBoardStyle(material, board.isDecorative)}
//             onMouseEnter={() => setHoveredBoard(board.id)}
//             onMouseLeave={() => setOpenBoardDropdown(null)} // CHANGED: also clear dropdown on leave layout
//             // CHANGED: clicking anywhere inside this board closes dropdown
//             onClick={() => setOpenBoardDropdown(null)}
//             // onMouseLeave={() => {
//             //   setHoveredBoard(null);
//             //   setShowMoreOptions(null);
//             //   setSearchTerm('');
//             // }}
//           >
//             {/* <div className="relative z-10 h-full flex flex-col p-3"> */}
//             <div className="relative z-10 h-full flex flex-col p-4">
//                 {/* Remove switchboard button  */}
//               <button
//                 onClick={() => onRemoveSwitchboard(board.id)}
//                 className=" p-1.5 rounded-full bg-red-500/10 hover:bg-red-500/20 text-red-500 transition-colors"
//               //  className="absolute top-1 right-1 p-1.5 rounded-full bg-red-500/10 hover:bg-red-500/20 text-red-500 transition-colors"
//               >
//                 <X size={14} />
//               </button>
              
//               {/* Switchboard title and decorative checkbox */}
//             <div className="flex justify-between items-center mb-2">
              
//   {/* <div className="text-xs font-medium text-gray-700">
//     Switchboard {startIndex + index + 1}
//   </div> */}

//   <input
//   type="text"
//   className="text-xs font-medium text-gray-700 bg-transparent border-b border-gray-300 focus:outline-none focus:border-blue-500 w-32"
//   // value={board.switchboardName ?? `Switchboard ${startIndex + index + 1}`}
//     value={
//     board.switchboardName && board.switchboardName.trim() !== ""
//       ? board.switchboardName
//       : `Switchboard ${startIndex + index + 1}`
//   }
// //   value={
// //   board.switchboardName !== undefined && board.switchboardName !== null
// //     ? board.switchboardName
// //     : `Switchboard ${startIndex + index + 1}`
// // }
//   onChange={(e) =>
//     dispatch({
//       type: 'house/updateSwitchboardName',
//       payload: {
//         location: roomName,
//         switchboardId: board.id,
//         name: e.target.value,
//         isAttached
//       },
//     })
//   }
// />


//   <div className="flex items-center gap-4">
//     <label className="flex items-center gap-1 cursor-pointer">
//       {/* <input
//         type="checkbox"
//         checked={board.isDecorative}
//         onChange={() => handleToggleDecorative(board.id)}
//         className="form-checkbox h-3 w-3 text-amber-500 rounded transition-colors"
//       /> */}
//       <input
//        type="checkbox"
//        checked={board.isDecorative}
//         onChange={() => {
//         // Check if we are about to turn DECORATIVE ON
//         if (!board.isDecorative) {
//          // If the board is currently 'Non-Sensor', auto-switch it to 'Sensor'
//          if (board.boardType === 'none') {
//            onBoardTypeChange(board.id, 'sensor');
//            }
//            }
//            // Now, toggle the decorative state
//            handleToggleDecorative(board.id);
//            }}
//           className="form-checkbox h-3 w-3 text-amber-500 rounded transition-colors"
//       />
//       <span className="text-[10px] text-gray-600">Decorative</span>
//     </label>
//     {onBoardMaterialChange && (
//       <select
//         value={board.material}
//         onChange={(e) =>
//           onBoardMaterialChange(
//             board.id,
//             e.target.value 
//           )
//         }
//         className="bg-gray-100 rounded px-2 py-0.5 text-xs text-gray-700"
//       >
//         <option value="plastic">Plastic</option>
//         <option value="wood">Wood</option>
//         <option value="glass">Glass</option>
//       </select>
//     )}
//   </div>
// </div>

//               {/* Decorative elements when mode is enabled */}
//               {board.isDecorative && (
//                 <motion.div
//                   initial={{ opacity: 0 }}
//                   animate={{ opacity: 1 }} 
//                   className="absolute inset-0 pointer-events-none"
//                 >
//                   <div className="absolute top-0 left-0 w-12 h-12 bg-gradient-to-br from-amber-200 to-transparent opacity-40" />
//                   <div className="absolute top-0 right-0 w-12 h-12 bg-gradient-to-bl from-rose-200 to-transparent opacity-40" />
//                   <div className="absolute bottom-0 left-0 w-12 h-12 bg-gradient-to-tr from-amber-200 to-transparent opacity-40" />
//                   <div className="absolute bottom-0 right-0 w-12 h-12 bg-gradient-to-tl from-rose-200 to-transparent opacity-40" />
//                 </motion.div>
//               )}
//                {/* Board Type Selector */}
//               {renderBoardTypeSelector(board)}

//               {/* Primary Switch Buttons */}
//                 <div className="relative">
//                   <div className="grid grid-cols-5 gap-1 mb-2">
//                     {primarySwitchTypes.map(({ name, icon: Icon }) => (
//                       <button
//                         key={`${board.id}-${name}`}
//                         onClick={() => onAddSwitch(board.id, name)}
//                         className="p-1.5 rounded-lg bg-black/5 hover:bg-black/10 transition-colors"
//                         title={`Add ${name} Switch`}
//                       >
//                         <Icon className="w-3.5 h-3.5 text-gray-600" />
//                       </button>
//                     ))}
//                   </div>
//                 </div>
            
//       {/*new*/}
//       <div className="relative mb-2">
//                 <button
//                   onClick={e => {
//                     e.stopPropagation();
//                     setOpenBoardDropdown(prev => (prev === board.id ? null : board.id));
//                     setSearchTerm('');
//                   }}
//                   className="px-2 py-1 bg-blue-600 rounded text-xs text-white hover:bg-blue-700"
//                 >

//                   ADD MORE
//                 </button>


//                 <AnimatePresence>
             
//         {/* old {showAdditional && ( */}
//         {/* CHANGED: render dropdown only for active board  {openBoardDropdown === board.id && (*/}
//         {openBoardDropdown === board.id && (
//                     <motion.div
//                       key="add-more-dropdown"
//                       initial={{ opacity: 0, y: -10 }}
//                       animate={{ opacity: 1, y: 0 }}
//                       exit={{ opacity: 0, y: -10 }}
//                       transition={{ duration: 0.2 }}
//                       className="absolute right-0 mt-1 w-48 bg-white text-black rounded shadow-md z-10"
//                     // CHANGED: prevent dropdown clicks from bubbling
//                     onClick={e => e.stopPropagation()}
//                     >
//                       {/* Search bar */}
//                       <div className="p-2 border-b border-gray-200">
//                         <input
//                           type="text"
//                           placeholder="Search"
//                           value={searchTerm}
//                           onChange={(e) => setSearchTerm(e.target.value)}
//                           className="w-full p-1 text-xs rounded border border-gray-300 focus:outline-none"
//                         />
//                       </div>
//                       {/* Scrollable list of filtered items */}
//                       <div className="max-h-48 overflow-y-auto">
//                         {filteredAdditionalItems.length === 0 ? (
//                           <div className="p-2 text-xs text-gray-600">
//                             No results
//                           </div>
//                         ) : (
//                           filteredAdditionalItems.map((item) => (
//                             <button
//                               key={item.name}
                              
                
                          
//                               onClick={e => {
//                                 e.stopPropagation();
//                                 onAddSwitch(board.id, item.name);
//                                 setOpenBoardDropdown(null); // CHANGED: close on select
//                                 setSearchTerm('');
//                               }}

//                               className="flex items-center gap-2 w-full p-2 hover:bg-blue-50 text-left text-xs"
//                             >
//                               <item.icon className="w-4 h-4 text-gray-700" />
//                               <span>{item.name}</span>
//                             </button>
//                           ))
//                         )}
//                       </div>
//                     </motion.div>
//                   )}
//                 </AnimatePresence>
//               </div>
//   {/* Switches Rendering */}
//               <div className="grid grid-cols-2 gap-1.5 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent pr-1">
//                 {board.switches
//                 .filter(switch_ => switch_.type !== "N/A") // Only show selected switches in UI//added line
//                 .map((switch_) => {
//                   // const allSwitchTypes = [
//                   //   ...primarySwitchTypes,
//                   //   ...additionalSwitchTypes.flatMap(category => category.items)
//                   // ];
//                   const allSwitchTypes = [                                
//                     ...primarySwitchTypes,
//                     ...additionalSwitchItems
//                   ]; 
//                   const IconComponent = allSwitchTypes.find(t => t.name === switch_.type)?.icon || Lightbulb;
//                   return (
//                     <motion.div
//                       key={`${board.id}-${switch_.id}`}//before changing key={`${board.id}-${switch_.swid}`}
//                       layout="position"
//                       initial={{ opacity: 0 }}
//                       animate={{ opacity: 1 }}
//                       exit={{ opacity: 0 }}
//                       className={getSwitchStyle(material)}
//                                           onMouseDown={() => {
//                       const timer = setTimeout(() => handleLongPress(switch_, board.id), 600);
//                       longPressTimers.current[`${board.id}-${switch_.id}`] = timer;
//                     }}
//                     onMouseUp={() => clearTimeout(longPressTimers.current[`${board.id}-${switch_.id}`])}
//                     onMouseLeave={() => clearTimeout(longPressTimers.current[`${board.id}-${switch_.id}`])}
            
//                     >
//                       <button
//                         onClick={() => onRemoveSwitch(board.id, switch_.id)}
//                         className="absolute -top-1 -right-1 p-1 rounded-full bg-red-500 text-white opacity-0 group-hover:opacity-100 transition-opacity"
//                       >
//                         <Trash2 size={10} />
//                       </button>
                      
//                       <div className="flex items-center justify-between mb-1">
//                         <IconComponent className="w-4 h-4 text-gray-700" />
//                         {material === 'wood' && (switch_.features?.rocker ?? false) && (
//                           <div className="w-1 h-1 rounded-full bg-green-400 animate-pulse" />
//                         )}
//                       </div>
//                        {/* Rocker Toggle */}
//                       <label className="flex items-center gap-1 cursor-pointer group/label">
//                         <input
//                           type="checkbox"
//                           checked={switch_.features?.rocker ?? false}
//                           onChange={() => onToggleRocker(board.id, switch_.id, switch_.features?.rocker??false)}//before  onChange={() => onToggleRocker(board.id, switch_.swid, switch_.features.rocker)}
//                           className="form-checkbox h-3 w-3 text-blue-500 rounded transition-colors"
//                         />
//                         <span className="text-[10px] text-gray-600 group-hover/label:text-gray-900 transition-colors">
//                           Rocker
//                         </span>
//                       </label>
//                        {/* Switch Position */}

//                     {/* <div className="text-[10px] text-gray-500 mt-1">
//                       Position: {switch_.position ?? "-"}
//                        </div> */}
//                        <div className="text-sm text-blue-500 font-semibold mt-1">
//                        {/* {switch_.position ?? ""} */}
//                        {typeof switch_.position === 'string'
//                          ? switch_.position
//                         : switch_.position
//                         ? `${switch_.position.left ?? ''} - ${switch_.position.right ?? ''}`
//                          : ''}
//                           </div>

                  

//                     </motion.div>
//                   );
//                 })}


//               </div>
          

//           </div>
//         </motion.div>
//       ))}
//     </motion.div>
//      <motion.div initial={{ opacity: 0 }} layout="position" animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-wrap gap-6">
//         {switchboards.map((board, index) => (
//           <motion.div key={board.id} layout="position" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
//             <div className="grid grid-cols-2 gap-1.5 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent pr-1">
//               {board.switches.filter(sw => sw.type !== "N/A").map((sw) => {
//                 const allSwitchTypes = [...primarySwitchTypes, ...additionalSwitchItems];
//                 const IconComponent = allSwitchTypes.find(t => t.name === sw.type)?.icon || Lightbulb;
//                 return (
//                   <motion.div
//                     key={`${board.id}-${sw.id}`}
//                     layout="position"
//                     initial={{ opacity: 0 }}
//                    //animate={{ opacity: 1 }}
//                     exit={{ opacity: 0 }}
//                     //className={getSwitchStyle(material)}
//                     onMouseDown={() => {
//                       const timer = setTimeout(() => handleLongPress(sw, board.id), 600);
//                       longPressTimers.current[`${board.id}-${sw.id}`] = timer;
//                     }}
//                     onMouseUp={() => clearTimeout(longPressTimers.current[`${board.id}-${sw.id}`])}
//                     onMouseLeave={() => clearTimeout(longPressTimers.current[`${board.id}-${sw.id}`])}
//                   >
//                     <IconComponent className="w-4 h-4 text-gray-700" />
//                   </motion.div>
//                 );
//               })}
//             </div>
//           </motion.div>
//         ))}
//       </motion.div> 
      
// {showModal && selectedSwitch && (
//     <motion.div
//       key="long-press-popup"
//       initial={{ opacity: 0, scale: 0.95 }}
//       animate={{ opacity: 1, scale: 1 }}
//       exit={{ opacity: 0, scale: 0.95 }}
//       transition={{ duration: 0.2 }}
//       className="fixed inset-0 flex items-center justify-center z-50 bg-black/30"
//     >
//       <LongPressPopup
//         rooms={rooms}
//         // wrap your handlePositionSelect so it pulls out `.right`
//         //onSelect={({ right, left }) => handlePositionSelect(right)}
//         initialLeft={selectedSwitch?.switch.position?.left ?? 'Normal'}
//         initialRight={selectedSwitch?.switch.position?.right ?? null}
//         onSelect={handlePositionSelect}
//         onClose={() => setShowModal(false)}
//       />
//     </motion.div>
//   )}

//   {showSensorPositionModal && selectedSensorBoardId && sensorEditingSide && (
//     <motion.div
//       key="sensor-position-popup"
//       initial={{ opacity: 0, y: 20 }}
//       animate={{ opacity: 1, y: 0 }}
//       exit={{ opacity: 0, y: 20 }}
//       transition={{ duration: 0.2 }}
//       className="fixed inset-0 flex items-center justify-center z-50"
//     >
//       <SensorPositionPopup
//         side={sensorEditingSide}
//         initialOpen={
//           switchboards.find(b => b.id === selectedSensorBoardId)
//             ?.sensorPosition?.[sensorEditingSide]?.open ?? null
//         }
//         initialAh={
//           switchboards.find(b => b.id === selectedSensorBoardId)
//             ?.sensorPosition?.[sensorEditingSide]?.ah ?? null
//         }
//         initialCheckbox={
//       switchboards.find(b => b.id === selectedSensorBoardId)
//       ?.sensorPosition?.[sensorEditingSide]?.checkbox ?? 0
//       }
//         onSelect={(side, choice) =>
//           dispatch(updateSensorPosition({
//             location: roomName,
//             switchboardId: selectedSensorBoardId,
//             side,
//             choice,
//             isAttached,
//           }))
//         }
//         onClose={() => setShowSensorPositionModal(false)}
//       />
//     </motion.div>
//   )}
// </AnimatePresence>
//   );
// }
// export default SwitchboardList;











import React, { useState,useEffect, useRef  } from 'react';
import { useSelector } from "react-redux";
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Lightbulb, Fan, Tv, DoorClosed, Power, Trash2, X, Plus, 
  Wifi, Camera, Speaker, Thermometer, Lock, Phone,
  Smartphone, Mic, Radio, Printer, Monitor, Coffee,
  Lamp, Wind, VideoIcon, Gamepad, Music, Bluetooth
} from 'lucide-react';
import { useDispatch } from 'react-redux';
import { toggleDecorativeMode } from '../store/houseSlice';
import { updateSwitchPosition,updateSensorPosition } from '../store/houseSlice';
import { SensorPositionPopup } from './SensorPositionPopup';
import { LongPressPopup } from "./ui/LongPressPopup"; // Assuming this is defined

const SwitchboardList = ({
  switchboards,
  material,
  onAddSwitch,
  onRemoveSwitch,
  onRemoveSwitchboard, 
  onToggleRocker,
  onBoardTypeChange,
  onBoardMaterialChange, 
  startIndex,
  roomName, 
  isAttached = false
}) => {
  const [sensorEditingSide, setSensorEditingSide] = useState(null);
  // --- NEW LOCAL STATE FOR INPUT CONTROL
const [editingBoard, setEditingBoard] = useState(null);
  const [tempName, setTempName] = useState('');

  // const currentRoom = useSelector((state) => state.house.currentRoom); // Not used
  const [hoveredBoard, setHoveredBoard] = useState(null);
  // const [showMoreOptions, setShowMoreOptions] = useState(null); // Not used
  const [openBoardDropdown, setOpenBoardDropdown] = useState(null);
  const [searchTerm,         setSearchTerm]       = useState('');
  const [showModal, setShowModal] = useState(false);
  const [selectedSwitch, setSelectedSwitch] = useState(null);
  const [showSensorPositionModal, setShowSensorPositionModal] = useState(false);
  const [selectedSensorBoardId, setSelectedSensorBoardId] = useState(null);
  const [selectedOpenValue, setSelectedOpenValue] = useState(''); 
  const [selectedAhValue,   setSelectedAhValue]   = useState('');
  // const [selectedSensorSide, setSelectedSensorSide] = useState({}); // Not used below
  const longPressTimers = useRef({});
  const [selectedSwitchPosition, setSelectedSwitchPosition] = useState(null);
  const buttonRef = useRef(null);
  const dropdownRef = useRef(null);
 
   
  const dispatch = useDispatch();
  const rooms = useSelector((state) =>
    state.house.flatData.map((room) => room.location)
  );

// --- NEW HANDLER FUNCTION ---
  const finalizeNameUpdate = (boardId, finalName) => {
      // Use the dispatch action imported from Redux
      dispatch(updateSwitchboardName({
          location: roomName,
          switchboardId: boardId,
          name: finalName,
          isAttached
      }));
      setEditingBoard(null); // Clear editing state
  };
  
  // Click outside to close dropdown (retained fix)
   useEffect(() => {
    function handleClickOutside(event) {
      if (openBoardDropdown && dropdownRef.current && buttonRef.current) {
        const target = event.target;
        if (
          !dropdownRef.current.contains(target) &&
          !buttonRef.current.contains(target)
        ) {
          setOpenBoardDropdown(null);
        }
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [openBoardDropdown]);


 
// Early return if no boards
if (!Array.isArray(switchboards) || switchboards.length === 0) {
      return <div style={{ color: 'white' }}>No switchboards available.</div>;
    }
  
    
  const primarySwitchTypes = [
    { name: 'Light', icon: Lightbulb },
    { name: 'Fan', icon: Fan },
    { name: 'TV', icon: Tv },
    { name: 'Door', icon: DoorClosed },
    { name: 'Socket', icon: Power },
  ];

  const additionalSwitchItems= [
    { name: 'Speaker', icon: Speaker },
    { name: 'TV Box', icon: Tv },
    { name: 'Gaming', icon: Gamepad },
    { name: 'Projector', icon: VideoIcon },
    { name: 'Music', icon: Music },
    { name: 'Radio', icon: Radio },
    { name: 'Camera', icon: Camera },
    { name: 'Security', icon: Lock },
    { name: 'Intercom', icon: Phone },
    { name: 'Monitor', icon: Monitor },
    { name: 'WiFi', icon: Wifi },
    { name: 'Bluetooth', icon: Bluetooth },
    { name: 'Smart Phone', icon: Smartphone },
    { name: 'Microphone', icon: Mic },
    { name: 'Printer', icon: Printer },
    { name: 'Temperature', icon: Thermometer },
    { name: 'Coffee Maker', icon: Coffee },
    { name: 'Table Lamp', icon: Lamp },
    { name: 'Ventilation', icon: Wind },
  ];

  
  // Filter the additional items based on the search term (case-insensitive)
  const filteredAdditionalItems = additionalSwitchItems.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleLongPress = (sw, sbId) => {
  setSelectedSwitch({ switch: sw, switchboardId: sbId });

  //  If position is saved on the switch, retrieve it
  const previousLeft = sw.position?.left || 'Normal';
  const previousRight = sw.position?.right || null;

  // Store for passing into LongPressPopup
  setSelectedSwitchPosition({
    left: previousLeft,
    right: previousRight,
  });

  setShowModal(true);
};


    const handlePositionSelect = (value) => {
    if (selectedSwitch) {
      dispatch(updateSwitchPosition({
        switchId: selectedSwitch.switch.id,
        switchboardId: selectedSwitch.switchboardId,
        location: roomName,
        position:{
        left: value.left,
        right: value.right,
        },
        isAttached,
      }));
    }
    setShowModal(false);
  };
const handleSensorPositionSelect = () => {
    if (!selectedSensorBoardId || !sensorEditingSide) return;

    // at least one side must be chosen:
    if (!selectedOpenValue && !selectedAhValue) return;

   dispatch(updateSensorPosition({
     location:      roomName,
     switchboardId: selectedSensorBoardId,
     side:          sensorEditingSide,    // 'left' or 'right'
     choice: {
       open: selectedOpenValue,
       ah:   selectedAhValue,
     },
     isAttached,
   }));

   setShowSensorPositionModal(false);
 };
  const handleToggleDecorative = (boardId) => {
    dispatch(toggleDecorativeMode({ location: roomName, switchboardId: boardId, isAttached }));
  };

  // IMPROVED UI/UX: Updated Board Styles
  const getBoardStyle = (material, isDecorative) => {
    // Increased height, cleaner shadow, and fixed size
    const baseStyle = 'relative rounded-xl shadow-lg transition-all duration-300 w-[320px] h-[350px] overflow-hidden'; 

    if (isDecorative) {
      return `${baseStyle} bg-gradient-to-br from-amber-50 to-rose-50 border-2 border-amber-300 shadow-[0_0_20px_rgba(251,191,36,0.5)]`;
    }
    
    switch (material) {
      case 'wood':
        return `${baseStyle} bg-[#fcf9f6] before:absolute before:inset-0 before:bg-[url('https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&q=80&w=1000')] before:opacity-10 before:bg-cover before:rounded-xl before:z-0`;
      case 'glass':
        return `${baseStyle} bg-white/30 backdrop-blur-lg border border-white/40 shadow-xl`;
      default:
        // Clean, modern plastic/matte finish
        return `${baseStyle} bg-white/95 border border-gray-100 shadow-md`;
    }
  };

  // IMPROVED UI/UX: Updated Switch Styles
  const getSwitchStyle = (material) => {
    const baseStyle = 'relative p-2 rounded-xl transition-all duration-200 group flex flex-col justify-center cursor-pointer'; 
    
    switch (material) {
      case 'wood':
        return `${baseStyle} bg-[#654321]/10 hover:bg-[#654321]/20 shadow-sm`;
      case 'glass':
        return `${baseStyle} bg-white/15 hover:bg-white/25 backdrop-blur-sm shadow-inner`;
      default:
        return `${baseStyle} bg-gray-100/90 hover:bg-gray-200/90 shadow-sm`;
    }
  };

  const handleSensorTypeChange = (boardId, isSensor) => {
  onBoardTypeChange(boardId, isSensor ? 'sensor' : 'none'); 
 // Always update selected board and open popup if sensor
  if (isSensor
  ) {  
    setSelectedSensorBoardId(boardId);
    //setShowSensorPositionModal(true); // open popup for sensor (kept commented for now)
  }
};

// IMPROVED UI/UX & FUNCTIONALITY: Sensor/Non-Sensor Toggle and Buttons
const renderBoardTypeSelector = (board) => {
  const isSensor = board.boardType === 'sensor';

  const leftChoice = board.sensorPosition?.left;
  const rightChoice = board.sensorPosition?.right;

  const leftActive = leftChoice?.open && leftChoice?.ah;
  const rightActive = rightChoice?.open && rightChoice?.ah;

  return (
    <div className="flex flex-col gap-2 mb-3">
      {/* Sensor / Non‑Sensor toggle - Updated Styling */}
      <div className="flex items-center gap-1 p-0.5 rounded-full bg-gray-200 text-xs">
        <motion.label
          onClick={() => {
            onBoardTypeChange(board.id, 'sensor');
            setSelectedSensorBoardId(board.id);
          }}
          className={`flex-1 px-3 py-1 text-center cursor-pointer rounded-full transition-colors font-medium ${
            isSensor ? 'bg-blue-600 text-white shadow-md' : 'text-gray-600 hover:text-blue-600'
          }`}
        >
          Sensor
        </motion.label>
        <motion.label
         onClick={() => {
         if (board.isDecorative) {
         handleToggleDecorative(board.id);
          }
           onBoardTypeChange(board.id, 'none');
           }}
           className={`flex-1 px-3 py-1 text-center cursor-pointer rounded-full transition-colors font-medium ${
           !isSensor ? 'bg-blue-600 text-white shadow-md' : 'text-gray-600 hover:text-blue-600'
           }`}
         >
          Non‑Sensor
        </motion.label>
      </div>

      {/* Left & Right Sensor buttons (if board is sensor type) - Updated Styling */}
      {isSensor && (
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setSelectedSensorBoardId(board.id);
              setSensorEditingSide('left');
              setShowSensorPositionModal(true);
            }}
            className={`flex-1 py-1.5 rounded-lg text-xs font-medium transition-colors border ${
              leftActive 
                ? 'bg-green-500 text-white border-green-600 shadow-sm' 
                : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
            }`}
          >
            Left Sensor
          </button>
          <button
            onClick={() => {
              setSelectedSensorBoardId(board.id);
              setSensorEditingSide('right');
              setShowSensorPositionModal(true);
            }}
            className={`flex-1 py-1.5 rounded-lg text-xs font-medium transition-colors border ${
              rightActive 
                ? 'bg-green-500 text-white border-green-600 shadow-sm' 
                : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
            }`}
          >
            Right Sensor
          </button>
        </div>
      )}
    </div>
  );
};


  return (
    <AnimatePresence>
      <motion.div 
       key="board-grid-1"
       initial={{ opacity: 0 }}
       animate={{ opacity: 1 }}
       exit={{ opacity: 0 }}
       className="flex flex-wrap gap-6">
        {switchboards.map((board, index) => (
          <motion.div
            
            key={board.id}
            layout="position"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}  
            exit={{ opacity: 0 }}
            className={getBoardStyle(board.material, board.isDecorative)} // Use board.material
            onMouseEnter={() => setHoveredBoard(board.id)}
            onMouseLeave={() => setOpenBoardDropdown(null)} 
            onClick={() => setOpenBoardDropdown(null)}
          >
            <div className="relative z-10 h-full flex flex-col p-4"> {/* Increased padding */}
                
                {/* Switchboard title, decorative checkbox, AND Close Button (UI FIX) */}
              <div className="flex justify-between items-start mb-3"> 
                
                <div className='flex flex-col'>
                  
                  {/* Auto-increment name if not custom-set */}
{/*                   <input
                    type="text"
                    className="text-sm font-semibold text-gray-800 bg-transparent border-b border-gray-300 focus:outline-none          focus:border-blue-500 w-full mb-2"
                    value={
                      board.switchboardName && board.switchboardName.trim() !== ""
                        ? board.switchboardName
                        : `Main Board ${startIndex + index + 1}` // Auto-incrementing name
                    }
                    onChange={(e) =>
                      dispatch({
                        type: 'house/updateSwitchboardName',
                        payload: {
                          location: roomName,
                          switchboardId: board.id,
                          name: e.target.value,
                          isAttached
                        },
                      })
                    }
                  /> */}
               

<input
    type="text"
    className="text-sm font-semibold text-gray-800 bg-transparent border-b border-gray-300 focus:outline-none          focus:border-blue-500 w-full mb-2"
    
    //  Controlled Value: Use local state (tempName) if editing, 
    //  otherwise use the Redux state value.
    value={
        editingBoard === board.id 
            ? tempName 
            : (board.switchboardName && board.switchboardName.trim() !== ""
                ? board.switchboardName
                : `${isAttached ? "Attached" : "Main"} Board ${startIndex + index + 1}`)
    }
    
    // Start editing (Focus): Set the local state to the current value.
    onFocus={() => {
        setEditingBoard(board.id);
        // Load current Redux name/default name into local state
        setTempName(board.switchboardName || `${isAttached ? "Attached" : "Main"} Board ${startIndex + index + 1}`);
    }}
    
    // Handle typing (Local Update): Update tempName immediately (smooth typing).
    onChange={(e) => setTempName(e.target.value)}
    
    // Finalize update (Dispatch Redux action) when focus is lost.
    onBlur={() => {
        if (editingBoard === board.id) {
            // Trim whitespace and dispatch the action via the handler function
            const finalName = tempName.trim() === "" ? tempName : tempName.trim();
            finalizeNameUpdate(board.id, finalName);
        }
    }}
    
    //  Also finalize on Enter key.
    onKeyDown={(e) => {
        if (e.key === 'Enter') {
            e.currentTarget.blur(); // This triggers onBlur, which calls finalizeNameUpdate
        }
    }}
/>

                  <div className="flex items-center gap-3">
                    <label className="flex items-center gap-1 cursor-pointer">
                      <input
                       type="checkbox"
                       checked={board.isDecorative}
                        onChange={() => {
                        if (!board.isDecorative) {
                         if (board.boardType === 'none') {
                           onBoardTypeChange(board.id, 'sensor');
                           }
                           }
                           handleToggleDecorative(board.id);
                           }}
                          className="form-checkbox h-3 w-3 text-amber-500 rounded transition-colors"
                      />
                      <span className="text-[10px] text-gray-600">Decorative</span>
                    </label>
                    {onBoardMaterialChange && (
                      <select
                        value={board.material}
                        onChange={(e) =>
                          onBoardMaterialChange(
                            board.id,
                            e.target.value 
                          )
                        }
                        className="bg-gray-100 rounded px-2 py-0.5 text-xs text-gray-700 border-none"
                      >
                        <option value="plastic">Plastic</option>
                        <option value="wood">Wood</option>
                        <option value="glass">Glass</option>
                      </select>
                    )}
                  </div>
                </div>


                {/* FIX: Move Close Button inside the header area */}
                <button
                  onClick={() => onRemoveSwitchboard(board.id)}
                  className="p-1 rounded-full bg-red-100 hover:bg-red-200 text-red-500 transition-colors self-start"
                  title="Remove Switchboard"
                >
                  <X size={12} />
                </button>
              </div>

                    
              {/* Decorative elements when mode is enabled */}
              {board.isDecorative && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }} 
                  className="absolute inset-0 pointer-events-none"
                >
                  <div className="absolute top-0 left-0 w-12 h-12 bg-gradient-to-br from-amber-200 to-transparent opacity-40" />
                  <div className="absolute top-0 right-0 w-12 h-12 bg-gradient-to-bl from-rose-200 to-transparent opacity-40" />
                  <div className="absolute bottom-0 left-0 w-12 h-12 bg-gradient-to-tr from-amber-200 to-transparent opacity-40" />
                  <div className="absolute bottom-0 right-0 w-12 h-12 bg-gradient-to-tl from-rose-200 to-transparent opacity-40" />
                </motion.div>
              )}
               {/* Board Type Selector */}
              {renderBoardTypeSelector(board)}

              {/* Primary Switch Buttons (IMPROVED UI) */}
              <div className="relative">
                <div className="grid grid-cols-5 gap-2">
                  {primarySwitchTypes.map(({ name, icon: Icon }) => (
                    <button
                      key={`${board.id}-${name}`}
                      onClick={() => onAddSwitch(board.id, name)}
                      className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors shadow-sm"
                      title={`Add ${name} Switch`}
                    >
                      <Icon className="w-4 h-4 text-gray-600" />
                    </button>
                  ))}
                </div>
              </div>
            
      {/* ADD MORE Button and Dropdown */}
      <div className="relative mt-3">
                <button
                  onClick={e => {
                    e.stopPropagation();
                    setOpenBoardDropdown(prev => (prev === board.id ? null : board.id));
                    setSearchTerm('');
                  }}
                  className="px-3 py-1.5 w-full bg-blue-500 rounded-lg text-xs font-semibold text-white hover:bg-blue-600 shadow-md transition-colors"
                >
      <Plus size={14} className="inline mr-1 -mt-0.5" /> ADD MORE SWITCHES
       </button>


                <AnimatePresence>
        {openBoardDropdown === board.id && (
                    <motion.div
                      key="add-more-dropdown"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute left-0 mt-2 w-full bg-white text-black rounded-lg shadow-xl z-50 border border-gray-100"
                      onClick={e => e.stopPropagation()}
                    >
                      {/* Search bar */}
                      <div className="p-2 border-b border-gray-200">
                        <input
                          type="text"
                          placeholder="Search"
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="w-full p-1 text-xs rounded border border-gray-300 focus:outline-none"
                        />
                      </div>
                      {/* Scrollable list of filtered items */}
                      <div className="max-h-48 overflow-y-auto">
                        {filteredAdditionalItems.length === 0 ? (
                          <div className="p-2 text-xs text-gray-600">
                            No results
                          </div>
                        ) : (
                          filteredAdditionalItems.map((item) => (
                            <button
                              key={item.name}
                              
                              onClick={e => {
                                e.stopPropagation();
                                onAddSwitch(board.id, item.name);
                                setOpenBoardDropdown(null); // close on select
                                setSearchTerm('');
                              }}

                              className="flex items-center gap-2 w-full p-2 hover:bg-blue-50 text-left text-xs"
                            >
                              <item.icon className="w-4 h-4 text-gray-700" />
                              <span>{item.name}</span>
                            </button>
                          ))
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
  {/* Switches Rendering (IMPROVED UI) */}
              <div className="grid grid-cols-2 gap-2 mt-4 overflow-y-auto max-h-[120px] scrollbar-thin scrollbar-thumb-gray-400/50 scrollbar-track-transparent pr-1">
                {board.switches
                .filter(switch_ => switch_.type !== "N/A") // Only show selected switches in UI
                .map((switch_) => {
                  
                  const allSwitchTypes = [                                
                    ...primarySwitchTypes,
                    ...additionalSwitchItems
                  ]; 
                  const IconComponent = allSwitchTypes.find(t => t.name === switch_.type)?.icon || Lightbulb;
                  return (
                    <motion.div
                      key={`${board.id}-${switch_.id}`}
                      layout="position"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className={getSwitchStyle(board.material)}
                      onMouseDown={() => {
                        const timer = setTimeout(() => handleLongPress(switch_, board.id), 600);
                        longPressTimers.current[`${board.id}-${switch_.id}`] = timer;
                      }}
                      onMouseUp={() => clearTimeout(longPressTimers.current[`${board.id}-${switch_.id}`])}
                      onMouseLeave={() => clearTimeout(longPressTimers.current[`${board.id}-${switch_.id}`])}
                    >
                      {/* Delete Button: Made smaller and fixed position */}
                      <button
                        onClick={() => onRemoveSwitch(board.id, switch_.id)}
                        className="absolute -top-1 -right-1 p-0.5 rounded-full bg-red-500 text-white opacity-0 group-hover:opacity-100 transition-opacity z-20"
                      >
                        <Trash2 size={9} />
                      </button>
                      
                      <div className="flex items-center gap-2 mb-1">
                        <IconComponent className="w-4 h-4 text-gray-700" />
                        <span className="text-xs font-medium text-gray-800 truncate">{switch_.type}</span>
                      </div>

                       {/* Rocker Toggle and Position Display */}
                      <div className="flex justify-between items-center mt-1">
                        <label className="flex items-center gap-1 cursor-pointer group/label">
                          <input
                            type="checkbox"
                            checked={switch_.features?.rocker ?? false}
                            onChange={() => onToggleRocker(board.id, switch_.id, switch_.features?.rocker??false)}
                            className="form-checkbox h-3 w-3 text-blue-500 rounded transition-colors"
                          />
                          <span className="text-[10px] text-gray-500 group-hover/label:text-gray-700 transition-colors">Rocker</span>
                        </label>
                        
                        <div className="text-[10px] text-blue-600 font-semibold">
                          {typeof switch_.position === 'string'
                            ? switch_.position
                            : switch_.position
                              ? `${switch_.position.left ?? ''} - ${switch_.position.right ?? ''}`
                              : '-'}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}


              </div>
          

          </div>
        </motion.div>
      ))}
    </motion.div>
     {/* Removed redundant switch rendering block to clean up code */}
      
{showModal && selectedSwitch && (
    <motion.div
      key="long-press-popup"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 flex items-center justify-center z-50 bg-black/30"
    >
      <LongPressPopup
        rooms={rooms}
        initialLeft={selectedSwitch?.switch.position?.left ?? 'Normal'}
        initialRight={selectedSwitch?.switch.position?.right ?? null}
        onSelect={handlePositionSelect}
        onClose={() => setShowModal(false)}
      />
    </motion.div>
  )}

  {showSensorPositionModal && selectedSensorBoardId && sensorEditingSide && (
    <motion.div
      key="sensor-position-popup"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 flex items-center justify-center z-50"
    >
      <SensorPositionPopup
        side={sensorEditingSide}
        initialOpen={
          switchboards.find(b => b.id === selectedSensorBoardId)
            ?.sensorPosition?.[sensorEditingSide]?.open ?? null
        }
        initialAh={
          switchboards.find(b => b.id === selectedSensorBoardId)
            ?.sensorPosition?.[sensorEditingSide]?.ah ?? null
        }
        initialCheckbox={
      switchboards.find(b => b.id === selectedSensorBoardId)
      ?.sensorPosition?.[sensorEditingSide]?.checkbox ?? 0
      }
        onSelect={(side, choice) =>
          dispatch(updateSensorPosition({
            location: roomName,
            switchboardId: selectedSensorBoardId,
            side,
            choice,
            isAttached,
          }))
        }
        onClose={() => setShowSensorPositionModal(false)}
      />
    </motion.div>
  )}
</AnimatePresence>
  );
}
export default SwitchboardList;