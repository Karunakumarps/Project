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






 



import React, { useState, useEffect, useRef } from 'react';
import { useSelector, useDispatch } from "react-redux";
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Lightbulb, Fan, Tv, DoorClosed, Power, Trash2, X, Plus, 
  Wifi, Camera, Speaker, Thermometer, Lock, Phone, Check,
  Smartphone, Mic, Radio, Printer, Monitor, Coffee,
  Lamp, Wind, VideoIcon, Gamepad, Music, Bluetooth ,Moon, Snowflake, Droplets
} from 'lucide-react';
import { toggleDecorativeMode, updateSwitchboardName, updateSwitchPosition, updateSensorPosition } from '../store/houseSlice'; 
import { SensorPositionPopup } from './SensorPositionPopup';
import { LongPressPopup } from "./ui/LongPressPopup"; 

// --- ASSETS ---
import plastic1 from '../assets/plastic1.png';
import plastic2 from '../assets/plastic2.png';
import wood1 from '../assets/Board1.png';
import wood2 from '../assets/Board2.png';
import glass1 from '../assets/glass1.png';
import glass2 from '../assets/glass2.png';
import glass3 from '../assets/glass3.png';

const PLASTIC1_BG = plastic1; 
const PLASTIC2_BG = plastic2; 
const GLASS1_BG = glass1; 
const GLASS2_BG = glass2; 
const GLASS3_BG = glass3; 
const WOOD1_BG = wood1; 
const WOOD2_BG = wood2;

const materialOptions = [
    { name: 'Plastic', value: 'plastic' },
    { name: 'Wood', value: 'wood' },
    { name: 'Glass', value: 'glass' },
];

const getVariants = (materialType) => {
    if (materialType === 'wood' ) {
        return [
            { name: `${materialType} 1`, value: `${materialType}-1`, imageUrl: WOOD1_BG }, 
            { name: `${materialType} 2`, value: `${materialType}-2`, imageUrl: WOOD2_BG }, 
        ];      
    }
      else if ( materialType === 'plastic') {
        return [
            { name: `${materialType} 1`, value: `${materialType}-1`, imageUrl: PLASTIC1_BG }, 
            { name: `${materialType} 2`, value: `${materialType}-2`, imageUrl: PLASTIC2_BG }, 
        ];      
    }  
          
    return [            
        { name: `${materialType} 1`, value: `${materialType}-1`, imageUrl: GLASS1_BG},
        { name: `${materialType} 2`, value: `${materialType}-2`, imageUrl: GLASS2_BG},
        { name: `${materialType} 3`, value: `${materialType}-3`, imageUrl: GLASS3_BG},
    ];
};

// --- UPDATED MATERIAL VARIANT MODAL COMPONENT ---
// Matches Screenshot (510) and Screenshot (506)
const MaterialVariantModal = ({ boardId, materialType, initialVariant, onSelect, onClose }) => {
    const variants = getVariants(materialType);
    const initialSelectedVariant = variants.find(v => v.value === initialVariant) ? initialVariant : variants[0].value;

    const [selectedVariant, setSelectedVariant] = useState(initialSelectedVariant); 
    const [fullViewImage, setFullViewImage] = useState(null);

    const handleFinalSelect = () => {
        if (selectedVariant) {
            onSelect(boardId, selectedVariant);
        }
        onClose();
    };
    
    const ModalContent = (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            // Styling to match Screenshot (510)
            className="bg-white rounded-[2rem] shadow-2xl p-8 w-full max-w-2xl transform transition-all relative z-50 overflow-hidden" 
            onClick={(e) => e.stopPropagation()}
        >
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-[#1e293b]">
                    {materialType.charAt(0).toUpperCase() + materialType.slice(1)} Finishes
                </h3>
                <button
                    onClick={onClose}
                    className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 transition-colors"
                >
                    <X size={20} />
                </button>
            </div>

            <div className="border-t border-gray-100 mb-8"></div>

            <div className="flex gap-6 mb-10 justify-center"> 
                {variants.map((option) => (
                    <div
                        key={option.value}
                        className={`group relative flex flex-col items-center p-4 rounded-3xl cursor-pointer transition-all border-2 w-64
                            ${selectedVariant === option.value 
                                ? 'border-blue-500 bg-blue-50/50 shadow-md' 
                                : 'border-gray-100 hover:border-blue-200'
                            }`}
                        onClick={() => setSelectedVariant(option.value)}
                    >
                        {/* Radio selection indicator */}
                        <div className={`absolute top-4 right-4 z-10 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all
                            ${selectedVariant === option.value ? 'bg-blue-600 border-blue-600' : 'bg-white border-gray-200'}`}>
                            {selectedVariant === option.value && <Check size={14} className="text-white" />}
                        </div>

                        {/* Image Container */}
                        <div 
                            className="w-full aspect-video mb-4 relative overflow-hidden rounded-2xl bg-[#d1d5db] flex items-center justify-center shadow-inner"
                            onClick={(e) => { e.stopPropagation(); setFullViewImage(option); }}
                        >
                            <img
                                src={option.imageUrl}
                                alt={option.name}
                                className="object-cover w-full h-full"
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all flex items-center justify-center">
                                <Plus className="text-white opacity-0 group-hover:opacity-100" size={32} />
                            </div>
                        </div> 
                        
                        <span className="text-lg font-bold text-slate-700 capitalize">
                            {option.name}
                        </span>
                    </div>
                ))}
            </div>

            <div className="flex justify-end gap-4 border-t border-gray-100 pt-8">
                <button
                    onClick={onClose}
                    className="px-8 py-3 text-base font-bold rounded-xl text-slate-500 bg-slate-100 hover:bg-slate-200 transition-all"
                >
                    Cancel
                </button>
                <button
                    onClick={handleFinalSelect}
                    className="px-8 py-3 text-base font-bold rounded-xl text-white bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all"
                >
                    Confirm Changes
                </button>
            </div>
        </motion.div>
    );

    // Full Preview matching Screenshot (506)
    const FullScreenModal = fullViewImage && (
        <motion.div
            key="full-screen-preview"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 flex flex-col items-center justify-center p-6 z-[100] backdrop-blur-sm"
            onClick={() => setFullViewImage(null)} 
        >
            <div 
                className="relative max-w-5xl w-full bg-[#d1d5db] rounded-[3rem] shadow-2xl p-6 mb-8"
                onClick={(e) => e.stopPropagation()} 
            > 
                <img
                    src={fullViewImage.imageUrl} 
                    alt={fullViewImage.name}
                    className="w-full h-auto object-contain rounded-[2rem]" 
                />
            </div>
            
            <div className="bg-[#1e293b] p-8 rounded-[2rem] flex flex-col items-center min-w-[320px] shadow-2xl" onClick={e => e.stopPropagation()}>
                <h4 className="text-white text-3xl font-bold mb-6">{fullViewImage.name}</h4>
                <button 
                    onClick={() => {
                        onSelect(boardId, fullViewImage.value);
                        setFullViewImage(null);
                        onClose();
                    }}
                    className="px-10 py-4 bg-blue-600 text-white rounded-2xl font-bold text-xl hover:bg-blue-500 shadow-xl transition-all"
                >
                    Apply This Variant
                </button>
            </div>
        </motion.div>
    );

    return (
        <AnimatePresence>
            <div 
                className="fixed inset-0 flex items-center justify-center z-50 bg-black/40 backdrop-blur-sm"
                onClick={onClose} 
            >
                {ModalContent}
            </div>
            {FullScreenModal}
        </AnimatePresence>
    );
};

// --- MAIN SWITCHBOARD LIST COMPONENT ---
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
  const [editingBoard, setEditingBoard] = useState(null);
  const [tempName, setTempName] = useState('');
  const [hoveredBoard, setHoveredBoard] = useState(null);
  const [openBoardDropdown, setOpenBoardDropdown] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [selectedSwitch, setSelectedSwitch] = useState(null);
  const [showSensorPositionModal, setShowSensorPositionModal] = useState(false);
  const [selectedSensorBoardId, setSelectedSensorBoardId] = useState(null);
  const [selectedOpenValue, setSelectedOpenValue] = useState(''); 
  const [selectedAhValue, setSelectedAhValue] = useState('');
  const longPressTimers = useRef({});
  const [selectedSwitchPosition, setSelectedSwitchPosition] = useState(null);
  const buttonRef = useRef(null);
  const dropdownRef = useRef(null);
  
  const [showMaterialVariantModal, setShowMaterialVariantModal] = useState(false); 
  const [selectedBoardForMaterial, setSelectedBoardForMaterial] = useState(null); 
  const [materialTypeSelected, setMaterialTypeSelected] = useState(null); 
    
  const dispatch = useDispatch();
  const rooms = useSelector((state) => state.house.flatData.map((room) => room.location));
  const currentBoard = switchboards.find(
  b => b.id === selectedSensorBoardId
);


  const finalizeNameUpdate = (boardId, finalName) => {
      dispatch(updateSwitchboardName({
          location: roomName,
          switchboardId: boardId,
          name: finalName,
          isAttached
      }));
      setEditingBoard(null);
  };
  
  useEffect(() => {
    function handleClickOutside(event) {
      if (openBoardDropdown && dropdownRef.current && buttonRef.current) {
        const target = event.target;
        if (!dropdownRef.current.contains(target) && !buttonRef.current.contains(target)) {
          setOpenBoardDropdown(null);
        }
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [openBoardDropdown]); 

  const handleMaterialVariantSelect = (boardId, newMaterialVariant) => {
    onBoardMaterialChange(boardId, newMaterialVariant);
    setShowMaterialVariantModal(false);
    setSelectedBoardForMaterial(null);
    setMaterialTypeSelected(null);
  };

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
    { name: 'Noonlight', icon: Moon },
    { name: 'AC', icon: Snowflake },
    { name: 'Water Heater', icon: Droplets },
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

  const filteredAdditionalItems = additionalSwitchItems.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleLongPress = (sw, sbId) => {
    setSelectedSwitch({ switch: sw, switchboardId: sbId });
    const previousLeft = sw.position?.left || 'Normal';
    const previousRight = sw.position?.right || null;
    setSelectedSwitchPosition({ left: previousLeft, right: previousRight });
    setShowModal(true);
  };

  const handlePositionSelect = (value) => {
    if (selectedSwitch) {
      dispatch(updateSwitchPosition({
        switchId: selectedSwitch.switch.id,
        switchboardId: selectedSwitch.switchboardId,
        location: roomName,
        position: { left: value.left, right: value.right },
        isAttached,
      }));
    }
    setShowModal(false);
  };

  const handleToggleDecorative = (boardId) => {
    dispatch(toggleDecorativeMode({ location: roomName, switchboardId: boardId, isAttached }));
  };

  const getBoardStyle = (material, isDecorative) => {
    const baseMaterial = material.split('-')[0];
    const baseStyle = 'relative rounded-xl shadow-lg transition-all duration-300 w-[320px] h-[350px] overflow-hidden'; 

    if (isDecorative) {
      return `${baseStyle} bg-gradient-to-br from-amber-50 to-rose-50 border-2 border-amber-300 shadow-[0_0_20px_rgba(251,191,36,0.5)]`;
    }
    
    switch (baseMaterial) {
      case 'wood':
        return `${baseStyle} bg-[#fcf9f6] border border-[#d2b48c] shadow-lg shadow-[#d2b48c]/30`;         
      case 'glass':
        return `${baseStyle} bg-white/30 backdrop-blur-lg border border-white/40 shadow-xl`;
      default: 
        return `${baseStyle} bg-white/95 border border-gray-100 shadow-md`;
    }
  };

  const getSwitchStyle = (material) => {
    const baseMaterial = material.split('-')[0];
    const baseStyle = 'relative p-2 rounded-xl transition-all duration-200 group flex flex-col justify-center cursor-pointer'; 
    switch (baseMaterial) {
      case 'wood':
        return `${baseStyle} bg-[#654321]/10 hover:bg-[#654321]/20 shadow-sm`;
      case 'glass':
        return `${baseStyle} bg-white/15 hover:bg-white/25 backdrop-blur-sm shadow-inner`;
      default:
        return `${baseStyle} bg-gray-100/90 hover:bg-gray-200/90 shadow-sm`;
    }
  };

  const renderBoardTypeSelector = (board) => {
    const isSensor = board.boardType === 'sensor';
    const leftActive = board.sensorPosition?.left?.open && board.sensorPosition?.left?.ah;
    const rightActive = board.sensorPosition?.right?.open && board.sensorPosition?.right?.ah;

    return (
      <div className="flex flex-col gap-2 mb-3">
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
              if (board.isDecorative) handleToggleDecorative(board.id);
              onBoardTypeChange(board.id, 'none');
            }}
            className={`flex-1 px-3 py-1 text-center cursor-pointer rounded-full transition-colors font-medium ${
              !isSensor ? 'bg-blue-600 text-white shadow-md' : 'text-gray-600 hover:text-blue-600'
            }`}
          >
            Non‑Sensor
          </motion.label>
        </div>

        {isSensor && (
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setSelectedSensorBoardId(board.id);
                setSensorEditingSide('left');
                setShowSensorPositionModal(true); 
              }}
              className={`flex-1 py-1.5 rounded-lg text-xs font-medium transition-colors border ${
                leftActive ? 'bg-blue-600 text-white border-blue-500' : 'bg-white text-gray-700 border-gray-300'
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
                rightActive ? 'bg-blue-600 text-white border-blue-500' : 'bg-white text-gray-700 border-gray-300'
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
            className={getBoardStyle(board.material, board.isDecorative)}
            onMouseEnter={() => setHoveredBoard(board.id)}
            onMouseLeave={() => setOpenBoardDropdown(null)} 
            onClick={() => setOpenBoardDropdown(null)}
          >
            <div className="relative z-10 h-full flex flex-col p-4">
              <div className="flex justify-between items-start mb-3"> 
                <div className='flex flex-col'>
                  <input
                    type="text"
                    className="text-sm font-semibold text-gray-800 bg-transparent border-b border-gray-300 focus:outline-none focus:border-blue-500 w-full mb-2"
                    value={editingBoard === board.id ? tempName : (board.switchboardName || `${isAttached ? "Attached" : "Main"} Board ${startIndex + index + 1}`)}
                    onFocus={() => { setEditingBoard(board.id); setTempName(board.switchboardName || ''); }}
                    onChange={(e) => setTempName(e.target.value)}
                    onBlur={() => finalizeNameUpdate(board.id, tempName)}
                  />
                  <div className="flex items-center gap-3">
                    <label className="flex items-center gap-1 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={board.isDecorative}
                        onChange={() => {
                          if (!board.isDecorative && board.boardType === 'none') onBoardTypeChange(board.id, 'sensor');
                          handleToggleDecorative(board.id);
                        }} 
                        className="form-checkbox h-3 w-3 text-amber-500 rounded"
                      />
                      <span className="text-[10px] text-gray-600">Decorative</span>
                    </label>
                    <select
                      value={board.material.split('-')[0]} 
                      onChange={(e) => {
                        setSelectedBoardForMaterial(board);
                        setMaterialTypeSelected(e.target.value);
                        setShowMaterialVariantModal(true);
                      }}
                      className="bg-gray-100 rounded px-2 py-0.5 text-xs text-gray-700 border-none"
                    >
                      {materialOptions.map(opt => (
                        <option key={opt.value} value={opt.value}>{opt.name}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <button onClick={() => onRemoveSwitchboard(board.id)} className="p-1 rounded-full bg-red-100 text-red-500 self-start">
                  <X size={12} />
                </button>
              </div>

              {renderBoardTypeSelector(board)}

              <div className="relative">
                <div className="grid grid-cols-5 gap-2">
                  {primarySwitchTypes.map(({ name, icon: Icon }) => (
                    <button key={name} onClick={() => onAddSwitch(board.id, name)} className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 shadow-sm">
                      <Icon className="w-4 h-4 text-gray-700" />
                    </button>
                  ))}
                </div>
              </div>
            
              <div className="relative mt-3">
                <button onClick={e => { e.stopPropagation(); setOpenBoardDropdown(board.id); setSearchTerm(''); }} className="px-3 py-1.5 w-full bg-blue-500 rounded-lg text-xs font-semibold text-white">
                  <Plus size={14} className="inline mr-1 -mt-0.5" /> ADD MORE SWITCHES
                </button>
                <AnimatePresence>
                  {openBoardDropdown === board.id && (
                    <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="absolute left-0 mt-2 w-full bg-white text-black rounded-lg shadow-xl z-50 border border-gray-100">
                      <div className="p-2 border-b border-gray-200">
                        <input type="text" placeholder="Search" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full p-1 text-xs rounded border border-gray-300 outline-none" />
                      </div> 
                      <div className="max-h-48 overflow-y-auto">
                        {filteredAdditionalItems.map((item) => (
                          <button key={item.name} onClick={() => { onAddSwitch(board.id, item.name); setOpenBoardDropdown(null); }} className="flex items-center gap-2 w-full p-2 hover:bg-blue-50 text-left text-xs">
                            <item.icon className="w-4 h-4 text-gray-700" />
                            <span>{item.name}</span>
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="grid grid-cols-2 gap-2 mt-4 overflow-y-auto max-h-[120px] pr-1">
                {board.switches.filter(sw => sw.type !== "N/A").map((sw) => {
                  const IconComponent = [...primarySwitchTypes, ...additionalSwitchItems].find(t => t.name === sw.type)?.icon || Lightbulb;
                  return (
                    <div key={sw.id} className={getSwitchStyle(board.material)} onMouseDown={() => { const t = setTimeout(() => handleLongPress(sw, board.id), 600); longPressTimers.current[sw.id] = t; }} onMouseUp={() => clearTimeout(longPressTimers.current[sw.id])}>
                      <button onClick={() => onRemoveSwitch(board.id, sw.id)} className="absolute -top-1 -right-1 p-0.5 rounded-full bg-red-500 text-white opacity-0 group-hover:opacity-100 transition-opacity z-20">
                        <Trash2 size={9} />
                      </button>
                      <div className="flex items-center gap-2 mb-1">
                        <IconComponent className="w-4 h-4 text-gray-700" />
                        <span className="text-xs font-medium text-gray-800 truncate">{sw.type}</span>
                      </div>
                      <div className="flex justify-between items-center mt-1">
                        <label className="flex items-center gap-1 cursor-pointer">
                          <input type="checkbox" checked={sw.features?.rocker ?? false} onChange={() => onToggleRocker(board.id, sw.id, sw.features?.rocker ?? false)} className="form-checkbox h-3 w-3 text-blue-500" />
                          <span className="text-[10px] text-gray-500">Rocker</span>
                        </label>
                        <div className="text-[10px] text-blue-600 font-semibold">{sw.position ? `${sw.position.left ?? ''} - ${sw.position.right ?? ''}` : '-'}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* POPUPS */}
      {showModal && selectedSwitch && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/30">
          <LongPressPopup rooms={rooms} initialLeft={selectedSwitch?.switch.position?.left ?? 'Normal'} onSelect={handlePositionSelect} onClose={() => setShowModal(false)} />
        </div>
      )}

      {/* {showSensorPositionModal && selectedSensorBoardId && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/40 backdrop-blur-sm">
          <SensorPositionPopup
            rooms={rooms}
            side={sensorEditingSide} 
            onClose={() => {
              setShowSensorPositionModal(false);
              setSensorEditingSide(null);
            }}
            onSelect={(positionData) => {
              dispatch(updateSensorPosition({
                location: roomName, 
                switchboardId: selectedSensorBoardId,
                side: sensorEditingSide,
                // position: positionData,
                choice: positionData,
                isAttached
              }));
              setShowSensorPositionModal(false);
              setSensorEditingSide(null);
            }}
          />
        </div>  
      )} */}
      {showSensorPositionModal && selectedSensorBoardId && (
  <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/40 backdrop-blur-sm">
    <SensorPositionPopup
      rooms={rooms}
      side={sensorEditingSide}

      initialOpen={
        currentBoard?.sensorPosition?.[sensorEditingSide]?.open ?? null
      }
      initialAh={
        currentBoard?.sensorPosition?.[sensorEditingSide]?.ah ?? null
      }
      initialCheckbox={
        currentBoard?.sensorPosition?.[sensorEditingSide]?.checkbox ?? 0
      }

      onClose={() => {
        setShowSensorPositionModal(false);
        setSensorEditingSide(null);
      }}

      onSelect={(side, positionData) => {
        dispatch(updateSensorPosition({
          location: roomName,
          switchboardId: selectedSensorBoardId,
          side,
          choice: positionData,
          isAttached
        }));
        setShowSensorPositionModal(false);
        setSensorEditingSide(null);
      }}
    />
  </div>
)}


      {showMaterialVariantModal && selectedBoardForMaterial && materialTypeSelected && (
        <MaterialVariantModal boardId={selectedBoardForMaterial.id} materialType={materialTypeSelected} initialVariant={selectedBoardForMaterial.material} onSelect={handleMaterialVariantSelect} onClose={() => setShowMaterialVariantModal(false)} />
      )}
    </AnimatePresence>
  );
};

export default SwitchboardList;




// import React, { useState, useEffect, useRef } from 'react';
// import { useSelector } from "react-redux";
// import { motion, AnimatePresence } from 'framer-motion';
// import { 
//   Lightbulb, Fan, Tv, DoorClosed, Power, Trash2, X, Plus, 
//   Wifi, Camera, Speaker, Thermometer, Lock, Phone, Check,
//   Smartphone, Mic, Radio, Printer, Monitor, Coffee,
//   Lamp, Wind, VideoIcon, Gamepad, Music, Bluetooth
// } from 'lucide-react';
// import { useDispatch } from 'react-redux';
// import { toggleDecorativeMode, updateSwitchboardName } from '../store/houseSlice'; 
// import { updateSwitchPosition, updateSensorPosition } from '../store/houseSlice';
// import { SensorPositionPopup } from './SensorPositionPopup';
// import { LongPressPopup } from "./ui/LongPressPopup"; 
// import aiomeLogoBoard11 from '../assets/Board1.png';
// import aiomeLogoBoard22 from '../assets/Board1.png';

// // --- CONSTANTS FOR MATERIAL SELECTION ---
// const PLASTIC_BG = aiomeLogoBoard11; // Image 1 (used for Plastic or Wood 1)
// const GLASS_BG = aiomeLogoBoard22; // Image 2 (used for Glass or Wood 2)

// const materialOptions = [
//     { name: 'Plastic', value: 'plastic' },
//     { name: 'Wood', value: 'wood' },
//     { name: 'Glass', value: 'glass' },
// ];

// const getVariants = (materialType) => {
//     // Determine base color based on material type for visual differentiation
//     let baseColor;
//     switch(materialType) {
//         case 'plastic': baseColor = '4F46E5'; break;
//         case 'wood': baseColor = '964B00'; break;
//         case 'glass': baseColor = 'A8A8A8'; break;
//         default: baseColor = '333333';
//     }
    

//     // if (materialType === 'wood' || materialType === 'plastic') {
//     //     return [
                        
//     //         { name: `${materialType} 1`, value: `${materialType}-1`, imageUrl: PLASTIC_BG }, 
//     //         { name: `${materialType} 2`, value: `${materialType}-2`, imageUrl: GLASS_BG }, 
            
//     //         { name: `${materialType} 3`, value: `${materialType}-3`, imageUrl: `https://via.placeholder.com/100/${baseColor}/BBBBBB?text=${materialType.toUpperCase()}+V3` },
//     //     ];      
//     // }          
//     // return [            
//     //     { name: `${materialType} 1`, value: `${materialType}-1`, imageUrl: `https://via.placeholder.com/100/${baseColor}/EEEEEE?text=${materialType.toUpperCase()}+V1` },
//     //     { name: `${materialType} 2`, value: `${materialType}-2`, imageUrl: `https://via.placeholder.com/100/AAAAAA/${baseColor}?text=${materialType.toUpperCase()}+V2` },
//     //     { name: `${materialType} 3`, value: `${materialType}-3`, imageUrl: `https://via.placeholder.com/100/${baseColor}/BBBBBB?text=${materialType.toUpperCase()}+V3` },
//     // ];
    
//      if (materialType === 'wood' || materialType === 'plastic') {
//         return [
                        
//             { name: `${materialType} 1`, value: `${materialType}-1`, imageUrl: PLASTIC_BG }, 
//             { name: `${materialType} 2`, value: `${materialType}-2`, imageUrl: GLASS_BG }, 
//         ];      
//     }          
//     return [            
//         { name: `${materialType} 1`, value: `${materialType}-1`, imageUrl: PLASTIC_BG},
//         { name: `${materialType} 2`, value: `${materialType}-2`, imageUrl: GLASS_BG},
            
//     ];
// };


// // MATERIAL VARIANT MODAL COMPONENT 
// const MaterialVariantModal = ({ boardId, materialType, initialVariant, onSelect, onClose }) => {
//     const variants = getVariants(materialType);
    
//     // Find the correct initial selection, falling back to the first variant if the current board material is the base type (e.g., "plastic")
//     const initialSelectedVariant = variants.find(v => v.value === initialVariant) ? initialVariant : variants[0].value;

//     const [selectedVariant, setSelectedVariant] = useState(initialSelectedVariant); 
//     const [fullViewImage, setFullViewImage] = useState(null);

//     const handleFinalSelect = () => {
//         if (selectedVariant) {
//             onSelect(boardId, selectedVariant);
//         }
//         onClose();
//     };
    
//     // Function to handle image click for full view (Popup 3)
//     const handleImageClick = (option) => {
//         setFullViewImage(option);
//     }
    
//     const ModalContent = (
//         <motion.div
//             initial={{ opacity: 0, scale: 0.9 }}
//             animate={{ opacity: 1, scale: 1 }}
//             exit={{ opacity: 0, scale: 0.9 }}
//             // MODIFICATION 1: Use max-w-xl and enable vertical scroll if content is too tall
//             className="bg-white rounded-xl shadow-2xl p-6 w-[90%] max-w-xl transform transition-all relative z-50 overflow-y-auto max-h-[90vh]" 
//             onClick={(e) => e.stopPropagation()}
//         >
//             <h3 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">
//                 Select {materialType.charAt(0).toUpperCase() + materialType.slice(1)} Variant
//             </h3>
//             <button
//                 onClick={onClose}
//                 className="absolute top-3 right-3 p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors"
//             >
//                 <X size={18} />
//             </button>

//             {/* Variant Options Grid - MODIFIED FOR HORIZONTAL SCROLLING */}
//             {/* The overflow-x-auto enables horizontal scrolling */}
//             <div className="flex gap-4 mb-6 overflow-x-auto pb-2 -mx-6 px-6"> 
//                 {variants.map((option) => (
//                     // MODIFICATION 2: Added flex-shrink-0 and w-36 for fixed width, preventing overflow layout issues on mobile
//                     <div
//                         key={option.value}
//                         className={`flex flex-col items-center p-3 rounded-lg cursor-pointer transition-all border-2 flex-shrink-0 w-36
//                             ${selectedVariant === option.value 
//                                 ? 'border-blue-500 shadow-md bg-blue-50' 
//                                 : 'border-gray-200 hover:border-blue-300'
//                             }`}
//                         onClick={(e) => {
//                             e.stopPropagation(); 
//                             setSelectedVariant(option.value);
//                         }}
//                     >
//                         {/* Image Container - Click/Hover for full view */}
//                         <div 
//                             className="w-32 h-32 mb-2 relative overflow-hidden rounded-lg shadow-inner flex items-center justify-center bg-gray-100"
//                             // Added stopPropagation to prevent the parent div's onClick (selection logic) from triggering when viewing the image
//                             onClick={(e) => { e.stopPropagation(); handleImageClick(option); }} 
//                             onMouseEnter={() => setFullViewImage(option)} 
//                             onMouseLeave={() => setFullViewImage(null)}
//                         >
//                             <img
//                                 src={option.imageUrl} //  This uses the local asset (PLASTIC_BG or GLASS_BG) or the placeholder
//                                 alt={option.name}
//                                 className="object-cover w-full h-full"
//                             />
//                             {selectedVariant === option.value && (
//                                 <div className="absolute inset-0 bg-blue-500/30 flex items-center justify-center">
//                                     <Check size={30} className="text-white bg-blue-600 rounded-full p-1" />
//                                 </div>
//                             )}
//                         </div> 
                        
//                         {/* Name */}
//                         <span className="text-sm font-semibold text-gray-700">
//                             {option.name}
//                         </span>
//                     </div>
//                 ))}
//             </div>
//             {/* End Variant Options Grid */}

//             {/* Action Buttons */}
//             <div className="flex justify-end gap-3">
//                 <button
//                     onClick={onClose}
//                     className="px-4 py-2 text-sm font-medium rounded-lg text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors"
//                 >
//                     Cancel
//                 </button>
//                 <button
//                     onClick={handleFinalSelect}
//                     disabled={!selectedVariant}
//                     className={`px-4 py-2 text-sm font-medium rounded-lg text-white transition-colors ${
//                         selectedVariant 
//                             ? 'bg-blue-600 hover:bg-blue-700' 
//                             : 'bg-gray-400 cursor-not-allowed'
//                     }`}
//                 >
//                     Select ({variants.find(o => o.value === selectedVariant)?.name})
//                 </button>
//             </div>
//         </motion.div>
//     );

//     // Full Screen Image Modal (Popup 3)
//     const FullScreenModal = fullViewImage && (
//         <motion.div
//             key="full-screen-image-variant"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             className="fixed inset-0 bg-black/70 flex flex-col items-center justify-center p-4 z-[60]"
//             // Click closes the preview, regardless of how it was opened (click or hover)
//             onClick={() => setFullViewImage(null)} 
//         >
//             {/* UPDATED SIZE: Increased max-w and max-h to make the popup bigger */}
//             <div 
//                 className="relative max-w-7xl max-h-[95%] bg-white rounded-lg shadow-2xl p-2"
//                 // Stop propagation here so clicking the image itself doesn't close the modal
//                 onClick={(e) => e.stopPropagation()} 
//             > 
//                 <img
//                     // If the image is a local asset (string path), use it directly. 
//                     // Otherwise, if it's a placeholder URL, upscale it significantly (e.g., to 1200)
//                     src={typeof fullViewImage.imageUrl === 'string' && fullViewImage.imageUrl.startsWith('http') 
//                         ? fullViewImage.imageUrl.replace('100', '1200') // Upscaled placeholder
//                         : fullViewImage.imageUrl
//                     } 
//                     alt={fullViewImage.name}
//                     // UPDATED SIZE: Increased max-h to 90vh
//                     className="max-h-[90vh] w-auto object-contain rounded-lg" 
//                 />
//                 <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-black/60 text-white text-xl font-bold py-1 px-4 rounded-full">
//                     {fullViewImage.name}
//                 </div>
//             </div>
//         </motion.div>
//     );

//     return (
//         <AnimatePresence>
//             <div 
//                 className="fixed inset-0 flex items-center justify-center z-50 bg-black/50"
//                 onClick={onClose} 
//             >
//                 {ModalContent}
//             </div>
//             {FullScreenModal}
//         </AnimatePresence>
//     );
// };
// // --- END MATERIAL VARIANT MODAL COMPONENT ---

// const SwitchboardList = ({
//   switchboards,
//   material,
//   onAddSwitch,
//   onRemoveSwitch,
//   onRemoveSwitchboard, 
//   onToggleRocker,
//   onBoardTypeChange,
//   onBoardMaterialChange, 
//   startIndex,
//   roomName, 
//   isAttached = false
// }) => {
//   const [sensorEditingSide, setSensorEditingSide] = useState(null);
//   // --- NEW LOCAL STATE FOR INPUT CONTROL
// const [editingBoard, setEditingBoard] = useState(null);
//   const [tempName, setTempName] = useState('');

//   // const currentRoom = useSelector((state) => state.house.currentRoom); // Not used
//   const [hoveredBoard, setHoveredBoard] = useState(null);
//   // const [showMoreOptions, setShowMoreOptions] = useState(null); // Not used
//   const [openBoardDropdown, setOpenBoardDropdown] = useState(null);
//   const [searchTerm,          setSearchTerm]       = useState('');
//   const [showModal, setShowModal] = useState(false);
//   const [selectedSwitch, setSelectedSwitch] = useState(null);
//   const [showSensorPositionModal, setShowSensorPositionModal] = useState(false);
//   const [selectedSensorBoardId, setSelectedSensorBoardId] = useState(null);
//   const [selectedOpenValue, setSelectedOpenValue] = useState(''); 
//   const [selectedAhValue,   setSelectedAhValue]   = useState('');
//   // const [selectedSensorSide, setSelectedSensorSide] = useState({}); // Not used below
//   const longPressTimers = useRef({});
//   const [selectedSwitchPosition, setSelectedSwitchPosition] = useState(null);
//   const buttonRef = useRef(null);
//   const dropdownRef = useRef(null);
  
// // --- UPDATED STATE FOR MATERIAL MODAL (Removed Step 1 Modal) ---
// const [showMaterialVariantModal, setShowMaterialVariantModal] = useState(false); // Step 2: Select Variant
// const [selectedBoardForMaterial, setSelectedBoardForMaterial] = useState(null); 
// const [materialTypeSelected, setMaterialTypeSelected] = useState(null); // Stores 'plastic', 'wood', or 'glass'
// // --- END NEW STATE ---
    
//   const dispatch = useDispatch();
//   const rooms = useSelector((state) =>
//     state.house.flatData.map((room) => room.location)
//   );

// // --- NEW HANDLER FUNCTION ---
//   const finalizeNameUpdate = (boardId, finalName) => {
//       // Use the dispatch action imported from Redux
//       dispatch(updateSwitchboardName({
//           location: roomName,
//           switchboardId: boardId,
//           name: finalName,
//           isAttached
//       }));
//       setEditingBoard(null); // Clear editing state
//   };
  
//   // Click outside to close dropdown (retained fix)
//     useEffect(() => {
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
//     document.addEventListener('mousedown', handleClickOutside);
//     return () => document.removeEventListener('mousedown', handleClickOutside);
//   } },[openBoardDropdown]); 


// // Helper function to handle the final selection (Step 2)
// const handleMaterialVariantSelect = (boardId, newMaterialVariant) => {
//     // This is the final selection, update the Redux state
//     onBoardMaterialChange(boardId, newMaterialVariant);
    
//     // Reset modal states
//     setShowMaterialVariantModal(false);
//     setSelectedBoardForMaterial(null);
//     setMaterialTypeSelected(null);
// };


// // Early return if no boards
// if (!Array.isArray(switchboards) || switchboards.length === 0) {
//       return <div style={{ color: 'white' }}>No switchboards available.</div>;
//     }
    
    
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

//   const handleLongPress = (sw, sbId) => {
//   setSelectedSwitch({ switch: sw, switchboardId: sbId });

//   //  If position is saved on the switch, retrieve it
//   const previousLeft = sw.position?.left || 'Normal';
//   const previousRight = sw.position?.right || null;

//   // Store for passing into LongPressPopup
//   setSelectedSwitchPosition({
//     left: previousLeft,
//     right: previousRight,
//   });

//   setShowModal(true);
// };


//     const handlePositionSelect = (value) => {
//     if (selectedSwitch) {
//       dispatch(updateSwitchPosition({
//         switchId: selectedSwitch.switch.id,
//         switchboardId: selectedSwitch.switchboardId,
//         location: roomName,
//         position:{
//         left: value.left,
//         right: value.right,
//         },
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
//       location:       roomName,
//       switchboardId: selectedSensorBoardId,
//       side:           sensorEditingSide,    // 'left' or 'right'
//       choice: {
//         open: selectedOpenValue,
//         ah:   selectedAhValue,
//       },
//       isAttached,
//     }));

//     setShowSensorPositionModal(false);
//   };
//   const handleToggleDecorative = (boardId) => {
//     dispatch(toggleDecorativeMode({ location: roomName, switchboardId: boardId, isAttached }));
//   };

//   // IMPROVED UI/UX: Updated Board Styles
//   const getBoardStyle = (material, isDecorative) => {
//     // Extract base material type (e.g., 'plastic' from 'plastic-1')
//     const baseMaterial = material.split('-')[0];
    
//     // Increased height, cleaner shadow, and fixed size
//     const baseStyle = 'relative rounded-xl shadow-lg transition-all duration-300 w-[320px] h-[350px] overflow-hidden'; 

//     if (isDecorative) {
//       return `${baseStyle} bg-gradient-to-br from-amber-50 to-rose-50 border-2 border-amber-300 shadow-[0_0_20px_rgba(251,191,36,0.5)]`;
//     }
    
//     switch (baseMaterial) {
//       case 'wood':
// //         return `${baseStyle} bg-[#fcf9f6] before:absolute before:inset-0 before:bg-[url('https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&q=80&w=1000')] before:opacity-10 before:bg-cover before:rounded-xl before:z-0`;
// // NOTE: I am commenting out the original line and using a simpler wood styling to avoid broken links
// return `${baseStyle} bg-[#fcf9f6] before:absolute before:inset-0 before:bg-[] before:opacity-10 before:bg-cover before:rounded-xl before:z-0`;
//         return `${baseStyle} bg-[#fcf9f6] border border-[#d2b48c] shadow-lg shadow-[#d2b48c]/30`;         
//       case 'glass':
//         return `${baseStyle} bg-white/30 backdrop-blur-lg border border-white/40 shadow-xl`;
//       default:
//         // Clean, modern plastic/matte finish
//         return `${baseStyle} bg-white/95 border border-gray-100 shadow-md`;
//     }
//   };

//   // IMPROVED UI/UX: Updated Switch Styles
//   const getSwitchStyle = (material) => {
//     const baseMaterial = material.split('-')[0];

//     const baseStyle = 'relative p-2 rounded-xl transition-all duration-200 group flex flex-col justify-center cursor-pointer'; 
    
//     switch (baseMaterial) {
//       case 'wood':
//         return `${baseStyle} bg-[#654321]/10 hover:bg-[#654321]/20 shadow-sm`;
//       case 'glass':
//         return `${baseStyle} bg-white/15 hover:bg-white/25 backdrop-blur-sm shadow-inner`;
//       default:
//         return `${baseStyle} bg-gray-100/90 hover:bg-gray-200/90 shadow-sm`;
//     }
//   };

//   const handleSensorTypeChange = (boardId, isSensor) => {
//   onBoardTypeChange(boardId, isSensor ? 'sensor' : 'none'); 
//   // Always update selected board and open popup if sensor
//   if (isSensor
//   ) {   
//     setSelectedSensorBoardId(boardId);
//     //setShowSensorPositionModal(true); // open popup for sensor (kept commented for now)
//   }
// };

// // IMPROVED UI/UX & FUNCTIONALITY: Sensor/Non-Sensor Toggle and Buttons
// const renderBoardTypeSelector = (board) => {
//   const isSensor = board.boardType === 'sensor';

//   const leftChoice = board.sensorPosition?.left;
//   const rightChoice = board.sensorPosition?.right;

//   const leftActive = leftChoice?.open && leftChoice?.ah;
//   const rightActive = rightChoice?.open && rightChoice?.ah;

//   return (
//     <div className="flex flex-col gap-2 mb-3">
//       {/* Sensor / Non‑Sensor toggle - Updated Styling */}
//       <div className="flex items-center gap-1 p-0.5 rounded-full bg-gray-200 text-xs">
//         <motion.label
//           onClick={() => {
//             onBoardTypeChange(board.id, 'sensor');
//             setSelectedSensorBoardId(board.id);
//           }}
//           className={`flex-1 px-3 py-1 text-center cursor-pointer rounded-full transition-colors font-medium ${
//             isSensor ? 'bg-blue-600 text-white shadow-md' : 'text-gray-600 hover:text-blue-600'
//           }`}
//         >
//           Sensor
//         </motion.label>
//         <motion.label
//           onClick={() => {
//           if (board.isDecorative) {
//           handleToggleDecorative(board.id);
//            }
//             onBoardTypeChange(board.id, 'none');
//             }}
//             className={`flex-1 px-3 py-1 text-center cursor-pointer rounded-full transition-colors font-medium ${
//             !isSensor ? 'bg-blue-600 text-white shadow-md' : 'text-gray-600 hover:text-blue-600'
//             }`}
//           >
//           Non‑Sensor
//           </motion.label>
//       </div>

//       {/* Left & Right Sensor buttons (if board is sensor type) - Updated Styling */}
//       {isSensor && (
//         <div className="flex items-center gap-2">
//           <button
//             onClick={() => {
//               setSelectedSensorBoardId(board.id);
//               setSensorEditingSide('left');
//               setShowSensorPositionModal(true);
//             }}
//             className={`flex-1 py-1.5 rounded-lg text-xs font-medium transition-colors border ${
//               leftActive 
//                 ? 'bg-green-500 text-white border-green-600 shadow-sm' 
//                 : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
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
//             className={`flex-1 py-1.5 rounded-lg text-xs font-medium transition-colors border ${
//               rightActive 
//                 ? 'bg-green-500 text-white border-green-600 shadow-sm' 
//                 : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
//             }`}
//           >
//             Right Sensor
//           </button>
//         </div>
//       )}
//       </div>
//   );
// };



//   return (
//     <AnimatePresence>
//       <motion.div 
//         key="board-grid-1"
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         exit={{ opacity: 0 }}
//         className="flex flex-wrap gap-6">
//         {switchboards.map((board, index) => (
//           <motion.div
//             key={board.id}
//             layout="position"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}  
//             exit={{ opacity: 0 }}
//             className={getBoardStyle(board.material, board.isDecorative)} // Use board.material
//             onMouseEnter={() => setHoveredBoard(board.id)}
//             onMouseLeave={() => setOpenBoardDropdown(null)} 
//             onClick={() => setOpenBoardDropdown(null)}
//           >
//             <div className="relative z-10 h-full flex flex-col p-4"> {/* Increased padding */}
                
//                 {/* Switchboard title, decorative checkbox, AND Close Button (UI FIX) */}
//               <div className="flex justify-between items-start mb-3"> 
                
//                 <div className='flex flex-col'>
                  
//           <input
//           type="text"
//           className="text-sm font-semibold text-gray-800 bg-transparent border-b border-gray-300 focus:outline-none       focus:border-blue-500 w-full mb-2"
    
//     //  Controlled Value: Use local state (tempName) if editing, 
//     //  otherwise use the Redux state value.
//     value={
//         editingBoard === board.id 
//             ? tempName 
//             : (board.switchboardName && board.switchboardName.trim() !== ""
//                 ? board.switchboardName
//                 : `${isAttached ? "Attached" : "Main"} Board ${startIndex + index + 1}`)
//     }
    
//     // Start editing (Focus): Set the local state to the current value.
//     onFocus={() => {
//         setEditingBoard(board.id);
//         // Load current Redux name/default name into local state
//         setTempName(board.switchboardName || `${isAttached ? "Attached" : "Main"} Board ${startIndex + index + 1}`);
//     }}
    
//     // Handle typing (Local Update): Update tempName immediately (smooth typing).
//     onChange={(e) => setTempName(e.target.value)}
    
//     // Finalize update (Dispatch Redux action) when focus is lost.
//     onBlur={() => {
//         if (editingBoard === board.id) {
//             // Trim whitespace and dispatch the action via the handler function
//             const finalName = tempName.trim() === "" ? tempName : tempName.trim();
//             finalizeNameUpdate(board.id, finalName);
//         }
//     }}
    
//     //  Also finalize on Enter key.
//     onKeyDown={(e) => {
//         if (e.key === 'Enter') {
//             e.currentTarget.blur(); // This triggers onBlur, which calls finalizeNameUpdate
//         }
//     }}
// />

//           <div className="flex items-center gap-3">
//                     <label className="flex items-center gap-1 cursor-pointer">
//                       <input
//                         type="checkbox"
//                         checked={board.isDecorative}
//                         onChange={() => {
//                         if (!board.isDecorative) {
//                           if (board.boardType === 'none') {
//                             onBoardTypeChange(board.id, 'sensor');
//                             }
//                             }
//                             handleToggleDecorative(board.id);
// }}                           
//                             className="form-checkbox h-3 w-3 text-amber-500 rounded transition-colors"
//                       />
//                       <span className="text-[10px] text-gray-600">Decorative</span>
//                     </label>
                    
//                     {/* --- MATERIAL SELECTION DROPDOWN (Directly triggers Variant Modal) --- */}
//                     {onBoardMaterialChange && (
//                       <select
//                         // Value uses the base type, which is the only thing the dropdown should display
//                         value={board.material.split('-')[0]} 
//                         onChange={(e) => {
//                               e.stopPropagation();
//                               const baseType = e.target.value;
//                                           // We always open the variant modal for the selected base type
//                               setSelectedBoardForMaterial(board);
//                               setMaterialTypeSelected(baseType);
//                               setShowMaterialVariantModal(true);
//                         }}
//                         className="bg-gray-100 rounded px-2 py-0.5 text-xs text-gray-700 border-none"
//                       >
//                         {materialOptions.map(opt => (
//                             <option key={opt.value} value={opt.value}>
//                                 {opt.name}
//                             </option>
//                         ))}
//                       </select>
//                     )}
//                   </div>
//                 </div>


//                 {/* FIX: Move Close Button inside the header area */}
//                 <button
//                   onClick={() => onRemoveSwitchboard(board.id)}
//                   className="p-1 rounded-full bg-red-100 hover:bg-red-200 text-red-500 transition-colors self-start"
//                   title="Remove Switchboard"
//                 >
//                   <X size={12} />
//                 </button>
//               </div>

                      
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
//                 {/* Board Type Selector */}
//               {renderBoardTypeSelector(board)}

//               {/* Primary Switch Buttons (IMPROVED UI) */}
//               <div className="relative">
//                 <div className="grid grid-cols-5 gap-2">
//                   {primarySwitchTypes.map(({ name, icon: Icon }) => (
//                     <button
//                       key={`${board.id}-${name}`}
//                       onClick={() => onAddSwitch(board.id, name)}
//                       className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors shadow-sm"
//                       title={`Add ${name} Switch`}
//                     >
//                       <Icon className="w-4 h-4 text-gray-700" />
//                     </button>
//                   ))}
//                 </div>
//               </div>
            
//           {/* ADD MORE Button and Dropdown */}
//           <div className="relative mt-3">
//                 <button
//                   onClick={e => {
//                     e.stopPropagation();
//                     setOpenBoardDropdown(prev => (prev === board.id ? null : board.id));
//                     setSearchTerm('');
//                   }}
//                   className="px-3 py-1.5 w-full bg-blue-500 rounded-lg text-xs font-semibold text-white hover:bg-blue-600 shadow-md transition-colors"
//                 >
//           <Plus size={14} className="inline mr-1 -mt-0.5" /> ADD MORE SWITCHES
//            </button>


//                 <AnimatePresence>
//           {openBoardDropdown === board.id && (
//                     <motion.div
//                       key="add-more-dropdown"
//                       initial={{ opacity: 0, y: -10 }}
//                       animate={{ opacity: 1, y: 0 }}
//                       exit={{ opacity: 0, y: -10 }}
//                       transition={{ duration: 0.2 }}
//                       className="absolute left-0 mt-2 w-full bg-white text-black rounded-lg shadow-xl z-50 border border-gray-100"
//                       onClick={e => e.stopPropagation()}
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
//                                 setOpenBoardDropdown(null); // close on select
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
//             </div>
//     {/* Switches Rendering (IMPROVED UI) */}
//             <div className="grid grid-cols-2 gap-2 mt-4 overflow-y-auto max-h-[120px] scrollbar-thin scrollbar-thumb-gray-400/50 scrollbar-track-transparent pr-1">
//               {board.switches
//               .filter(switch_ => switch_.type !== "N/A") // Only show selected switches in UI
//               .map((switch_) => {
                
//                 const allSwitchTypes = [ 
//                   ...primarySwitchTypes,
//                   ...additionalSwitchItems
//                 ]; 
//                 const IconComponent = allSwitchTypes.find(t => t.name === switch_.type)?.icon || Lightbulb;
//                 return (
//                   <motion.div
//                     key={`${board.id}-${switch_.id}`}
//                     layout="position"
//                     initial={{ opacity: 0 }}
//                     animate={{ opacity: 1 }}
//                     exit={{ opacity: 0 }}
//                     className={getSwitchStyle(board.material)}
//                     onMouseDown={() => {
//                       const timer = setTimeout(() => handleLongPress(switch_, board.id), 600);
//                       longPressTimers.current[`${board.id}-${switch_.id}`] = timer;
//                     }}
//                     onMouseUp={() => clearTimeout(longPressTimers.current[`${board.id}-${switch_.id}`])}
//                     onMouseLeave={() => clearTimeout(longPressTimers.current[`${board.id}-${switch_.id}`])}
//                   >
//                     {/* Delete Button: Made smaller and fixed position */}
//                     <button
//                       onClick={() => onRemoveSwitch(board.id, switch_.id)}
//                       className="absolute -top-1 -right-1 p-0.5 rounded-full bg-red-500 text-white opacity-0 group-hover:opacity-100 transition-opacity z-20"
//                     >
//                       <Trash2 size={9} />
//                     </button>
                    
//                     <div className="flex items-center gap-2 mb-1">
//                       <IconComponent className="w-4 h-4 text-gray-700" />
//                       <span className="text-xs font-medium text-gray-800 truncate">{switch_.type}</span>
//                     </div>

//                       {/* Rocker Toggle and Position Display */}
//                     <div className="flex justify-between items-center mt-1">
//                       <label className="flex items-center gap-1 cursor-pointer group/label">
//                         <input
//                           type="checkbox"
//                           checked={switch_.features?.rocker ?? false}
//                           onChange={() => onToggleRocker(board.id, switch_.id, switch_.features?.rocker??false)}
//                           className="form-checkbox h-3 w-3 text-blue-500 rounded transition-colors"
//                         />
//                         <span className="text-[10px] text-gray-500 group-hover/label:text-gray-700 transition-colors">Rocker</span>
//                       </label>
                      
//                       <div className="text-[10px] text-blue-600 font-semibold">
//                         {typeof switch_.position === 'string'
//                           ? switch_.position
//                           : switch_.position
//                             ? `${switch_.position.left ?? ''} - ${switch_.position.right ?? ''}`
//                             : '-'}
//                       </div>
//                     </div>
//                   </motion.div>
//                 );
//               })}


//             </div>
          

//           </div>
//         </motion.div>
//       ))}
//     </motion.div>
      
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


//     {/* RENDER MATERIAL VARIANT MODAL  */}
//     {showMaterialVariantModal && selectedBoardForMaterial && materialTypeSelected && (
//         <MaterialVariantModal
//             boardId={selectedBoardForMaterial.id}
//             materialType={materialTypeSelected}
//             // Pass the full existing material string as initialVariant to check for current variant
//             initialVariant={selectedBoardForMaterial.material} 
//             onSelect={handleMaterialVariantSelect} // Final selection handler
//             onClose={() => {
//                 setShowMaterialVariantModal(false);
//                 setSelectedBoardForMaterial(null);
//                 setMaterialTypeSelected(null);
//             }}
//         />
//     )}

//     {/* END RENDER MATERIAL MODALS  */}
// </AnimatePresence>
//   );
// };
// export default SwitchboardList;





// import React, { useState, useEffect, useRef } from 'react';
// import { useSelector } from "react-redux";
// import { motion, AnimatePresence } from 'framer-motion';
// import { 
//   Lightbulb, Fan, Tv, DoorClosed, Power, Trash2, X, Plus, 
//   Wifi, Camera, Speaker, Thermometer, Lock, Phone, Check,
//   Smartphone, Mic, Radio, Printer, Monitor, Coffee,
//   Lamp, Wind, VideoIcon, Gamepad, Music, Bluetooth
// } from 'lucide-react';
// import { useDispatch } from 'react-redux';
// import { toggleDecorativeMode, updateSwitchboardName } from '../store/houseSlice'; 
// import { updateSwitchPosition, updateSensorPosition } from '../store/houseSlice';
// import { SensorPositionPopup } from './SensorPositionPopup';
// import { LongPressPopup } from "./ui/LongPressPopup"; 
// import aiomeLogoBoard11 from '../assets/Board1.png';
// import aiomeLogoBoard22 from '../assets/Board1.png';

// // --- CONSTANTS FOR MATERIAL SELECTION ---
// const PLASTIC_BG = aiomeLogoBoard11; // Image 1 (used for Plastic or Wood 1)
// const GLASS_BG = aiomeLogoBoard22; // Image 2 (used for Glass or Wood 2)

// const materialOptions = [
//     { name: 'Plastic', value: 'plastic' },
//     { name: 'Wood', value: 'wood' },
//     { name: 'Glass', value: 'glass' },
// ];

// const getVariants = (materialType) => {
//     // Determine base color based on material type for visual differentiation
//     let baseColor;
//     switch(materialType) {
//         case 'plastic': baseColor = '4F46E5'; break;
//         case 'wood': baseColor = '964B00'; break;
//         case 'glass': baseColor = 'A8A8A8'; break;
//         default: baseColor = '333333';
//     }
//     
//  
//     if (materialType === 'wood' || materialType === 'plastic') {
//         return [
//                         
//             { name: `${materialType} 1`, value: `${materialType}-1`, imageUrl: PLASTIC_BG }, 
//             { name: `${materialType} 2`, value: `${materialType}-2`, imageUrl: GLASS_BG }, 
//              
//             { name: `${materialType} 3`, value: `${materialType}-3`, imageUrl: `https://via.placeholder.com/100/${baseColor}/BBBBBB?text=${materialType.toUpperCase()}+V3` },
//         ];     
//     }           
//     return [                  
//         { name: `${materialType} 1`, value: `${materialType}-1`, imageUrl: `https://via.placeholder.com/100/${baseColor}/EEEEEE?text=${materialType.toUpperCase()}+V1` },
//         { name: `${materialType} 2`, value: `${materialType}-2`, imageUrl: `https://via.placeholder.com/100/AAAAAA/${baseColor}?text=${materialType.toUpperCase()}+V2` },
//         { name: `${materialType} 3`, value: `${materialType}-3`, imageUrl: `https://via.placeholder.com/100/${baseColor}/BBBBBB?text=${materialType.toUpperCase()}+V3` },
//     ];
// };

// // --- END CONSTANTS ---

// // --- MATERIAL VARIANT MODAL COMPONENT (STEP 2: Select Variant) ---
// const MaterialVariantModal = ({ boardId, materialType, initialVariant, onSelect, onClose }) => {
//     const variants = getVariants(materialType);
//     
//     // Find the correct initial selection, falling back to the first variant if the current board material is the base type (e.g., "plastic")
//     const initialSelectedVariant = variants.find(v => v.value === initialVariant) ? initialVariant : variants[0].value;


//     const [selectedVariant, setSelectedVariant] = useState(initialSelectedVariant); 
//     const [fullViewImage, setFullViewImage] = useState(null);

//     const handleFinalSelect = () => {
//         if (selectedVariant) {
//       onSelect(boardId, selectedVariant);
//         }
//         onClose();
//     };
//     
//     // Function to handle image click for full view (Popup 3)
//     const handleImageClick = (option) => {
//         setFullViewImage(option);
//     }
//     
//     const ModalContent = (
//         <motion.div
//             initial={{ opacity: 0, scale: 0.9 }}
//             animate={{ opacity: 1, scale: 1 }}
//             exit={{ opacity: 0, scale: 0.9 }}
//             className="bg-white rounded-xl shadow-2xl p-6 w-[90%] max-w-2xl transform transition-all relative z-50"
//             onClick={(e) => e.stopPropagation()}
//         >
//             <h3 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">
//                 Select {materialType.charAt(0).toUpperCase() + materialType.slice(1)} Variant
//             </h3>
//             <button
//                 onClick={onClose}
//                 className="absolute top-3 right-3 p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors"
//             >
//                 <X size={18} />
//             </button>

//             {/* Variant Options Grid */}
//             <div className="flex justify-around gap-4 mb-6">
//                 {variants.map((option) => (
//                     // FIX: Ensure selection is triggered only by the main div click
//                     <div
//                         key={option.value}
//                         className={`flex flex-col items-center p-3 rounded-lg cursor-pointer transition-all border-2 
//                             ${selectedVariant === option.value 
//                                 ? 'border-blue-500 shadow-md bg-blue-50' 
//                                 : 'border-gray-200 hover:border-blue-300'
//                             }`}
//                         onClick={(e) => {
//                             e.stopPropagation(); 
//                             setSelectedVariant(option.value);
//                         }}
//                     >
//                         {/* Image Container - Click/Hover for full view */}
//                         <div 
//                             className="w-32 h-32 mb-2 relative overflow-hidden rounded-lg shadow-inner flex items-center justify-center bg-gray-100"
//                             // Added stopPropagation to prevent the parent div's onClick (selection logic) from triggering when viewing the image
//                             onClick={(e) => { e.stopPropagation(); handleImageClick(option); }} 
//                             onMouseEnter={() => setFullViewImage(option)} 
//                             onMouseLeave={() => setFullViewImage(null)}
//                         >
//                             <img
//                                 src={option.imageUrl} //  This uses the local asset (PLASTIC_BG or GLASS_BG) or the placeholder
//                                 alt={option.name}
//                                 className="object-cover w-full h-full"
//                             />
//                             {selectedVariant === option.value && (
//                                 <div className="absolute inset-0 bg-blue-500/30 flex items-center justify-center">
//                                     <Check size={30} className="text-white bg-blue-600 rounded-full p-1" />
//                                 </div>
//                             )}
//                         </div> 
//                         
//                         {/* Name */}
//                         <span className="text-sm font-semibold text-gray-700">
//                             {option.name}
//                         </span>
//                     </div>
//                 ))}
//             </div>

//             {/* Action Buttons */}
//             <div className="flex justify-end gap-3">
//                 <button
//                     onClick={onClose}
//                     className="px-4 py-2 text-sm font-medium rounded-lg text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors"
//                 >
//                     Cancel
//                 </button>
//                 <button
//                     onClick={handleFinalSelect}
//                     disabled={!selectedVariant}
//                     className={`px-4 py-2 text-sm font-medium rounded-lg text-white transition-colors ${
//                         selectedVariant 
//                             ? 'bg-blue-600 hover:bg-blue-700' 
//                             : 'bg-gray-400 cursor-not-allowed'
//                     }`}
//                 >
//                     Select ({variants.find(o => o.value === selectedVariant)?.name})
//                 </button>
//             </div>
//         </motion.div>
//     );

//     // Full Screen Image Modal (Popup 3)
//     const FullScreenModal = fullViewImage && (
//         <motion.div
//             key="full-screen-image-variant"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             className="fixed inset-0 bg-black/70 flex flex-col items-center justify-center p-4 z-[60]"
//             // Click closes the preview, regardless of how it was opened (click or hover)
//             onClick={() => setFullViewImage(null)} 
//         >
//             {/* UPDATED SIZE: Increased max-w and max-h to make the popup bigger */}
//             <div 
//                 className="relative max-w-7xl max-h-[95%] bg-white rounded-lg shadow-2xl p-2"
//                 // Stop propagation here so clicking the image itself doesn't close the modal
//                 onClick={(e) => e.stopPropagation()} 
//             > 
//                 <img
//                     // If the image is a local asset (string path), use it directly. 
//                     // Otherwise, if it's a placeholder URL, upscale it significantly (e.g., to 1200)
//                     src={typeof fullViewImage.imageUrl === 'string' && fullViewImage.imageUrl.startsWith('http') 
//                         ? fullViewImage.imageUrl.replace('100', '1200') // Upscaled placeholder
//                         : fullViewImage.imageUrl
//                     } 
//                     alt={fullViewImage.name}
//                     // UPDATED SIZE: Increased max-h to 90vh
//                     className="max-h-[90vh] w-auto object-contain rounded-lg" 
//                 />
//                 <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-black/60 text-white text-xl font-bold py-1 px-4 rounded-full">
//                     {fullViewImage.name}
//                 </div>
//             </div>
//         </motion.div>
//     );

//     return (
//         <AnimatePresence>
//             <div 
//                 className="fixed inset-0 flex items-center justify-center z-50 bg-black/50"
//                 onClick={onClose} 
//             >
//                 {ModalContent}
//             </div>
//             {FullScreenModal}
//         </AnimatePresence>
//     );
// };
// // --- END MATERIAL VARIANT MODAL COMPONENT ---

// const SwitchboardList = ({
//   switchboards,
//   material,
//   onAddSwitch,
//   onRemoveSwitch,
//   onRemoveSwitchboard, 
//   onToggleRocker,
//   onBoardTypeChange,
//   onBoardMaterialChange, 
//   startIndex,
//   roomName, 
//   isAttached = false
// }) => {
//   const [sensorEditingSide, setSensorEditingSide] = useState(null);
//   // --- NEW LOCAL STATE FOR INPUT CONTROL
// const [editingBoard, setEditingBoard] = useState(null);
//   const [tempName, setTempName] = useState('');

//   // const currentRoom = useSelector((state) => state.house.currentRoom); // Not used
//   const [hoveredBoard, setHoveredBoard] = useState(null);
//   // const [showMoreOptions, setShowMoreOptions] = useState(null); // Not used
//   const [openBoardDropdown, setOpenBoardDropdown] = useState(null);
//   const [searchTerm,         setSearchTerm]       = useState('');
//   const [showModal, setShowModal] = useState(false);
//   const [selectedSwitch, setSelectedSwitch] = useState(null);
//   const [showSensorPositionModal, setShowSensorPositionModal] = useState(false);
//   const [selectedSensorBoardId, setSelectedSensorBoardId] = useState(null);
//   const [selectedOpenValue, setSelectedOpenValue] = useState(''); 
//   const [selectedAhValue,   setSelectedAhValue]   = useState('');
//   // const [selectedSensorSide, setSelectedSensorSide] = useState({}); // Not used below
//   const longPressTimers = useRef({});
//   const [selectedSwitchPosition, setSelectedSwitchPosition] = useState(null);
//   const buttonRef = useRef(null);
//   const dropdownRef = useRef(null);
//   
// // --- UPDATED STATE FOR MATERIAL MODAL (Removed Step 1 Modal) ---
// const [showMaterialVariantModal, setShowMaterialVariantModal] = useState(false); // Step 2: Select Variant
// const [selectedBoardForMaterial, setSelectedBoardForMaterial] = useState(null); 
// const [materialTypeSelected, setMaterialTypeSelected] = useState(null); // Stores 'plastic', 'wood', or 'glass'
// // --- END NEW STATE ---
//    
//   const dispatch = useDispatch();
//   const rooms = useSelector((state) =>
//     state.house.flatData.map((room) => room.location)
//   );

// // --- NEW HANDLER FUNCTION ---
//   const finalizeNameUpdate = (boardId, finalName) => {
//       // Use the dispatch action imported from Redux
//       dispatch(updateSwitchboardName({
//           location: roomName,
//           switchboardId: boardId,
//           name: finalName,
//           isAttached
//       }));
//       setEditingBoard(null); // Clear editing state
//   };
//   
//   // Click outside to close dropdown (retained fix)
//    useEffect(() => {
//     function handleClickOutside(event) {
//       if (openBoardDropdown && dropdownRef.current && buttonRef.current) {
//         const target = event.target;
//         if (
//           !dropdownRef.current.contains(target) &&
//           !buttonRef.current.contains(target)
//         ) {
//           setOpenBoardDropdown(null);
//         }
//       }
//     document.addEventListener('mousedown', handleClickOutside);
//     return () => document.removeEventListener('mousedown', handleClickOutside);
//   } },[openBoardDropdown]); 


// // Helper function to handle the final selection (Step 2)
// const handleMaterialVariantSelect = (boardId, newMaterialVariant) => {
//     // This is the final selection, update the Redux state
//     onBoardMaterialChange(boardId, newMaterialVariant);
//     
//     // Reset modal states
//     setShowMaterialVariantModal(false);
//     setSelectedBoardForMaterial(null);
//     setMaterialTypeSelected(null);
// };


// // Early return if no boards
// if (!Array.isArray(switchboards) || switchboards.length === 0) {
//       return <div style={{ color: 'white' }}>No switchboards available.</div>;
//     }
//   
//     
//   const primarySwitchTypes = [
//     { name: 'Light', icon: Lightbulb },
//     { name: 'Fan', icon: Fan },
//     { name: 'TV', icon: Tv },
//     { name: 'Door', icon: DoorClosed },
//     { name: 'Socket', icon: Power },
//   ];

//   const additionalSwitchItems= [
//     { name: 'Speaker', icon: Speaker },
//     { name: 'TV Box', icon: Tv },
//     { name: 'Gaming', icon: Gamepad },
//     { name: 'Projector', icon: VideoIcon },
//     { name: 'Music', icon: Music },
//     { name: 'Radio', icon: Radio },
//     { name: 'Camera', icon: Camera },
//     { name: 'Security', icon: Lock },
//     { name: 'Intercom', icon: Phone },
//     { name: 'Monitor', icon: Monitor },
//     { name: 'WiFi', icon: Wifi },
//     { name: 'Bluetooth', icon: Bluetooth },
//     { name: 'Smart Phone', icon: Smartphone },
//     { name: 'Microphone', icon: Mic },
//     { name: 'Printer', icon: Printer },
//     { name: 'Temperature', icon: Thermometer },
//     { name: 'Coffee Maker', icon: Coffee },
//     { name: 'Table Lamp', icon: Lamp },
//     { name: 'Ventilation', icon: Wind },
//   ];

//   
//   // Filter the additional items based on the search term (case-insensitive)
//   const filteredAdditionalItems = additionalSwitchItems.filter(item =>
//     item.name.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   const handleLongPress = (sw, sbId) => {
//   setSelectedSwitch({ switch: sw, switchboardId: sbId });

//   //  If position is saved on the switch, retrieve it
//   const previousLeft = sw.position?.left || 'Normal';
//   const previousRight = sw.position?.right || null;

//   // Store for passing into LongPressPopup
//   setSelectedSwitchPosition({
//     left: previousLeft,
//     right: previousRight,
//   });

//   setShowModal(true);
// };


//     const handlePositionSelect = (value) => {
//     if (selectedSwitch) {
//       dispatch(updateSwitchPosition({
//         switchId: selectedSwitch.switch.id,
//         switchboardId: selectedSwitch.switchboardId,
//         location: roomName,
//         position:{
//         left: value.left,
//         right: value.right,
//         },
//         isAttached,
//       }));
//     }
//     setShowModal(false);
//   };
// const handleSensorPositionSelect = () => {
//     if (!selectedSensorBoardId || !sensorEditingSide) return;

//     // at least one side must be chosen:
//     if (!selectedOpenValue && !selectedAhValue) return;

//    dispatch(updateSensorPosition({
//      location:      roomName,
//      switchboardId: selectedSensorBoardId,
//      side:          sensorEditingSide,    // 'left' or 'right'
//      choice: {
//        open: selectedOpenValue,
//        ah:   selectedAhValue,
//      },
//      isAttached,
//    }));

//    setShowSensorPositionModal(false);
//  };
//   const handleToggleDecorative = (boardId) => {
//     dispatch(toggleDecorativeMode({ location: roomName, switchboardId: boardId, isAttached }));
//   };

//   // IMPROVED UI/UX: Updated Board Styles
//   const getBoardStyle = (material, isDecorative) => {
//     // Extract base material type (e.g., 'plastic' from 'plastic-1')
//     const baseMaterial = material.split('-')[0];
//     
//     // Increased height, cleaner shadow, and fixed size
//     const baseStyle = 'relative rounded-xl shadow-lg transition-all duration-300 w-[320px] h-[350px] overflow-hidden'; 

//     if (isDecorative) {
//       return `${baseStyle} bg-gradient-to-br from-amber-50 to-rose-50 border-2 border-amber-300 shadow-[0_0_20px_rgba(251,191,36,0.5)]`;
//     }
//     
//     switch (baseMaterial) {
//       case 'wood':
// //         return `${baseStyle} bg-[#fcf9f6] before:absolute before:inset-0 before:bg-[url('https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&q=80&w=1000')] before:opacity-10 before:bg-cover before:rounded-xl before:z-0`;
// // NOTE: I am commenting out the original line and using a simpler wood styling to avoid broken links
// return `${baseStyle} bg-[#fcf9f6] before:absolute before:inset-0 before:bg-[] before:opacity-10 before:bg-cover before:rounded-xl before:z-0`;
//         return `${baseStyle} bg-[#fcf9f6] border border-[#d2b48c] shadow-lg shadow-[#d2b48c]/30`;       
//       case 'glass':
//         return `${baseStyle} bg-white/30 backdrop-blur-lg border border-white/40 shadow-xl`;
//       default:
//         // Clean, modern plastic/matte finish
//         return `${baseStyle} bg-white/95 border border-gray-100 shadow-md`;
//     }
//   };

//   // IMPROVED UI/UX: Updated Switch Styles
//   const getSwitchStyle = (material) => {
//     const baseMaterial = material.split('-')[0];

//     const baseStyle = 'relative p-2 rounded-xl transition-all duration-200 group flex flex-col justify-center cursor-pointer'; 
//     
//     switch (baseMaterial) {
//       case 'wood':
//         return `${baseStyle} bg-[#654321]/10 hover:bg-[#654321]/20 shadow-sm`;
//       case 'glass':
//         return `${baseStyle} bg-white/15 hover:bg-white/25 backdrop-blur-sm shadow-inner`;
//       default:
//         return `${baseStyle} bg-gray-100/90 hover:bg-gray-200/90 shadow-sm`;
//     }
//   };

//   const handleSensorTypeChange = (boardId, isSensor) => {
//   onBoardTypeChange(boardId, isSensor ? 'sensor' : 'none'); 
//  // Always update selected board and open popup if sensor
//   if (isSensor
//   ) {  
//     setSelectedSensorBoardId(boardId);
//     //setShowSensorPositionModal(true); // open popup for sensor (kept commented for now)
//   }
// };

// // IMPROVED UI/UX & FUNCTIONALITY: Sensor/Non-Sensor Toggle and Buttons
// const renderBoardTypeSelector = (board) => {
//   const isSensor = board.boardType === 'sensor';

//   const leftChoice = board.sensorPosition?.left;
//   const rightChoice = board.sensorPosition?.right;

//   const leftActive = leftChoice?.open && leftChoice?.ah;
//   const rightActive = rightChoice?.open && rightChoice?.ah;

//   return (
//     <div className="flex flex-col gap-2 mb-3">
//       {/* Sensor / Non‑Sensor toggle - Updated Styling */}
//       <div className="flex items-center gap-1 p-0.5 rounded-full bg-gray-200 text-xs">
//         <motion.label
//           onClick={() => {
//             onBoardTypeChange(board.id, 'sensor');
//             setSelectedSensorBoardId(board.id);
//           }}
//           className={`flex-1 px-3 py-1 text-center cursor-pointer rounded-full transition-colors font-medium ${
//             isSensor ? 'bg-blue-600 text-white shadow-md' : 'text-gray-600 hover:text-blue-600'
//           }`}
//         >
//           Sensor
//         </motion.label>
//         <motion.label
//          onClick={() => {
//          if (board.isDecorative) {
//          handleToggleDecorative(board.id);
//           }
//            onBoardTypeChange(board.id, 'none');
//            }}
//            className={`flex-1 px-3 py-1 text-center cursor-pointer rounded-full transition-colors font-medium ${
//            !isSensor ? 'bg-blue-600 text-white shadow-md' : 'text-gray-600 hover:text-blue-600'
//            }`}
//          >
//           Non‑Sensor
//         </motion.label>
//       </div>

//       {/* Left & Right Sensor buttons (if board is sensor type) - Updated Styling */}
//       {isSensor && (
//         <div className="flex items-center gap-2">
//           <button
//             onClick={() => {
//               setSelectedSensorBoardId(board.id);
//               setSensorEditingSide('left');
//               setShowSensorPositionModal(true);
//             }}
//             className={`flex-1 py-1.5 rounded-lg text-xs font-medium transition-colors border ${
//               leftActive 
//                 ? 'bg-green-500 text-white border-green-600 shadow-sm' 
//                 : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
//             }`}
//           >
//             Left Sensor
//           </button>
//           <button
//             onClick={() => {
//               setSelectedSensorBoardId(board.id);
//               setSensorEditingSide('right');
//               setShowSensorPositionModal(true);
//             }}
//             className={`flex-1 py-1.5 rounded-lg text-xs font-medium transition-colors border ${
//               rightActive 
//                 ? 'bg-green-500 text-white border-green-600 shadow-sm' 
//                 : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
//             }`}
//           >
//             Right Sensor
//           </button>
//         </div>
//       )}
//       </div>
//   );
// };



//   return (
//     <AnimatePresence>
//       <motion.div 
//        key="board-grid-1"
//        initial={{ opacity: 0 }}
//        animate={{ opacity: 1 }}
//        exit={{ opacity: 0 }}
//        className="flex flex-wrap gap-6">
//         {switchboards.map((board, index) => (
//           <motion.div
//             key={board.id}
//             layout="position"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}  
//             exit={{ opacity: 0 }}
//             className={getBoardStyle(board.material, board.isDecorative)} // Use board.material
//             onMouseEnter={() => setHoveredBoard(board.id)}
//             onMouseLeave={() => setOpenBoardDropdown(null)} 
//             onClick={() => setOpenBoardDropdown(null)}
//           >
//             <div className="relative z-10 h-full flex flex-col p-4"> {/* Increased padding */}
//                 
//                 {/* Switchboard title, decorative checkbox, AND Close Button (UI FIX) */}
//               <div className="flex justify-between items-start mb-3"> 
//                 
//                 <div className='flex flex-col'>
//                   
//          <input
//          type="text"
//          className="text-sm font-semibold text-gray-800 bg-transparent border-b border-gray-300 focus:outline-none          focus:border-blue-500 w-full mb-2"
//     
//     //  Controlled Value: Use local state (tempName) if editing, 
//     //  otherwise use the Redux state value.
//     value={
//         editingBoard === board.id 
//             ? tempName 
//             : (board.switchboardName && board.switchboardName.trim() !== ""
//                 ? board.switchboardName
//                 : `${isAttached ? "Attached" : "Main"} Board ${startIndex + index + 1}`)
//     }
//     
//     // Start editing (Focus): Set the local state to the current value.
//     onFocus={() => {
//         setEditingBoard(board.id);
//         // Load current Redux name/default name into local state
//         setTempName(board.switchboardName || `${isAttached ? "Attached" : "Main"} Board ${startIndex + index + 1}`);
//     }}
//     
//     // Handle typing (Local Update): Update tempName immediately (smooth typing).
//     onChange={(e) => setTempName(e.target.value)}
//     
//     // Finalize update (Dispatch Redux action) when focus is lost.
//     onBlur={() => {
//         if (editingBoard === board.id) {
//             // Trim whitespace and dispatch the action via the handler function
//             const finalName = tempName.trim() === "" ? tempName : tempName.trim();
//             finalizeNameUpdate(board.id, finalName);
//         }
//     }}
//     
//     //  Also finalize on Enter key.
//     onKeyDown={(e) => {
//         if (e.key === 'Enter') {
//             e.currentTarget.blur(); // This triggers onBlur, which calls finalizeNameUpdate
//         }
//     }}
// />

//                   <div className="flex items-center gap-3">
//                     <label className="flex items-center gap-1 cursor-pointer">
//                       <input
//                        type="checkbox"
//                        checked={board.isDecorative}
//                         onChange={() => {
//                         if (!board.isDecorative) {
//                          if (board.boardType === 'none') {
//                            onBoardTypeChange(board.id, 'sensor');
//                            }
//                            }
//                            handleToggleDecorative(board.id);
// }}                          
//                           className="form-checkbox h-3 w-3 text-amber-500 rounded transition-colors"
//                       />
//                       <span className="text-[10px] text-gray-600">Decorative</span>
//                     </label>
//                     
//                     {/* --- MATERIAL SELECTION DROPDOWN (Directly triggers Variant Modal) --- */}
//                     {onBoardMaterialChange && (
//                       <select
//                         // Value uses the base type, which is the only thing the dropdown should display
//                         value={board.material.split('-')[0]} 
//                         onChange={(e) => {
//                              e.stopPropagation();
//                              const baseType = e.target.value;
//                                    // We always open the variant modal for the selected base type
//                              setSelectedBoardForMaterial(board);
//                              setMaterialTypeSelected(baseType);
//                              setShowMaterialVariantModal(true);
//                         }}
//                         className="bg-gray-100 rounded px-2 py-0.5 text-xs text-gray-700 border-none"
//                       >
//                         {materialOptions.map(opt => (
//                             <option key={opt.value} value={opt.value}>
//                                 {opt.name}
//                             </option>
//                         ))}
//                       </select>
//                     )}
//                   </div>
//                 </div>


//                 {/* FIX: Move Close Button inside the header area */}
//                 <button
//                   onClick={() => onRemoveSwitchboard(board.id)}
//                   className="p-1 rounded-full bg-red-100 hover:bg-red-200 text-red-500 transition-colors self-start"
//                   title="Remove Switchboard"
//                 >
//                   <X size={12} />
//                 </button>
//               </div>

//                     
//               {/* Decorative elements when mode is enabled */}
//               {board.isDecorative && (
//                 <motion.div
//                   initial={{ opacity: 0 }}
//                   animate={{ opacity: 1 }} 
//                   className="absolute inset-0 pointer-events-none"
//                 >
//                   <div className="absolute top-0 left-0 w-12 h-12 bg-gradient-to-br from-amber-200 to-transparent opacity-40" />
//                   <div className="absolute top-0 right-0 w-12 h-12 bg-gradient-to-bl from-rose-200 to-transparent opacity-40" />
//                   <div className="absolute bottom-0 left-0 w-12 h-12 bg-gradient-to-tr from-amber-200 to-transparent opacity-40" />
//                   <div className="absolute bottom-0 right-0 w-12 h-12 bg-gradient-to-tl from-rose-200 to-transparent opacity-40" />
//                 </motion.div>
//               )}
//                {/* Board Type Selector */}
//               {renderBoardTypeSelector(board)}

//               {/* Primary Switch Buttons (IMPROVED UI) */}
//               <div className="relative">
//                 <div className="grid grid-cols-5 gap-2">
//                   {primarySwitchTypes.map(({ name, icon: Icon }) => (
//                     <button
//                       key={`${board.id}-${name}`}
//                       onClick={() => onAddSwitch(board.id, name)}
//                       className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors shadow-sm"
//                       title={`Add ${name} Switch`}
//                     >
//                       <Icon className="w-4 h-4 text-gray-700" />
//                     </button>
//                   ))}
//                 </div>
//               </div>
//             
//       {/* ADD MORE Button and Dropdown */}
//       <div className="relative mt-3">
//                 <button
//                   onClick={e => {
//                     e.stopPropagation();
//                     setOpenBoardDropdown(prev => (prev === board.id ? null : board.id));
//                     setSearchTerm('');
//                   }}
//                   className="px-3 py-1.5 w-full bg-blue-500 rounded-lg text-xs font-semibold text-white hover:bg-blue-600 shadow-md transition-colors"
//                 >
//       <Plus size={14} className="inline mr-1 -mt-0.5" /> ADD MORE SWITCHES
//        </button>


//                 <AnimatePresence>
//         {openBoardDropdown === board.id && (
//                     <motion.div
//                       key="add-more-dropdown"
//                       initial={{ opacity: 0, y: -10 }}
//                       animate={{ opacity: 1, y: 0 }}
//                       exit={{ opacity: 0, y: -10 }}
//                       transition={{ duration: 0.2 }}
//                       className="absolute left-0 mt-2 w-full bg-white text-black rounded-lg shadow-xl z-50 border border-gray-100"
//                       onClick={e => e.stopPropagation()}
//                     >
//                       {/* Search bar */}
//                       <div className="p-2 border-b border-gray-200">
//                         <input
//                           type="text"
//                           placeholder="Search"
//                           value={searchTerm}
//                           onChange={(e) => setSearchTerm(e.target.value)}
//                           className="w-full p-1 text-xs rounded border border-gray-300 focus:outline-none"
//                         />
//                       </div>
//                       {/* Scrollable list of filtered items */}
//                       <div className="max-h-48 overflow-y-auto">
//                         {filteredAdditionalItems.length === 0 ? (
//                           <div className="p-2 text-xs text-gray-600">
//                             No results
//                           </div>
//                         ) : (
//                           filteredAdditionalItems.map((item) => (
//                             <button
//                               key={item.name}
//                               
//                               onClick={e => {
//                                 e.stopPropagation();
//                                 onAddSwitch(board.id, item.name);
//                                 setOpenBoardDropdown(null); // close on select
//                                 setSearchTerm('');
//                               }}

//                               className="flex items-center gap-2 w-full p-2 hover:bg-blue-50 text-left text-xs"
//                             >
//                               <item.icon className="w-4 h-4 text-gray-700" />
//                               <span>{item.name}</span>
//                             </button>
//                           ))
//                         )}
//                       </div>
//                     </motion.div>
//                   )}
//                 </AnimatePresence>
//               </div>
//   {/* Switches Rendering (IMPROVED UI) */}
//               <div className="grid grid-cols-2 gap-2 mt-4 overflow-y-auto max-h-[120px] scrollbar-thin scrollbar-thumb-gray-400/50 scrollbar-track-transparent pr-1">
//                 {board.switches
//                 .filter(switch_ => switch_.type !== "N/A") // Only show selected switches in UI
//                 .map((switch_) => {
//                   
//                   const allSwitchTypes = [ 
//                     ...primarySwitchTypes,
//                     ...additionalSwitchItems
//                   ]; 
//                   const IconComponent = allSwitchTypes.find(t => t.name === switch_.type)?.icon || Lightbulb;
//                   return (
//                     <motion.div
//                       key={`${board.id}-${switch_.id}`}
//                       layout="position"
//                       initial={{ opacity: 0 }}
//                       animate={{ opacity: 1 }}
//                       exit={{ opacity: 0 }}
//                       className={getSwitchStyle(board.material)}
//                       onMouseDown={() => {
//                         const timer = setTimeout(() => handleLongPress(switch_, board.id), 600);
//                         longPressTimers.current[`${board.id}-${switch_.id}`] = timer;
//                       }}
//                       onMouseUp={() => clearTimeout(longPressTimers.current[`${board.id}-${switch_.id}`])}
//                       onMouseLeave={() => clearTimeout(longPressTimers.current[`${board.id}-${switch_.id}`])}
//                     >
//                       {/* Delete Button: Made smaller and fixed position */}
//                       <button
//                         onClick={() => onRemoveSwitch(board.id, switch_.id)}
//                         className="absolute -top-1 -right-1 p-0.5 rounded-full bg-red-500 text-white opacity-0 group-hover:opacity-100 transition-opacity z-20"
//                       >
//                         <Trash2 size={9} />
//                       </button>
//                       
//                       <div className="flex items-center gap-2 mb-1">
//                         <IconComponent className="w-4 h-4 text-gray-700" />
//                         <span className="text-xs font-medium text-gray-800 truncate">{switch_.type}</span>
//                       </div>

//                        {/* Rocker Toggle and Position Display */}
//                       <div className="flex justify-between items-center mt-1">
//                         <label className="flex items-center gap-1 cursor-pointer group/label">
//                           <input
//                             type="checkbox"
//                             checked={switch_.features?.rocker ?? false}
//                             onChange={() => onToggleRocker(board.id, switch_.id, switch_.features?.rocker??false)}
//                             className="form-checkbox h-3 w-3 text-blue-500 rounded transition-colors"
//                           />
//                           <span className="text-[10px] text-gray-500 group-hover/label:text-gray-700 transition-colors">Rocker</span>
//                         </label>
//                         
//                         <div className="text-[10px] text-blue-600 font-semibold">
//                           {typeof switch_.position === 'string'
//                             ? switch_.position
//                             : switch_.position
//                               ? `${switch_.position.left ?? ''} - ${switch_.position.right ?? ''}`
//                               : '-'}
//                         </div>
//                     </div>
//                     </motion.div>
//                   );
//                 })}


//               </div>
//           

//           </div>
//         </motion.div>
//       ))}
//     </motion.div>
//      
// {showModal && selectedSwitch && (
//     <motion.div
//       key="long-press-popup"
//       initial={{ opacity: 0, scale: 0.95 }}
//       animate={{ opacity: 1, scale: 1 }}
//       exit={{ opacity: 0, scale: 0.95 }}
//       transition={{ duration: 0.2 }}
//       className="fixed inset-0 flex items-center justify-center z-50 bg-black/30"
//     >
//       <LongPressPopup
//         rooms={rooms}
//         initialLeft={selectedSwitch?.switch.position?.left ?? 'Normal'}
//         initialRight={selectedSwitch?.switch.position?.right ?? null}
//         onSelect={handlePositionSelect}
//         onClose={() => setShowModal(false)}
//       />
//     </motion.div>
//   )}

//   {showSensorPositionModal && selectedSensorBoardId && sensorEditingSide && (
//     <motion.div
//       key="sensor-position-popup"
//       initial={{ opacity: 0, y: 20 }}
//       animate={{ opacity: 1, y: 0 }}
//       exit={{ opacity: 0, y: 20 }}
//       transition={{ duration: 0.2 }}
//       className="fixed inset-0 flex items-center justify-center z-50"
//     >
//       <SensorPositionPopup
//         side={sensorEditingSide}
//         initialOpen={
//           switchboards.find(b => b.id === selectedSensorBoardId)
//             ?.sensorPosition?.[sensorEditingSide]?.open ?? null
//         }
//         initialAh={
//           switchboards.find(b => b.id === selectedSensorBoardId)
//             ?.sensorPosition?.[sensorEditingSide]?.ah ?? null
//         }
//         initialCheckbox={
//       switchboards.find(b => b.id === selectedSensorBoardId)
//       ?.sensorPosition?.[sensorEditingSide]?.checkbox ?? 0
//       }
//         onSelect={(side, choice) =>
//           dispatch(updateSensorPosition({
//             location: roomName,
//             switchboardId: selectedSensorBoardId,
//             side,
//             choice,
//             isAttached,
//           }))
//         }
//         onClose={() => setShowSensorPositionModal(false)}
//       />
//     </motion.div>
//   )}


//     {/* RENDER MATERIAL VARIANT MODAL  */}
//     {showMaterialVariantModal && selectedBoardForMaterial && materialTypeSelected && (
//         <MaterialVariantModal
//             boardId={selectedBoardForMaterial.id}
//             materialType={materialTypeSelected}
//             // Pass the full existing material string as initialVariant to check for current variant
//             initialVariant={selectedBoardForMaterial.material} 
//             onSelect={handleMaterialVariantSelect} // Final selection handler
//             onClose={() => {
//                 setShowMaterialVariantModal(false);
//                 setSelectedBoardForMaterial(null);
//                 setMaterialTypeSelected(null);
//             }}
//         />
//     )}

//     {/* END RENDER MATERIAL MODALS  */}
// </AnimatePresence>
//   );
// };
// export default SwitchboardList;












// import React, { useState, useEffect, useRef  } from 'react';
// import { useSelector } from "react-redux";
// import { motion, AnimatePresence } from 'framer-motion';
// import { 
//   Lightbulb, Fan, Tv, DoorClosed, Power, Trash2, X, Plus, 
//   Wifi, Camera, Speaker, Thermometer, Lock, Phone, Check,
//   Smartphone, Mic, Radio, Printer, Monitor, Coffee,
//   Lamp, Wind, VideoIcon, Gamepad, Music, Bluetooth
// } from 'lucide-react';
// import { useDispatch } from 'react-redux';
// import { toggleDecorativeMode, updateSwitchboardName } from '../store/houseSlice';
// import { updateSwitchPosition,updateSensorPosition } from '../store/houseSlice';
// import { SensorPositionPopup } from './SensorPositionPopup';
// import { LongPressPopup } from "./ui/LongPressPopup"; 
// import aiomeLogoBoard11 from '../assets/Board1.png'
// import aiomeLogoBoard22 from '../assets/Board1.png'

// // --- CONSTANTS FOR MATERIAL SELECTION ---
// const PLASTIC_BG = aiomeLogoBoard11; // Image 1 (used for Plastic or Wood 1)
// const GLASS_BG = aiomeLogoBoard22; // Image 2 (used for Glass or Wood 2)

// const materialOptions = [
//     { name: 'Plastic', value: 'plastic' },
//     { name: 'Wood', value: 'wood' },
//     { name: 'Glass', value: 'glass' },
// ];

// const getVariants = (materialType) => {
//     // Determine base color based on material type for visual differentiation
//     let baseColor;
//     switch(materialType) {
//         case 'plastic': baseColor = '4F46E5'; break;
//         case 'wood': baseColor = '964B00'; break;
//         case 'glass': baseColor = 'A8A8A8'; break;
//         default: baseColor = '333333';
//     }
//     
//  
//     if (materialType === 'wood' || materialType === 'plastic') {
//         return [
//                         
//             { name: `${materialType} 1`, value: `${materialType}-1`, imageUrl: PLASTIC_BG }, 
//             { name: `${materialType} 2`, value: `${materialType}-2`, imageUrl: GLASS_BG }, 
//              
//             { name: `${materialType} 3`, value: `${materialType}-3`, imageUrl: `https://via.placeholder.com/100/${baseColor}/BBBBBB?text=${materialType.toUpperCase()}+V3` },
//         ];     
//     }           
//     return [                  
//         { name: `${materialType} 1`, value: `${materialType}-1`, imageUrl: `https://via.placeholder.com/100/${baseColor}/EEEEEE?text=${materialType.toUpperCase()}+V1` },
//         { name: `${materialType} 2`, value: `${materialType}-2`, imageUrl: `https://via.placeholder.com/100/AAAAAA/${baseColor}?text=${materialType.toUpperCase()}+V2` },
//         { name: `${materialType} 3`, value: `${materialType}-3`, imageUrl: `https://via.placeholder.com/100/${baseColor}/BBBBBB?text=${materialType.toUpperCase()}+V3` },
//     ];
// };

// // --- END CONSTANTS ---

// // --- MATERIAL VARIANT MODAL COMPONENT (STEP 2: Select Variant) ---
// // const MaterialVariantModal = ({ boardId, materialType, initialVariant, onSelect, onClose }) => {
// //     const variants = getVariants(materialType);
// //     
// //     // Find the correct initial selection, falling back to the first variant if the current board material is the base type (e.g., "plastic")
// //     const initialSelectedVariant = variants.find(v => v.value === initialVariant) ? initialVariant : variants[0].value;


// //     const [selectedVariant, setSelectedVariant] = useState(initialSelectedVariant); 
// //     const [fullViewImage, setFullViewImage] = useState(null);

// //     const handleFinalSelect = () => {
// //         if (selectedVariant) {
// //       onSelect(boardId, selectedVariant);
// //         }
// //         onClose();
// //     };
// //     
// //     // Function to handle image click for full view (Popup 3)
// //     const handleImageClick = (option) => {
// //         setFullViewImage(option);
// //     }
// //     
// //     const ModalContent = (
// //         <motion.div
// //             initial={{ opacity: 0, scale: 0.9 }}
// //             animate={{ opacity: 1, scale: 1 }}
// //             exit={{ opacity: 0, scale: 0.9 }}
// //             className="bg-white rounded-xl shadow-2xl p-6 w-[90%] max-w-2xl transform transition-all relative z-50"
// //             onClick={(e) => e.stopPropagation()}
// //         >
// //             <h3 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">
// //                  Select {materialType.charAt(0).toUpperCase() + materialType.slice(1)} Variant
// //             </h3>
// //             <button
// //                 onClick={onClose}
// //                 className="absolute top-3 right-3 p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors"
// //             >
// //                 <X size={18} />
// //             </button>

// //             {/* Variant Options Grid */}
// //             <div className="flex justify-around gap-4 mb-6">
// //                 {variants.map((option) => (
// //                     // FIX: Ensure selection is triggered only by the main div click
// //                     <div
// //                         key={option.value}
// //                         className={`flex flex-col items-center p-3 rounded-lg cursor-pointer transition-all border-2 
// //                             ${selectedVariant === option.value 
// //                                 ? 'border-blue-500 shadow-md bg-blue-50' 
// //                                 : 'border-gray-200 hover:border-blue-300'
// //                             }`}
// //                         onClick={(e) => {
// //                             e.stopPropagation(); 
// //                             setSelectedVariant(option.value);
// //                         }}
// //                     >
// //                         {/* Image Container - Click/Hover for full view */}
// //                         <div 
// //                             className="w-32 h-32 mb-2 relative overflow-hidden rounded-lg shadow-inner flex items-center justify-center bg-gray-100"
// //                             // Added stopPropagation to prevent the parent div's onClick (selection logic) from triggering when viewing the image
// //                             onClick={(e) => { e.stopPropagation(); handleImageClick(option); }} 
// //                             onMouseEnter={() => setFullViewImage(option)}
// //                             onMouseLeave={() => setFullViewImage(null)}
// //                         >
// //                             <img
// //                                 src={option.imageUrl} // <-- This uses the local asset (PLASTIC_BG or GLASS_BG) or the placeholder
// //                                 alt={option.name}
// //                                 className="object-cover w-full h-full"
// //                             />
// //                             {selectedVariant === option.value && (
// //                                 <div className="absolute inset-0 bg-blue-500/30 flex items-center justify-center">
// //                                     <Check size={30} className="text-white bg-blue-600 rounded-full p-1" />
// //                                 </div>
// //                             )}
// //                         </div>
// //                         
// //                         {/* Name */}
// //                         <span className="text-sm font-semibold text-gray-700">
// //                             {option.name}
// //                         </span>
// //                     </div>
// //                 ))}
// //             </div>

// //             {/* Action Buttons */}
// //             <div className="flex justify-end gap-3">
// //                 <button
// //                     onClick={onClose}
// //                     className="px-4 py-2 text-sm font-medium rounded-lg text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors"
// //                 >
// //                     Cancel
// //                 </button>
// //                 <button
// //                     onClick={handleFinalSelect}
// //                     disabled={!selectedVariant}
// //                     className={`px-4 py-2 text-sm font-medium rounded-lg text-white transition-colors ${
// //                         selectedVariant 
// //                             ? 'bg-blue-600 hover:bg-blue-700' 
// //                             : 'bg-gray-400 cursor-not-allowed'
// //                     }`}
// //                 >
// //                     Select ({variants.find(o => o.value === selectedVariant)?.name})
// //                 </button>
// //             </div>
// //         </motion.div>
// //     );

// //     // Full Screen Image Modal (Popup 3)
// //     const FullScreenModal = fullViewImage && (
// //         <motion.div
// //             key="full-screen-image-variant"
// //             initial={{ opacity: 0 }}
// //             animate={{ opacity: 1 }}
// //             exit={{ opacity: 0 }}
// //             className="fixed inset-0 bg-black/70 flex flex-col items-center justify-center p-4 z-[60]"
// //             onClick={() => setFullViewImage(null)}
// //         >
// //             <div className="relative max-w-4xl max-h-[90%] bg-white rounded-lg shadow-2xl p-2">
// //                 <img
// //                     // If the image is a local asset (string path), use it directly. 
// //                     // Otherwise, if it's a placeholder URL, upscale it.
// //                     src={typeof fullViewImage.imageUrl === 'string' && fullViewImage.imageUrl.startsWith('http') 
// //                         ? fullViewImage.imageUrl.replace('100', '600') 
// //                         : fullViewImage.imageUrl
// //                     } 
// //                     alt={fullViewImage.name}
// //                     className="max-h-[80vh] w-auto object-contain rounded-lg"
// //                 />
// //                 <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-black/60 text-white text-xl font-bold py-1 px-4 rounded-full">
// //                     {fullViewImage.name}
// //                 </div>
// //             </div>
// //         </motion.div>
// //     );

// //     return (
// //         <AnimatePresence>
// //             <div 
// //                 className="fixed inset-0 flex items-center justify-center z-50 bg-black/50"
// //                 onClick={onClose} 
// //             >
// //                 {ModalContent}
// //             </div>
// //             {FullScreenModal}
// //         </AnimatePresence>
// //     );
// // };
// // --- END MATERIAL VARIANT MODAL COMPONENT ---
// // --- MATERIAL VARIANT MODAL COMPONENT (STEP 2: Select Variant) ---
// const MaterialVariantModal = ({ boardId, materialType, initialVariant, onSelect, onClose }) => {
//     const variants = getVariants(materialType);
    
//     // Find the correct initial selection, falling back to the first variant if the current board material is the base type (e.g., "plastic")
//     const initialSelectedVariant = variants.find(v => v.value === initialVariant) ? initialVariant : variants[0].value;


//     const [selectedVariant, setSelectedVariant] = useState(initialSelectedVariant); 
//     const [fullViewImage, setFullViewImage] = useState(null);

//     const handleFinalSelect = () => {
//         if (selectedVariant) {
//       onSelect(boardId, selectedVariant);
//         }
//         onClose();
//     };
    
//     // Function to handle image click for full view (Popup 3)
//     const handleImageClick = (option) => {
//         setFullViewImage(option);
//     }
    
//     const ModalContent = (
//         <motion.div
//             initial={{ opacity: 0, scale: 0.9 }}
//             animate={{ opacity: 1, scale: 1 }}
//             exit={{ opacity: 0, scale: 0.9 }}
//             className="bg-white rounded-xl shadow-2xl p-6 w-[90%] max-w-2xl transform transition-all relative z-50"
//             onClick={(e) => e.stopPropagation()}
//         >
//             <h3 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">
//                 Select {materialType.charAt(0).toUpperCase() + materialType.slice(1)} Variant
//             </h3>
//             <button
//                 onClick={onClose}
//                 className="absolute top-3 right-3 p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors"
//             >
//                 <X size={18} />
//             </button>

//             {/* Variant Options Grid */}
//             <div className="flex justify-around gap-4 mb-6">
//                 {variants.map((option) => (
//                     // FIX: Ensure selection is triggered only by the main div click
//                     <div
//                         key={option.value}
//                         className={`flex flex-col items-center p-3 rounded-lg cursor-pointer transition-all border-2 
//                             ${selectedVariant === option.value 
//                                 ? 'border-blue-500 shadow-md bg-blue-50' 
//                                 : 'border-gray-200 hover:border-blue-300'
//                             }`}
//                         onClick={(e) => {
//                             e.stopPropagation(); 
//                             setSelectedVariant(option.value);
//                         }}
//                     >
//                         {/* Image Container - Click/Hover for full view (REQUESTED LOGIC RETAINED) */}
//                         <div 
//                             className="w-32 h-32 mb-2 relative overflow-hidden rounded-lg shadow-inner flex items-center justify-center bg-gray-100"
//                             // Click opens the large preview (Popup 3)
//                             onClick={(e) => { e.stopPropagation(); handleImageClick(option); }} 
//                             // Hover opens the large preview (Popup 3)
//                             onMouseEnter={() => setFullViewImage(option)}
//                             // MouseLeave closes the large preview (Popup 3)
//                             onMouseLeave={() => setFullViewImage(null)}
//                         >
//                             <img
//                                 src={option.imageUrl} // <-- This uses the local asset (PLASTIC_BG or GLASS_BG) or the placeholder
//                                 alt={option.name}
//                                 className="object-cover w-full h-full"
//                             />
//                             {selectedVariant === option.value && (
//                                 <div className="absolute inset-0 bg-blue-500/30 flex items-center justify-center">
//                                     <Check size={30} className="text-white bg-blue-600 rounded-full p-1" />
//                                 </div>
//                             )}
//                         </div>
                        
//                         {/* Name */}
//                         <span className="text-sm font-semibold text-gray-700">
//                             {option.name}
//                         </span>
//                     </div>
//                 ))}
//             </div>

//             {/* Action Buttons */}
//             <div className="flex justify-end gap-3">
//                 <button
//                     onClick={onClose}
//                     className="px-4 py-2 text-sm font-medium rounded-lg text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors"
//                 >
//                     Cancel
//                 </button>
//                 <button
//                     onClick={handleFinalSelect}
//                     disabled={!selectedVariant}
//                     className={`px-4 py-2 text-sm font-medium rounded-lg text-white transition-colors ${
//                         selectedVariant 
//                             ? 'bg-blue-600 hover:bg-blue-700' 
//                             : 'bg-gray-400 cursor-not-allowed'
//                     }`}
//                 >
//                     Select ({variants.find(o => o.value === selectedVariant)?.name})
//                 </button>
//             </div>
//         </motion.div>
//     );

//     // Full Screen Image Modal (Popup 3)
//     const FullScreenModal = fullViewImage && (
//         <motion.div
//             key="full-screen-image-variant"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             className="fixed inset-0 bg-black/70 flex flex-col items-center justify-center p-4 z-[60]"
//             // Click closes the preview, regardless of how it was opened (click or hover)
//             onClick={() => setFullViewImage(null)} 
//         >
//             {/* UPDATED SIZE: Increased max-w and max-h to make the popup bigger */}
//             <div className="relative max-w-7xl max-h-[95%] bg-white rounded-lg shadow-2xl p-2"> 
//                 <img
//                     // If the image is a local asset (string path), use it directly. 
//                     // Otherwise, if it's a placeholder URL, upscale it significantly (e.g., to 1200)
//                     src={typeof fullViewImage.imageUrl === 'string' && fullViewImage.imageUrl.startsWith('http') 
//                         ? fullViewImage.imageUrl.replace('100', '1200') // Upscaled placeholder
//                         : fullViewImage.imageUrl
//                     } 
//                     alt={fullViewImage.name}
//                     // UPDATED SIZE: Increased max-h to 90vh
//                     className="max-h-[90vh] w-auto object-contain rounded-lg" 
//                 />
//                 <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-black/60 text-white text-xl font-bold py-1 px-4 rounded-full">
//                     {fullViewImage.name}
//                 </div>
//             </div>
//         </motion.div>
//     );

//     return (
//         <AnimatePresence>
//             <div 
//                 className="fixed inset-0 flex items-center justify-center z-50 bg-black/50"
//                 onClick={onClose} 
//             >
//                 {ModalContent}
//             </div>
//             {FullScreenModal}
//         </AnimatePresence>
//     );
// };
// // --- END MATERIAL VARIANT MODAL COMPONENT ---

// const SwitchboardList = ({
//   switchboards,
//   material,
//   onAddSwitch,
//   onRemoveSwitch,
//   onRemoveSwitchboard, 
//   onToggleRocker,
//   onBoardTypeChange,
//   onBoardMaterialChange, 
//   startIndex,
//   roomName, 
//   isAttached = false
// }) => {
//   const [sensorEditingSide, setSensorEditingSide] = useState(null);
//   // --- NEW LOCAL STATE FOR INPUT CONTROL
// const [editingBoard, setEditingBoard] = useState(null);
//   const [tempName, setTempName] = useState('');

//   // const currentRoom = useSelector((state) => state.house.currentRoom); // Not used
//   const [hoveredBoard, setHoveredBoard] = useState(null);
//   // const [showMoreOptions, setShowMoreOptions] = useState(null); // Not used
//   const [openBoardDropdown, setOpenBoardDropdown] = useState(null);
//   const [searchTerm,         setSearchTerm]       = useState('');
//   const [showModal, setShowModal] = useState(false);
//   const [selectedSwitch, setSelectedSwitch] = useState(null);
//   const [showSensorPositionModal, setShowSensorPositionModal] = useState(false);
//   const [selectedSensorBoardId, setSelectedSensorBoardId] = useState(null);
//   const [selectedOpenValue, setSelectedOpenValue] = useState(''); 
//   const [selectedAhValue,   setSelectedAhValue]   = useState('');
//   // const [selectedSensorSide, setSelectedSensorSide] = useState({}); // Not used below
//   const longPressTimers = useRef({});
//   const [selectedSwitchPosition, setSelectedSwitchPosition] = useState(null);
//   const buttonRef = useRef(null);
//   const dropdownRef = useRef(null);
//   
// // --- UPDATED STATE FOR MATERIAL MODAL (Removed Step 1 Modal) ---
// const [showMaterialVariantModal, setShowMaterialVariantModal] = useState(false); // Step 2: Select Variant
// const [selectedBoardForMaterial, setSelectedBoardForMaterial] = useState(null); 
// const [materialTypeSelected, setMaterialTypeSelected] = useState(null); // Stores 'plastic', 'wood', or 'glass'
// // --- END NEW STATE ---
//    
//   const dispatch = useDispatch();
//   const rooms = useSelector((state) =>
//     state.house.flatData.map((room) => room.location)
//   );

// // --- NEW HANDLER FUNCTION ---
//   const finalizeNameUpdate = (boardId, finalName) => {
//       // Use the dispatch action imported from Redux
//       dispatch(updateSwitchboardName({
//           location: roomName,
//           switchboardId: boardId,
//           name: finalName,
//           isAttached
//       }));
//       setEditingBoard(null); // Clear editing state
//   };
//   
//   // Click outside to close dropdown (retained fix)
//    useEffect(() => {
//     function handleClickOutside(event) {
//       if (openBoardDropdown && dropdownRef.current && buttonRef.current) {
//         const target = event.target;
//         if (
//           !dropdownRef.current.contains(target) &&
//           !buttonRef.current.contains(target)
//         ) {
//           setOpenBoardDropdown(null);
//         }
//       }
//     }
//     document.addEventListener('mousedown', handleClickOutside);
//     return () => document.removeEventListener('mousedown', handleClickOutside);
//   }, [openBoardDropdown]);


// // Helper function to handle the final selection (Step 2)
// const handleMaterialVariantSelect = (boardId, newMaterialVariant) => {
//     // This is the final selection, update the Redux state
//     onBoardMaterialChange(boardId, newMaterialVariant);
//     
//     // Reset modal states
//     setShowMaterialVariantModal(false);
//     setSelectedBoardForMaterial(null);
//     setMaterialTypeSelected(null);
// };


// // Early return if no boards
// if (!Array.isArray(switchboards) || switchboards.length === 0) {
//       return <div style={{ color: 'white' }}>No switchboards available.</div>;
//     }
//   
//     
//   const primarySwitchTypes = [
//     { name: 'Light', icon: Lightbulb },
//     { name: 'Fan', icon: Fan },
//     { name: 'TV', icon: Tv },
//     { name: 'Door', icon: DoorClosed },
//     { name: 'Socket', icon: Power },
//   ];

//   const additionalSwitchItems= [
//     { name: 'Speaker', icon: Speaker },
//     { name: 'TV Box', icon: Tv },
//     { name: 'Gaming', icon: Gamepad },
//     { name: 'Projector', icon: VideoIcon },
//     { name: 'Music', icon: Music },
//     { name: 'Radio', icon: Radio },
//     { name: 'Camera', icon: Camera },
//     { name: 'Security', icon: Lock },
//     { name: 'Intercom', icon: Phone },
//     { name: 'Monitor', icon: Monitor },
//     { name: 'WiFi', icon: Wifi },
//     { name: 'Bluetooth', icon: Bluetooth },
//     { name: 'Smart Phone', icon: Smartphone },
//     { name: 'Microphone', icon: Mic },
//     { name: 'Printer', icon: Printer },
//     { name: 'Temperature', icon: Thermometer },
//     { name: 'Coffee Maker', icon: Coffee },
//     { name: 'Table Lamp', icon: Lamp },
//     { name: 'Ventilation', icon: Wind },
//   ];

//   
//   // Filter the additional items based on the search term (case-insensitive)
//   const filteredAdditionalItems = additionalSwitchItems.filter(item =>
//     item.name.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   const handleLongPress = (sw, sbId) => {
//   setSelectedSwitch({ switch: sw, switchboardId: sbId });

//   //  If position is saved on the switch, retrieve it
//   const previousLeft = sw.position?.left || 'Normal';
//   const previousRight = sw.position?.right || null;

//   // Store for passing into LongPressPopup
//   setSelectedSwitchPosition({
//     left: previousLeft,
//     right: previousRight,
//   });

//   setShowModal(true);
// };


//     const handlePositionSelect = (value) => {
//     if (selectedSwitch) {
//       dispatch(updateSwitchPosition({
//         switchId: selectedSwitch.switch.id,
//         switchboardId: selectedSwitch.switchboardId,
//         location: roomName,
//         position:{
//         left: value.left,
//         right: value.right,
//         },
//         isAttached,
//       }));
//     }
//     setShowModal(false);
//   };
// const handleSensorPositionSelect = () => {
//     if (!selectedSensorBoardId || !sensorEditingSide) return;

//     // at least one side must be chosen:
//     if (!selectedOpenValue && !selectedAhValue) return;

//    dispatch(updateSensorPosition({
//      location:      roomName,
//      switchboardId: selectedSensorBoardId,
//      side:          sensorEditingSide,    // 'left' or 'right'
//      choice: {
//        open: selectedOpenValue,
//        ah:   selectedAhValue,
//      },
//      isAttached,
//    }));

//    setShowSensorPositionModal(false);
//  };
//   const handleToggleDecorative = (boardId) => {
//     dispatch(toggleDecorativeMode({ location: roomName, switchboardId: boardId, isAttached }));
//   };

//   // IMPROVED UI/UX: Updated Board Styles
//   const getBoardStyle = (material, isDecorative) => {
//     // Extract base material type (e.g., 'plastic' from 'plastic-1')
//     const baseMaterial = material.split('-')[0];
//     
//     // Increased height, cleaner shadow, and fixed size
//     const baseStyle = 'relative rounded-xl shadow-lg transition-all duration-300 w-[320px] h-[350px] overflow-hidden'; 

//     if (isDecorative) {
//       return `${baseStyle} bg-gradient-to-br from-amber-50 to-rose-50 border-2 border-amber-300 shadow-[0_0_20px_rgba(251,191,36,0.5)]`;
//     }
//     
//     switch (baseMaterial) {
//       case 'wood':
// //         return `${baseStyle} bg-[#fcf9f6] before:absolute before:inset-0 before:bg-[url('https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&q=80&w=1000')] before:opacity-10 before:bg-cover before:rounded-xl before:z-0`;
// // NOTE: I am commenting out the original line and using a simpler wood styling to avoid broken links
// return `${baseStyle} bg-[#fcf9f6] before:absolute before:inset-0 before:bg-[] before:opacity-10 before:bg-cover before:rounded-xl before:z-0`;
//         return `${baseStyle} bg-[#fcf9f6] border border-[#d2b48c] shadow-lg shadow-[#d2b48c]/30`;       
//       case 'glass':
//         return `${baseStyle} bg-white/30 backdrop-blur-lg border border-white/40 shadow-xl`;
//       default:
//         // Clean, modern plastic/matte finish
//         return `${baseStyle} bg-white/95 border border-gray-100 shadow-md`;
//     }
//   };

//   // IMPROVED UI/UX: Updated Switch Styles
//   const getSwitchStyle = (material) => {
//     const baseMaterial = material.split('-')[0];

//     const baseStyle = 'relative p-2 rounded-xl transition-all duration-200 group flex flex-col justify-center cursor-pointer'; 
//     
//     switch (baseMaterial) {
//       case 'wood':
//         return `${baseStyle} bg-[#654321]/10 hover:bg-[#654321]/20 shadow-sm`;
//       case 'glass':
//         return `${baseStyle} bg-white/15 hover:bg-white/25 backdrop-blur-sm shadow-inner`;
//       default:
//         return `${baseStyle} bg-gray-100/90 hover:bg-gray-200/90 shadow-sm`;
//     }
//   };

//   const handleSensorTypeChange = (boardId, isSensor) => {
//   onBoardTypeChange(boardId, isSensor ? 'sensor' : 'none'); 
//  // Always update selected board and open popup if sensor
//   if (isSensor
//   ) {  
//     setSelectedSensorBoardId(boardId);
//     //setShowSensorPositionModal(true); // open popup for sensor (kept commented for now)
//   }
// };

// // IMPROVED UI/UX & FUNCTIONALITY: Sensor/Non-Sensor Toggle and Buttons
// const renderBoardTypeSelector = (board) => {
//   const isSensor = board.boardType === 'sensor';

//   const leftChoice = board.sensorPosition?.left;
//   const rightChoice = board.sensorPosition?.right;

//   const leftActive = leftChoice?.open && leftChoice?.ah;
//   const rightActive = rightChoice?.open && rightChoice?.ah;

//   return (
//     <div className="flex flex-col gap-2 mb-3">
//       {/* Sensor / Non‑Sensor toggle - Updated Styling */}
//       <div className="flex items-center gap-1 p-0.5 rounded-full bg-gray-200 text-xs">
//         <motion.label
//           onClick={() => {
//             onBoardTypeChange(board.id, 'sensor');
//             setSelectedSensorBoardId(board.id);
//           }}
//           className={`flex-1 px-3 py-1 text-center cursor-pointer rounded-full transition-colors font-medium ${
//             isSensor ? 'bg-blue-600 text-white shadow-md' : 'text-gray-600 hover:text-blue-600'
//           }`}
//         >
//           Sensor
//         </motion.label>
//         <motion.label
//          onClick={() => {
//          if (board.isDecorative) {
//          handleToggleDecorative(board.id);
//           }
//            onBoardTypeChange(board.id, 'none');
//            }}
//            className={`flex-1 px-3 py-1 text-center cursor-pointer rounded-full transition-colors font-medium ${
//            !isSensor ? 'bg-blue-600 text-white shadow-md' : 'text-gray-600 hover:text-blue-600'
//            }`}
//          >
//           Non‑Sensor
//         </motion.label>
//       </div>

//       {/* Left & Right Sensor buttons (if board is sensor type) - Updated Styling */}
//       {isSensor && (
//         <div className="flex items-center gap-2">
//           <button
//             onClick={() => {
//               setSelectedSensorBoardId(board.id);
//               setSensorEditingSide('left');
//               setShowSensorPositionModal(true);
//             }}
//             className={`flex-1 py-1.5 rounded-lg text-xs font-medium transition-colors border ${
//               leftActive 
//                 ? 'bg-green-500 text-white border-green-600 shadow-sm' 
//                 : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
//             }`}
//           >
//             Left Sensor
//           </button>
//           <button
//             onClick={() => {
//               setSelectedSensorBoardId(board.id);
//               setSensorEditingSide('right');
//               setShowSensorPositionModal(true);
//             }}
//             className={`flex-1 py-1.5 rounded-lg text-xs font-medium transition-colors border ${
//               rightActive 
//                 ? 'bg-green-500 text-white border-green-600 shadow-sm' 
//                 : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
//             }`}
//           >
//             Right Sensor
//           </button>
//         </div>
//       )}
//     </div>
//   );
// };


//   return (
//     <AnimatePresence>
//       <motion.div 
//        key="board-grid-1"
//        initial={{ opacity: 0 }}
//        animate={{ opacity: 1 }}
//        exit={{ opacity: 0 }}
//        className="flex flex-wrap gap-6">
//         {switchboards.map((board, index) => (
//           <motion.div
//             
//             key={board.id}
//             layout="position"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}  
//             exit={{ opacity: 0 }}
//             className={getBoardStyle(board.material, board.isDecorative)} // Use board.material
//             onMouseEnter={() => setHoveredBoard(board.id)}
//             onMouseLeave={() => setOpenBoardDropdown(null)} 
//             onClick={() => setOpenBoardDropdown(null)}
//           >
//             <div className="relative z-10 h-full flex flex-col p-4"> {/* Increased padding */}
//                 
//                 {/* Switchboard title, decorative checkbox, AND Close Button (UI FIX) */}
//               <div className="flex justify-between items-start mb-3"> 
//                 
//                 <div className='flex flex-col'>
//                   
// <input
//     type="text"
//     className="text-sm font-semibold text-gray-800 bg-transparent border-b border-gray-300 focus:outline-none          focus:border-blue-500 w-full mb-2"
//     
//     //  Controlled Value: Use local state (tempName) if editing, 
//     //  otherwise use the Redux state value.
//     value={
//         editingBoard === board.id 
//             ? tempName 
//             : (board.switchboardName && board.switchboardName.trim() !== ""
//                 ? board.switchboardName
//                 : `${isAttached ? "Attached" : "Main"} Board ${startIndex + index + 1}`)
//     }
//     
//     // Start editing (Focus): Set the local state to the current value.
//     onFocus={() => {
//         setEditingBoard(board.id);
//         // Load current Redux name/default name into local state
//         setTempName(board.switchboardName || `${isAttached ? "Attached" : "Main"} Board ${startIndex + index + 1}`);
//     }}
//     
//     // Handle typing (Local Update): Update tempName immediately (smooth typing).
//     onChange={(e) => setTempName(e.target.value)}
//     
//     // Finalize update (Dispatch Redux action) when focus is lost.
//     onBlur={() => {
//         if (editingBoard === board.id) {
//             // Trim whitespace and dispatch the action via the handler function
//             const finalName = tempName.trim() === "" ? tempName : tempName.trim();
//             finalizeNameUpdate(board.id, finalName);
//         }
//     }}
//     
//     //  Also finalize on Enter key.
//     onKeyDown={(e) => {
//         if (e.key === 'Enter') {
//             e.currentTarget.blur(); // This triggers onBlur, which calls finalizeNameUpdate
//         }
//     }}
// />

//                   <div className="flex items-center gap-3">
//                     <label className="flex items-center gap-1 cursor-pointer">
//                       <input
//                        type="checkbox"
//                        checked={board.isDecorative}
//                         onChange={() => {
//                         if (!board.isDecorative) {
//                          if (board.boardType === 'none') {
//                            onBoardTypeChange(board.id, 'sensor');
//                            }
//                            }
//                            handleToggleDecorative(board.id);
//                            }}
//                           className="form-checkbox h-3 w-3 text-amber-500 rounded transition-colors"
//                       />
//                       <span className="text-[10px] text-gray-600">Decorative</span>
//                     </label>
//                     
//                     {/* --- MATERIAL SELECTION DROPDOWN (Directly triggers Variant Modal) --- */}
//                     {onBoardMaterialChange && (
//                       <select
//                         // Value uses the base type, which is the only thing the dropdown should display
//                         value={board.material.split('-')[0]} 
//                         onChange={(e) => {
//                              e.stopPropagation();
//                              const baseType = e.target.value;
//                                    // We always open the variant modal for the selected base type
//                              setSelectedBoardForMaterial(board);
//                              setMaterialTypeSelected(baseType);
//                              setShowMaterialVariantModal(true);
//                         }}
//                         className="bg-gray-100 rounded px-2 py-0.5 text-xs text-gray-700 border-none"
//                       >
//                         {materialOptions.map(opt => (
//                             <option key={opt.value} value={opt.value}>
//                                 {opt.name}
//                             </option>
//                         ))}
//                       </select>
//                     )}
//                   </div>
//                 </div>


//                 {/* FIX: Move Close Button inside the header area */}
//                 <button
//                   onClick={() => onRemoveSwitchboard(board.id)}
//                   className="p-1 rounded-full bg-red-100 hover:bg-red-200 text-red-500 transition-colors self-start"
//                   title="Remove Switchboard"
//                 >
//                   <X size={12} />
//                 </button>
//               </div>

//                     
//               {/* Decorative elements when mode is enabled */}
//               {board.isDecorative && (
//                 <motion.div
//                   initial={{ opacity: 0 }}
//                   animate={{ opacity: 1 }} 
//                   className="absolute inset-0 pointer-events-none"
//                 >
//                   <div className="absolute top-0 left-0 w-12 h-12 bg-gradient-to-br from-amber-200 to-transparent opacity-40" />
//                   <div className="absolute top-0 right-0 w-12 h-12 bg-gradient-to-bl from-rose-200 to-transparent opacity-40" />
//                   <div className="absolute bottom-0 left-0 w-12 h-12 bg-gradient-to-tr from-amber-200 to-transparent opacity-40" />
//                   <div className="absolute bottom-0 right-0 w-12 h-12 bg-gradient-to-tl from-rose-200 to-transparent opacity-40" />
//                 </motion.div>
//               )}
//                {/* Board Type Selector */}
//               {renderBoardTypeSelector(board)}

//               {/* Primary Switch Buttons (IMPROVED UI) */}
//               <div className="relative">
//                 <div className="grid grid-cols-5 gap-2">
//                   {primarySwitchTypes.map(({ name, icon: Icon }) => (
//                     <button
//                       key={`${board.id}-${name}`}
//                       onClick={() => onAddSwitch(board.id, name)}
//                       className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors shadow-sm"
//                       title={`Add ${name} Switch`}
//                     >
//                       <Icon className="w-4 h-4 text-gray-700" />
//                     </button>
//                   ))}
//                 </div>
//               </div>
//             
//       {/* ADD MORE Button and Dropdown */}
//       <div className="relative mt-3">
//                 <button
//                   onClick={e => {
//                     e.stopPropagation();
//                     setOpenBoardDropdown(prev => (prev === board.id ? null : board.id));
//                     setSearchTerm('');
//                   }}
//                   className="px-3 py-1.5 w-full bg-blue-500 rounded-lg text-xs font-semibold text-white hover:bg-blue-600 shadow-md transition-colors"
//                 >
//       <Plus size={14} className="inline mr-1 -mt-0.5" /> ADD MORE SWITCHES
//        </button>


//                 <AnimatePresence>
//         {openBoardDropdown === board.id && (
//                     <motion.div
//                       key="add-more-dropdown"
//                       initial={{ opacity: 0, y: -10 }}
//                       animate={{ opacity: 1, y: 0 }}
//                       exit={{ opacity: 0, y: -10 }}
//                       transition={{ duration: 0.2 }}
//                       className="absolute left-0 mt-2 w-full bg-white text-black rounded-lg shadow-xl z-50 border border-gray-100"
//                       onClick={e => e.stopPropagation()}
//                     >
//                       {/* Search bar */}
//                       <div className="p-2 border-b border-gray-200">
//                         <input
//                           type="text"
//                           placeholder="Search"
//                           value={searchTerm}
//                           onChange={(e) => setSearchTerm(e.target.value)}
//                           className="w-full p-1 text-xs rounded border border-gray-300 focus:outline-none"
//                         />
//                       </div>
//                       {/* Scrollable list of filtered items */}
//                       <div className="max-h-48 overflow-y-auto">
//                         {filteredAdditionalItems.length === 0 ? (
//                           <div className="p-2 text-xs text-gray-600">
//                             No results
//                           </div>
//                         ) : (
//                           filteredAdditionalItems.map((item) => (
//                             <button
//                               key={item.name}
//                               
//                               onClick={e => {
//                                 e.stopPropagation();
//                                 onAddSwitch(board.id, item.name);
//                                 setOpenBoardDropdown(null); // close on select
//                                 setSearchTerm('');
//                               }}

//                               className="flex items-center gap-2 w-full p-2 hover:bg-blue-50 text-left text-xs"
//                             >
//                               <item.icon className="w-4 h-4 text-gray-700" />
//                               <span>{item.name}</span>
//                             </button>
//                           ))
//                         )}
//                       </div>
//                     </motion.div>
//                   )}
//                 </AnimatePresence>
//               </div>
//   {/* Switches Rendering (IMPROVED UI) */}
//               <div className="grid grid-cols-2 gap-2 mt-4 overflow-y-auto max-h-[120px] scrollbar-thin scrollbar-thumb-gray-400/50 scrollbar-track-transparent pr-1">
//                 {board.switches
//                 .filter(switch_ => switch_.type !== "N/A") // Only show selected switches in UI
//                 .map((switch_) => {
//                   
//                   const allSwitchTypes = [ 
//                     ...primarySwitchTypes,
//                     ...additionalSwitchItems
//                   ]; 
//                   const IconComponent = allSwitchTypes.find(t => t.name === switch_.type)?.icon || Lightbulb;
//                   return (
//                     <motion.div
//                       key={`${board.id}-${switch_.id}`}
//                       layout="position"
//                       initial={{ opacity: 0 }}
//                       animate={{ opacity: 1 }}
//                       exit={{ opacity: 0 }}
//                       className={getSwitchStyle(board.material)}
//                       onMouseDown={() => {
//                         const timer = setTimeout(() => handleLongPress(switch_, board.id), 600);
//                         longPressTimers.current[`${board.id}-${switch_.id}`] = timer;
//                       }}
//                       onMouseUp={() => clearTimeout(longPressTimers.current[`${board.id}-${switch_.id}`])}
//                       onMouseLeave={() => clearTimeout(longPressTimers.current[`${board.id}-${switch_.id}`])}
//                     >
//                       {/* Delete Button: Made smaller and fixed position */}
//                       <button
//                         onClick={() => onRemoveSwitch(board.id, switch_.id)}
//                         className="absolute -top-1 -right-1 p-0.5 rounded-full bg-red-500 text-white opacity-0 group-hover:opacity-100 transition-opacity z-20"
//                       >
//                         <Trash2 size={9} />
//                       </button>
//                       
//                       <div className="flex items-center gap-2 mb-1">
//                         <IconComponent className="w-4 h-4 text-gray-700" />
//                         <span className="text-xs font-medium text-gray-800 truncate">{switch_.type}</span>
//                       </div>

//                        {/* Rocker Toggle and Position Display */}
//                       <div className="flex justify-between items-center mt-1">
//                         <label className="flex items-center gap-1 cursor-pointer group/label">
//                           <input
//                             type="checkbox"
//                             checked={switch_.features?.rocker ?? false}
//                             onChange={() => onToggleRocker(board.id, switch_.id, switch_.features?.rocker??false)}
//                             className="form-checkbox h-3 w-3 text-blue-500 rounded transition-colors"
//                           />
//                           <span className="text-[10px] text-gray-500 group-hover/label:text-gray-700 transition-colors">Rocker</span>
//                         </label>
//                         
//                         <div className="text-[10px] text-blue-600 font-semibold">
//                           {typeof switch_.position === 'string'
//                             ? switch_.position
//                             : switch_.position
//                               ? `${switch_.position.left ?? ''} - ${switch_.position.right ?? ''}`
//                               : '-'}
//                         </div>
//                       </div>
//                     </motion.div>
//                   );
//                 })}


//               </div>
//           

//           </div>
//         </motion.div>
//       ))}
//     </motion.div>
//      
// {showModal && selectedSwitch && (
//     <motion.div
//       key="long-press-popup"
//       initial={{ opacity: 0, scale: 0.95 }}
//       animate={{ opacity: 1, scale: 1 }}
//       exit={{ opacity: 0, scale: 0.95 }}
//       transition={{ duration: 0.2 }}
//       className="fixed inset-0 flex items-center justify-center z-50 bg-black/30"
//     >
//       <LongPressPopup
//         rooms={rooms}
//         initialLeft={selectedSwitch?.switch.position?.left ?? 'Normal'}
//         initialRight={selectedSwitch?.switch.position?.right ?? null}
//         onSelect={handlePositionSelect}
//         onClose={() => setShowModal(false)}
//       />
//     </motion.div>
//   )}

//   {showSensorPositionModal && selectedSensorBoardId && sensorEditingSide && (
//     <motion.div
//       key="sensor-position-popup"
//       initial={{ opacity: 0, y: 20 }}
//       animate={{ opacity: 1, y: 0 }}
//       exit={{ opacity: 0, y: 20 }}
//       transition={{ duration: 0.2 }}
//       className="fixed inset-0 flex items-center justify-center z-50"
//     >
//       <SensorPositionPopup
//         side={sensorEditingSide}
//         initialOpen={
//           switchboards.find(b => b.id === selectedSensorBoardId)
//             ?.sensorPosition?.[sensorEditingSide]?.open ?? null
//         }
//         initialAh={
//           switchboards.find(b => b.id === selectedSensorBoardId)
//             ?.sensorPosition?.[sensorEditingSide]?.ah ?? null
//         }
//         initialCheckbox={
//       switchboards.find(b => b.id === selectedSensorBoardId)
//       ?.sensorPosition?.[sensorEditingSide]?.checkbox ?? 0
//       }
//         onSelect={(side, choice) =>
//           dispatch(updateSensorPosition({
//             location: roomName,
//             switchboardId: selectedSensorBoardId,
//             side,
//             choice,
//             isAttached,
//           }))
//         }
//         onClose={() => setShowSensorPositionModal(false)}
//       />
//     </motion.div>
//   )}


//     {/* --- RENDER MATERIAL VARIANT MODAL (STEP 2) --- */}
//     {showMaterialVariantModal && selectedBoardForMaterial && materialTypeSelected && (
//         <MaterialVariantModal
//             boardId={selectedBoardForMaterial.id}
//             materialType={materialTypeSelected}
//             // Pass the full existing material string as initialVariant to check for current variant
//             initialVariant={selectedBoardForMaterial.material} 
//             onSelect={handleMaterialVariantSelect} // Final selection handler
//             onClose={() => {
//                 setShowMaterialVariantModal(false);
//                 setSelectedBoardForMaterial(null);
//                 setMaterialTypeSelected(null);
//             }}
//         />
//     )}
//     {/* --- END RENDER MATERIAL MODALS --- */}
// </AnimatePresence>
//   );
// }
// export default SwitchboardList;






















// import React, { useState, useEffect, useRef  } from 'react';
// import { useSelector } from "react-redux";
// import { motion, AnimatePresence } from 'framer-motion';
// import { 
//   Lightbulb, Fan, Tv, DoorClosed, Power, Trash2, X, Plus, 
//   Wifi, Camera, Speaker, Thermometer, Lock, Phone, Check,
//   Smartphone, Mic, Radio, Printer, Monitor, Coffee,
//   Lamp, Wind, VideoIcon, Gamepad, Music, Bluetooth
// } from 'lucide-react';
// import { useDispatch } from 'react-redux';
// import { toggleDecorativeMode, updateSwitchboardName } from '../store/houseSlice';
// import { updateSwitchPosition,updateSensorPosition } from '../store/houseSlice';
// import { SensorPositionPopup } from './SensorPositionPopup';
// import { LongPressPopup } from "./ui/LongPressPopup"; 
// import aiomeLogoBoard11 from '../assets/Board1.png'
// import aiomeLogoBoard22 from '../assets/Board1.png'
// // --- CONSTANTS FOR MATERIAL SELECTION ---
// const PLASTIC_BG = aiomeLogoBoard11;
// const GLASS_BG = aiomeLogoBoard22;
// const materialOptions = [
//     { name: 'Plastic', value: 'plastic' },
//     { name: 'Wood', value: 'wood' },
//     { name: 'Glass', value: 'glass' },
// ];

// const getVariants = (materialType) => {
//     // Determine base color based on material type for visual differentiation
//     let baseColor;
//     switch(materialType) {
//         case 'plastic': baseColor = '4F46E5'; break;
//         case 'wood': baseColor = '964B00'; break;
//         case 'glass': baseColor = 'A8A8A8'; break;
//         default: baseColor = '333333';
//     }
//     
//     // Generate 3 distinct variants with dummy images
//     return [
//         // Using distinct placeholder patterns to simulate different finishes/variants
//         { name: `${materialType} 1`, value: `${materialType}-1`, imageUrl: `https://via.placeholder.com/100/${baseColor}/EEEEEE?text=${materialType.toUpperCase()}+V1` },
//         { name: `${materialType} 2`, value: `${materialType}-2`, imageUrl: `https://via.placeholder.com/100/AAAAAA/${baseColor}?text=${materialType.toUpperCase()}+V2` },
//         { name: `${materialType} 3`, value: `${materialType}-3`, imageUrl: `https://via.placeholder.com/100/${baseColor}/BBBBBB?text=${materialType.toUpperCase()}+V3` },
//     ];
// };
// // --- END CONSTANTS ---

// const textureOptions = [
//         { id: 'none', label: 'None', image: null },
//         { id: 'plastic', label: 'Plastic', image: PLASTIC_BG },
//         { id: 'glass', label: 'Glass', image: GLASS_BG }
//     ];
// // --- MATERIAL VARIANT MODAL COMPONENT (STEP 2: Select Variant) ---
// const MaterialVariantModal = ({ boardId, materialType, initialVariant, onSelect, onClose }) => {
//     const variants = getVariants(materialType);
//     
//     // Find the correct initial selection, falling back to the first variant if the current board material is the base type (e.g., "plastic")
//     const initialSelectedVariant = variants.find(v => v.value === initialVariant) ? initialVariant : variants[0].value;


//     const [selectedVariant, setSelectedVariant] = useState(initialSelectedVariant); 
//     const [fullViewImage, setFullViewImage] = useState(null);

//     const handleFinalSelect = () => {
//         if (selectedVariant) {
//       onSelect(boardId, selectedVariant);
//         }
//         onClose();
//     };
//     
//     // Function to handle image click for full view (Popup 3)
//     const handleImageClick = (option) => {
//         setFullViewImage(option);
//     }
//     
//     const ModalContent = (
//         <motion.div
//             initial={{ opacity: 0, scale: 0.9 }}
//             animate={{ opacity: 1, scale: 1 }}
//             exit={{ opacity: 0, scale: 0.9 }}
//             className="bg-white rounded-xl shadow-2xl p-6 w-[90%] max-w-2xl transform transition-all relative z-50"
//             onClick={(e) => e.stopPropagation()}
//         >
//             <h3 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">
//                  Select {materialType.charAt(0).toUpperCase() + materialType.slice(1)} Variant
//             </h3>
//             <button
//                 onClick={onClose}
//                 className="absolute top-3 right-3 p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors"
//             >
//                 <X size={18} />
//             </button>

//             {/* Variant Options Grid */}
//             <div className="flex justify-around gap-4 mb-6">
//                 {variants.map((option) => (
//                     // FIX: Ensure selection is triggered only by the main div click
//                     <div
//                         key={option.value}
//                         className={`flex flex-col items-center p-3 rounded-lg cursor-pointer transition-all border-2 
//                             ${selectedVariant === option.value 
//                                 ? 'border-blue-500 shadow-md bg-blue-50' 
//                                 : 'border-gray-200 hover:border-blue-300'
//                             }`}
//                         onClick={(e) => {
//                             e.stopPropagation(); 
//                             setSelectedVariant(option.value);
//                         }}
//                     >
//                         {/* Image Container - Click/Hover for full view */}
//                         <div 
//                             className="w-32 h-32 mb-2 relative overflow-hidden rounded-lg shadow-inner flex items-center justify-center bg-gray-100"
//                             // Added stopPropagation to prevent the parent div's onClick (selection logic) from triggering when viewing the image
//                             onClick={(e) => { e.stopPropagation(); handleImageClick(option); }} 
//                             onMouseEnter={() => setFullViewImage(option)}
//                             onMouseLeave={() => setFullViewImage(null)}
//                         >
//                             <img
//                                 src={option.imageUrl}
//                                 alt={option.name}
//                                 className="object-cover w-full h-full"
//                             />
//                             {selectedVariant === option.value && (
//                                 <div className="absolute inset-0 bg-blue-500/30 flex items-center justify-center">
//                                     <Check size={30} className="text-white bg-blue-600 rounded-full p-1" />
//                                 </div>
//                             )}
//                         </div>
//                         
//                         {/* Name */}
//                         <span className="text-sm font-semibold text-gray-700">
//                             {option.name}
//                         </span>
//                     </div>
//                 ))}
//             </div>

//             {/* Action Buttons */}
//             <div className="flex justify-end gap-3">
//                 <button
//                     onClick={onClose}
//                     className="px-4 py-2 text-sm font-medium rounded-lg text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors"
//                 >
//                     Cancel
//                 </button>
//                 <button
//                     onClick={handleFinalSelect}
//                     disabled={!selectedVariant}
//                     className={`px-4 py-2 text-sm font-medium rounded-lg text-white transition-colors ${
//                         selectedVariant 
//                             ? 'bg-blue-600 hover:bg-blue-700' 
//                             : 'bg-gray-400 cursor-not-allowed'
//                     }`}
//                 >
//                     Select ({variants.find(o => o.value === selectedVariant)?.name})
//                 </button>
//             </div>
//         </motion.div>
//     );

//     // Full Screen Image Modal (Popup 3)
//     const FullScreenModal = fullViewImage && (
//         <motion.div
//             key="full-screen-image-variant"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             className="fixed inset-0 bg-black/70 flex flex-col items-center justify-center p-4 z-[60]"
//             onClick={() => setFullViewImage(null)}
//         >
//             <div className="relative max-w-4xl max-h-[90%] bg-white rounded-lg shadow-2xl p-2">
//                 <img
//                     src={fullViewImage.imageUrl.replace('100', '600')} // Use a larger dummy image for full view
//                     alt={fullViewImage.name}
//                     className="max-h-[80vh] w-auto object-contain rounded-lg"
//                 />
//                 <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-black/60 text-white text-xl font-bold py-1 px-4 rounded-full">
//                     {fullViewImage.name}
//                 </div>
//             </div>
//         </motion.div>
//     );

//     return (
//         <AnimatePresence>
//             <div 
//                 className="fixed inset-0 flex items-center justify-center z-50 bg-black/50"
//                 onClick={onClose} 
//             >
//                 {ModalContent}
//             </div>
//             {FullScreenModal}
//         </AnimatePresence>
//     );
// };
// // --- END MATERIAL VARIANT MODAL COMPONENT ---


// const SwitchboardList = ({
//   switchboards,
//   material,
//   onAddSwitch,
//   onRemoveSwitch,
//   onRemoveSwitchboard, 
//   onToggleRocker,
//   onBoardTypeChange,
//   onBoardMaterialChange, 
//   startIndex,
//   roomName, 
//   isAttached = false
// }) => {
//   const [sensorEditingSide, setSensorEditingSide] = useState(null);
//   // --- NEW LOCAL STATE FOR INPUT CONTROL
// const [editingBoard, setEditingBoard] = useState(null);
//   const [tempName, setTempName] = useState('');

//   // const currentRoom = useSelector((state) => state.house.currentRoom); // Not used
//   const [hoveredBoard, setHoveredBoard] = useState(null);
//   // const [showMoreOptions, setShowMoreOptions] = useState(null); // Not used
//   const [openBoardDropdown, setOpenBoardDropdown] = useState(null);
//   const [searchTerm,         setSearchTerm]       = useState('');
//   const [showModal, setShowModal] = useState(false);
//   const [selectedSwitch, setSelectedSwitch] = useState(null);
//   const [showSensorPositionModal, setShowSensorPositionModal] = useState(false);
//   const [selectedSensorBoardId, setSelectedSensorBoardId] = useState(null);
//   const [selectedOpenValue, setSelectedOpenValue] = useState(''); 
//   const [selectedAhValue,   setSelectedAhValue]   = useState('');
//   // const [selectedSensorSide, setSelectedSensorSide] = useState({}); // Not used below
//   const longPressTimers = useRef({});
//   const [selectedSwitchPosition, setSelectedSwitchPosition] = useState(null);
//   const buttonRef = useRef(null);
//   const dropdownRef = useRef(null);
//   
// // --- UPDATED STATE FOR MATERIAL MODAL (Removed Step 1 Modal) ---
// const [showMaterialVariantModal, setShowMaterialVariantModal] = useState(false); // Step 2: Select Variant
// const [selectedBoardForMaterial, setSelectedBoardForMaterial] = useState(null); 
// const [materialTypeSelected, setMaterialTypeSelected] = useState(null); // Stores 'plastic', 'wood', or 'glass'
// // --- END NEW STATE ---
//    
//   const dispatch = useDispatch();
//   const rooms = useSelector((state) =>
//     state.house.flatData.map((room) => room.location)
//   );

// // --- NEW HANDLER FUNCTION ---
//   const finalizeNameUpdate = (boardId, finalName) => {
//       // Use the dispatch action imported from Redux
//       dispatch(updateSwitchboardName({
//           location: roomName,
//           switchboardId: boardId,
//           name: finalName,
//           isAttached
//       }));
//       setEditingBoard(null); // Clear editing state
//   };
//   
//   // Click outside to close dropdown (retained fix)
//    useEffect(() => {
//     function handleClickOutside(event) {
//       if (openBoardDropdown && dropdownRef.current && buttonRef.current) {
//         const target = event.target;
//         if (
//           !dropdownRef.current.contains(target) &&
//           !buttonRef.current.contains(target)
//         ) {
//           setOpenBoardDropdown(null);
//         }
//       }
//     }
//     document.addEventListener('mousedown', handleClickOutside);
//     return () => document.removeEventListener('mousedown', handleClickOutside);
//   }, [openBoardDropdown]);


// // Helper function to handle the final selection (Step 2)
// const handleMaterialVariantSelect = (boardId, newMaterialVariant) => {
//     // This is the final selection, update the Redux state
//     onBoardMaterialChange(boardId, newMaterialVariant);
//     
//     // Reset modal states
//     setShowMaterialVariantModal(false);
//     setSelectedBoardForMaterial(null);
//     setMaterialTypeSelected(null);
// };


// // Early return if no boards
// if (!Array.isArray(switchboards) || switchboards.length === 0) {
//       return <div style={{ color: 'white' }}>No switchboards available.</div>;
//     }
//   
//     
//   const primarySwitchTypes = [
//     { name: 'Light', icon: Lightbulb },
//     { name: 'Fan', icon: Fan },
//     { name: 'TV', icon: Tv },
//     { name: 'Door', icon: DoorClosed },
//     { name: 'Socket', icon: Power },
//   ];

//   const additionalSwitchItems= [
//     { name: 'Speaker', icon: Speaker },
//     { name: 'TV Box', icon: Tv },
//     { name: 'Gaming', icon: Gamepad },
//     { name: 'Projector', icon: VideoIcon },
//     { name: 'Music', icon: Music },
//     { name: 'Radio', icon: Radio },
//     { name: 'Camera', icon: Camera },
//     { name: 'Security', icon: Lock },
//     { name: 'Intercom', icon: Phone },
//     { name: 'Monitor', icon: Monitor },
//     { name: 'WiFi', icon: Wifi },
//     { name: 'Bluetooth', icon: Bluetooth },
//     { name: 'Smart Phone', icon: Smartphone },
//     { name: 'Microphone', icon: Mic },
//     { name: 'Printer', icon: Printer },
//     { name: 'Temperature', icon: Thermometer },
//     { name: 'Coffee Maker', icon: Coffee },
//     { name: 'Table Lamp', icon: Lamp },
//     { name: 'Ventilation', icon: Wind },
//   ];

//   
//   // Filter the additional items based on the search term (case-insensitive)
//   const filteredAdditionalItems = additionalSwitchItems.filter(item =>
//     item.name.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   const handleLongPress = (sw, sbId) => {
//   setSelectedSwitch({ switch: sw, switchboardId: sbId });

//   //  If position is saved on the switch, retrieve it
//   const previousLeft = sw.position?.left || 'Normal';
//   const previousRight = sw.position?.right || null;

//   // Store for passing into LongPressPopup
//   setSelectedSwitchPosition({
//     left: previousLeft,
//     right: previousRight,
//   });

//   setShowModal(true);
// };


//     const handlePositionSelect = (value) => {
//     if (selectedSwitch) {
//       dispatch(updateSwitchPosition({
//         switchId: selectedSwitch.switch.id,
//         switchboardId: selectedSwitch.switchboardId,
//         location: roomName,
//         position:{
//         left: value.left,
//         right: value.right,
//         },
//         isAttached,
//       }));
//     }
//     setShowModal(false);
//   };
// const handleSensorPositionSelect = () => {
//     if (!selectedSensorBoardId || !sensorEditingSide) return;

//     // at least one side must be chosen:
//     if (!selectedOpenValue && !selectedAhValue) return;

//    dispatch(updateSensorPosition({
//      location:      roomName,
//      switchboardId: selectedSensorBoardId,
//      side:          sensorEditingSide,    // 'left' or 'right'
//      choice: {
//        open: selectedOpenValue,
//        ah:   selectedAhValue,
//      },
//      isAttached,
//    }));

//    setShowSensorPositionModal(false);
//  };
//   const handleToggleDecorative = (boardId) => {
//     dispatch(toggleDecorativeMode({ location: roomName, switchboardId: boardId, isAttached }));
//   };

//   // IMPROVED UI/UX: Updated Board Styles
//   const getBoardStyle = (material, isDecorative) => {
//     // Extract base material type (e.g., 'plastic' from 'plastic-1')
//     const baseMaterial = material.split('-')[0];
//     
//     // Increased height, cleaner shadow, and fixed size
//     const baseStyle = 'relative rounded-xl shadow-lg transition-all duration-300 w-[320px] h-[350px] overflow-hidden'; 

//     if (isDecorative) {
//       return `${baseStyle} bg-gradient-to-br from-amber-50 to-rose-50 border-2 border-amber-300 shadow-[0_0_20px_rgba(251,191,36,0.5)]`;
//     }
//     
//     switch (baseMaterial) {
//       case 'wood':
// //         return `${baseStyle} bg-[#fcf9f6] before:absolute before:inset-0 before:bg-[url('https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&q=80&w=1000')] before:opacity-10 before:bg-cover before:rounded-xl before:z-0`;
// return `${baseStyle} bg-[#fcf9f6] before:absolute before:inset-0 before:bg-[] before:opacity-10 before:bg-cover before:rounded-xl before:z-0`;
//         return `${baseStyle} bg-[#fcf9f6] border border-[#d2b48c] shadow-lg shadow-[#d2b48c]/30`;       
//       case 'glass':
//         return `${baseStyle} bg-white/30 backdrop-blur-lg border border-white/40 shadow-xl`;
//       default:
//         // Clean, modern plastic/matte finish
//         return `${baseStyle} bg-white/95 border border-gray-100 shadow-md`;
//     }
//   };

//   // IMPROVED UI/UX: Updated Switch Styles
//   const getSwitchStyle = (material) => {
//     const baseMaterial = material.split('-')[0];

//     const baseStyle = 'relative p-2 rounded-xl transition-all duration-200 group flex flex-col justify-center cursor-pointer'; 
//     
//     switch (baseMaterial) {
//       case 'wood':
//         return `${baseStyle} bg-[#654321]/10 hover:bg-[#654321]/20 shadow-sm`;
//       case 'glass':
//         return `${baseStyle} bg-white/15 hover:bg-white/25 backdrop-blur-sm shadow-inner`;
//       default:
//         return `${baseStyle} bg-gray-100/90 hover:bg-gray-200/90 shadow-sm`;
//     }
//   };

//   const handleSensorTypeChange = (boardId, isSensor) => {
//   onBoardTypeChange(boardId, isSensor ? 'sensor' : 'none'); 
//  // Always update selected board and open popup if sensor
//   if (isSensor
//   ) {  
//     setSelectedSensorBoardId(boardId);
//     //setShowSensorPositionModal(true); // open popup for sensor (kept commented for now)
//   }
// };

// // IMPROVED UI/UX & FUNCTIONALITY: Sensor/Non-Sensor Toggle and Buttons
// const renderBoardTypeSelector = (board) => {
//   const isSensor = board.boardType === 'sensor';

//   const leftChoice = board.sensorPosition?.left;
//   const rightChoice = board.sensorPosition?.right;

//   const leftActive = leftChoice?.open && leftChoice?.ah;
//   const rightActive = rightChoice?.open && rightChoice?.ah;

//   return (
//     <div className="flex flex-col gap-2 mb-3">
//       {/* Sensor / Non‑Sensor toggle - Updated Styling */}
//       <div className="flex items-center gap-1 p-0.5 rounded-full bg-gray-200 text-xs">
//         <motion.label
//           onClick={() => {
//             onBoardTypeChange(board.id, 'sensor');
//             setSelectedSensorBoardId(board.id);
//           }}
//           className={`flex-1 px-3 py-1 text-center cursor-pointer rounded-full transition-colors font-medium ${
//             isSensor ? 'bg-blue-600 text-white shadow-md' : 'text-gray-600 hover:text-blue-600'
//           }`}
//         >
//           Sensor
//         </motion.label>
//         <motion.label
//          onClick={() => {
//          if (board.isDecorative) {
//          handleToggleDecorative(board.id);
//           }
//            onBoardTypeChange(board.id, 'none');
//            }}
//            className={`flex-1 px-3 py-1 text-center cursor-pointer rounded-full transition-colors font-medium ${
//            !isSensor ? 'bg-blue-600 text-white shadow-md' : 'text-gray-600 hover:text-blue-600'
//            }`}
//          >
//           Non‑Sensor
//         </motion.label>
//       </div>

//       {/* Left & Right Sensor buttons (if board is sensor type) - Updated Styling */}
//       {isSensor && (
//         <div className="flex items-center gap-2">
//           <button
//             onClick={() => {
//               setSelectedSensorBoardId(board.id);
//               setSensorEditingSide('left');
//               setShowSensorPositionModal(true);
//             }}
//             className={`flex-1 py-1.5 rounded-lg text-xs font-medium transition-colors border ${
//               leftActive 
//                 ? 'bg-green-500 text-white border-green-600 shadow-sm' 
//                 : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
//             }`}
//           >
//             Left Sensor
//           </button>
//           <button
//             onClick={() => {
//               setSelectedSensorBoardId(board.id);
//               setSensorEditingSide('right');
//               setShowSensorPositionModal(true);
//             }}
//             className={`flex-1 py-1.5 rounded-lg text-xs font-medium transition-colors border ${
//               rightActive 
//                 ? 'bg-green-500 text-white border-green-600 shadow-sm' 
//                 : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
//             }`}
//           >
//             Right Sensor
//           </button>
//         </div>
//       )}
//     </div>
//   );
// };


//   return (
//     <AnimatePresence>
//       <motion.div 
//        key="board-grid-1"
//        initial={{ opacity: 0 }}
//        animate={{ opacity: 1 }}
//        exit={{ opacity: 0 }}
//        className="flex flex-wrap gap-6">
//         {switchboards.map((board, index) => (
//           <motion.div
//             
//             key={board.id}
//             layout="position"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}  
//             exit={{ opacity: 0 }}
//             className={getBoardStyle(board.material, board.isDecorative)} // Use board.material
//             onMouseEnter={() => setHoveredBoard(board.id)}
//             onMouseLeave={() => setOpenBoardDropdown(null)} 
//             onClick={() => setOpenBoardDropdown(null)}
//           >
//             <div className="relative z-10 h-full flex flex-col p-4"> {/* Increased padding */}
//                 
//                 {/* Switchboard title, decorative checkbox, AND Close Button (UI FIX) */}
//               <div className="flex justify-between items-start mb-3"> 
//                 
//                 <div className='flex flex-col'>
//                   
// <input
//     type="text"
//     className="text-sm font-semibold text-gray-800 bg-transparent border-b border-gray-300 focus:outline-none          focus:border-blue-500 w-full mb-2"
//     
//     //  Controlled Value: Use local state (tempName) if editing, 
//     //  otherwise use the Redux state value.
//     value={
//         editingBoard === board.id 
//             ? tempName 
//             : (board.switchboardName && board.switchboardName.trim() !== ""
//                 ? board.switchboardName
//                 : `${isAttached ? "Attached" : "Main"} Board ${startIndex + index + 1}`)
//     }
//     
//     // Start editing (Focus): Set the local state to the current value.
//     onFocus={() => {
//         setEditingBoard(board.id);
//         // Load current Redux name/default name into local state
//         setTempName(board.switchboardName || `${isAttached ? "Attached" : "Main"} Board ${startIndex + index + 1}`);
//     }}
//     
//     // Handle typing (Local Update): Update tempName immediately (smooth typing).
//     onChange={(e) => setTempName(e.target.value)}
//     
//     // Finalize update (Dispatch Redux action) when focus is lost.
//     onBlur={() => {
//         if (editingBoard === board.id) {
//             // Trim whitespace and dispatch the action via the handler function
//             const finalName = tempName.trim() === "" ? tempName : tempName.trim();
//             finalizeNameUpdate(board.id, finalName);
//         }
//     }}
//     
//     //  Also finalize on Enter key.
//     onKeyDown={(e) => {
//         if (e.key === 'Enter') {
//             e.currentTarget.blur(); // This triggers onBlur, which calls finalizeNameUpdate
//         }
//     }}
// />

//                   <div className="flex items-center gap-3">
//                     <label className="flex items-center gap-1 cursor-pointer">
//                       <input
//                        type="checkbox"
//                        checked={board.isDecorative}
//                         onChange={() => {
//                         if (!board.isDecorative) {
//                          if (board.boardType === 'none') {
//                            onBoardTypeChange(board.id, 'sensor');
//                            }
//                            }
//                            handleToggleDecorative(board.id);
//                            }}
//                           className="form-checkbox h-3 w-3 text-amber-500 rounded transition-colors"
//                       />
//                       <span className="text-[10px] text-gray-600">Decorative</span>
//                     </label>
//                     
//                     {/* --- MATERIAL SELECTION DROPDOWN (Directly triggers Variant Modal) --- */}
//                     {onBoardMaterialChange && (
//                       <select
//                         // Value uses the base type, which is the only thing the dropdown should display
//                         value={board.material.split('-')[0]} 
//                         onChange={(e) => {
//                              e.stopPropagation();
//                              const baseType = e.target.value;
//                                    // We always open the variant modal for the selected base type
//                              setSelectedBoardForMaterial(board);
//                              setMaterialTypeSelected(baseType);
//                              setShowMaterialVariantModal(true);
//                         }}
//                         className="bg-gray-100 rounded px-2 py-0.5 text-xs text-gray-700 border-none"
//                       >
//                         {materialOptions.map(opt => (
//                             <option key={opt.value} value={opt.value}>
//                                 {opt.name}
//                             </option>
//                         ))}
//                       </select>
//                     )}
//                   </div>
//                 </div>


//                 {/* FIX: Move Close Button inside the header area */}
//                 <button
//                   onClick={() => onRemoveSwitchboard(board.id)}
//                   className="p-1 rounded-full bg-red-100 hover:bg-red-200 text-red-500 transition-colors self-start"
//                   title="Remove Switchboard"
//                 >
//                   <X size={12} />
//                 </button>
//               </div>

//                     
//               {/* Decorative elements when mode is enabled */}
//               {board.isDecorative && (
//                 <motion.div
//                   initial={{ opacity: 0 }}
//                   animate={{ opacity: 1 }} 
//                   className="absolute inset-0 pointer-events-none"
//                 >
//                   <div className="absolute top-0 left-0 w-12 h-12 bg-gradient-to-br from-amber-200 to-transparent opacity-40" />
//                   <div className="absolute top-0 right-0 w-12 h-12 bg-gradient-to-bl from-rose-200 to-transparent opacity-40" />
//                   <div className="absolute bottom-0 left-0 w-12 h-12 bg-gradient-to-tr from-amber-200 to-transparent opacity-40" />
//                   <div className="absolute bottom-0 right-0 w-12 h-12 bg-gradient-to-tl from-rose-200 to-transparent opacity-40" />
//                 </motion.div>
//               )}
//                {/* Board Type Selector */}
//               {renderBoardTypeSelector(board)}

//               {/* Primary Switch Buttons (IMPROVED UI) */}
//               <div className="relative">
//                 <div className="grid grid-cols-5 gap-2">
//                   {primarySwitchTypes.map(({ name, icon: Icon }) => (
//                     <button
//                       key={`${board.id}-${name}`}
//                       onClick={() => onAddSwitch(board.id, name)}
//                       className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors shadow-sm"
//                       title={`Add ${name} Switch`}
//                     >
//                       <Icon className="w-4 h-4 text-gray-700" />
//                     </button>
//                   ))}
//                 </div>
//               </div>
//             
//       {/* ADD MORE Button and Dropdown */}
//       <div className="relative mt-3">
//                 <button
//                   onClick={e => {
//                     e.stopPropagation();
//                     setOpenBoardDropdown(prev => (prev === board.id ? null : board.id));
//                     setSearchTerm('');
//                   }}
//                   className="px-3 py-1.5 w-full bg-blue-500 rounded-lg text-xs font-semibold text-white hover:bg-blue-600 shadow-md transition-colors"
//                 >
//       <Plus size={14} className="inline mr-1 -mt-0.5" /> ADD MORE SWITCHES
//        </button>


//                 <AnimatePresence>
//         {openBoardDropdown === board.id && (
//                     <motion.div
//                       key="add-more-dropdown"
//                       initial={{ opacity: 0, y: -10 }}
//                       animate={{ opacity: 1, y: 0 }}
//                       exit={{ opacity: 0, y: -10 }}
//                       transition={{ duration: 0.2 }}
//                       className="absolute left-0 mt-2 w-full bg-white text-black rounded-lg shadow-xl z-50 border border-gray-100"
//                       onClick={e => e.stopPropagation()}
//                     >
//                       {/* Search bar */}
//                       <div className="p-2 border-b border-gray-200">
//                         <input
//                           type="text"
//                           placeholder="Search"
//                           value={searchTerm}
//                           onChange={(e) => setSearchTerm(e.target.value)}
//                           className="w-full p-1 text-xs rounded border border-gray-300 focus:outline-none"
//                         />
//                       </div>
//                       {/* Scrollable list of filtered items */}
//                       <div className="max-h-48 overflow-y-auto">
//                         {filteredAdditionalItems.length === 0 ? (
//                           <div className="p-2 text-xs text-gray-600">
//                             No results
//                           </div>
//                         ) : (
//                           filteredAdditionalItems.map((item) => (
//                             <button
//                               key={item.name}
//                               
//                               onClick={e => {
//                                 e.stopPropagation();
//                                 onAddSwitch(board.id, item.name);
//                                 setOpenBoardDropdown(null); // close on select
//                                 setSearchTerm('');
//                               }}

//                               className="flex items-center gap-2 w-full p-2 hover:bg-blue-50 text-left text-xs"
//                             >
//                               <item.icon className="w-4 h-4 text-gray-700" />
//                               <span>{item.name}</span>
//                             </button>
//                           ))
//                         )}
//                       </div>
//                     </motion.div>
//                   )}
//                 </AnimatePresence>
//               </div>
//   {/* Switches Rendering (IMPROVED UI) */}
//               <div className="grid grid-cols-2 gap-2 mt-4 overflow-y-auto max-h-[120px] scrollbar-thin scrollbar-thumb-gray-400/50 scrollbar-track-transparent pr-1">
//                 {board.switches
//                 .filter(switch_ => switch_.type !== "N/A") // Only show selected switches in UI
//                 .map((switch_) => {
//                   
//                   const allSwitchTypes = [ 
//                     ...primarySwitchTypes,
//                     ...additionalSwitchItems
//                   ]; 
//                   const IconComponent = allSwitchTypes.find(t => t.name === switch_.type)?.icon || Lightbulb;
//                   return (
//                     <motion.div
//                       key={`${board.id}-${switch_.id}`}
//                       layout="position"
//                       initial={{ opacity: 0 }}
//                       animate={{ opacity: 1 }}
//                       exit={{ opacity: 0 }}
//                       className={getSwitchStyle(board.material)}
//                       onMouseDown={() => {
//                         const timer = setTimeout(() => handleLongPress(switch_, board.id), 600);
//                         longPressTimers.current[`${board.id}-${switch_.id}`] = timer;
//                       }}
//                       onMouseUp={() => clearTimeout(longPressTimers.current[`${board.id}-${switch_.id}`])}
//                       onMouseLeave={() => clearTimeout(longPressTimers.current[`${board.id}-${switch_.id}`])}
//                     >
//                       {/* Delete Button: Made smaller and fixed position */}
//                       <button
//                         onClick={() => onRemoveSwitch(board.id, switch_.id)}
//                         className="absolute -top-1 -right-1 p-0.5 rounded-full bg-red-500 text-white opacity-0 group-hover:opacity-100 transition-opacity z-20"
//                       >
//                         <Trash2 size={9} />
//                       </button>
//                       
//                       <div className="flex items-center gap-2 mb-1">
//                         <IconComponent className="w-4 h-4 text-gray-700" />
//                         <span className="text-xs font-medium text-gray-800 truncate">{switch_.type}</span>
//                       </div>

//                        {/* Rocker Toggle and Position Display */}
//                       <div className="flex justify-between items-center mt-1">
//                         <label className="flex items-center gap-1 cursor-pointer group/label">
//                           <input
//                             type="checkbox"
//                             checked={switch_.features?.rocker ?? false}
//                             onChange={() => onToggleRocker(board.id, switch_.id, switch_.features?.rocker??false)}
//                             className="form-checkbox h-3 w-3 text-blue-500 rounded transition-colors"
//                           />
//                           <span className="text-[10px] text-gray-500 group-hover/label:text-gray-700 transition-colors">Rocker</span>
//                         </label>
//                         
//                         <div className="text-[10px] text-blue-600 font-semibold">
//                           {typeof switch_.position === 'string'
//                             ? switch_.position
//                             : switch_.position
//                               ? `${switch_.position.left ?? ''} - ${switch_.position.right ?? ''}`
//                               : '-'}
//                         </div>
//                       </div>
//                     </motion.div>
//                   );
//                 })}


//               </div>
//           

//           </div>
//         </motion.div>
//       ))}
//     </motion.div>
//      
// {showModal && selectedSwitch && (
//     <motion.div
//       key="long-press-popup"
//       initial={{ opacity: 0, scale: 0.95 }}
//       animate={{ opacity: 1, scale: 1 }}
//       exit={{ opacity: 0, scale: 0.95 }}
//       transition={{ duration: 0.2 }}
//       className="fixed inset-0 flex items-center justify-center z-50 bg-black/30"
//     >
//       <LongPressPopup
//         rooms={rooms}
//         initialLeft={selectedSwitch?.switch.position?.left ?? 'Normal'}
//         initialRight={selectedSwitch?.switch.position?.right ?? null}
//         onSelect={handlePositionSelect}
//         onClose={() => setShowModal(false)}
//       />
//     </motion.div>
//   )}

//   {showSensorPositionModal && selectedSensorBoardId && sensorEditingSide && (
//     <motion.div
//       key="sensor-position-popup"
//       initial={{ opacity: 0, y: 20 }}
//       animate={{ opacity: 1, y: 0 }}
//       exit={{ opacity: 0, y: 20 }}
//       transition={{ duration: 0.2 }}
//       className="fixed inset-0 flex items-center justify-center z-50"
//     >
//       <SensorPositionPopup
//         side={sensorEditingSide}
//         initialOpen={
//           switchboards.find(b => b.id === selectedSensorBoardId)
//             ?.sensorPosition?.[sensorEditingSide]?.open ?? null
//         }
//         initialAh={
//           switchboards.find(b => b.id === selectedSensorBoardId)
//             ?.sensorPosition?.[sensorEditingSide]?.ah ?? null
//         }
//         initialCheckbox={
//       switchboards.find(b => b.id === selectedSensorBoardId)
//       ?.sensorPosition?.[sensorEditingSide]?.checkbox ?? 0
//       }
//         onSelect={(side, choice) =>
//           dispatch(updateSensorPosition({
//             location: roomName,
//             switchboardId: selectedSensorBoardId,
//             side,
//             choice,
//             isAttached,
//           }))
//         }
//         onClose={() => setShowSensorPositionModal(false)}
//       />
//     </motion.div>
//   )}


//     {/* --- RENDER MATERIAL VARIANT MODAL (STEP 2) --- */}
//     {showMaterialVariantModal && selectedBoardForMaterial && materialTypeSelected && (
//         <MaterialVariantModal
//             boardId={selectedBoardForMaterial.id}
//             materialType={materialTypeSelected}
//             // Pass the full existing material string as initialVariant to check for current variant
//             initialVariant={selectedBoardForMaterial.material} 
//             onSelect={handleMaterialVariantSelect} // Final selection handler
//             onClose={() => {
//                 setShowMaterialVariantModal(false);
//                 setSelectedBoardForMaterial(null);
//                 setMaterialTypeSelected(null);
//             }}
//         />
//     )}
//     {/* --- END RENDER MATERIAL MODALS --- */}
// </AnimatePresence>
//   );
// }
// export default SwitchboardList;







// import React, { useState,useEffect, useRef  } from 'react';
// import { useSelector } from "react-redux";
// import { motion, AnimatePresence } from 'framer-motion';
// import { 
//   Lightbulb, Fan, Tv, DoorClosed, Power, Trash2, X, Plus, 
//   Wifi, Camera, Speaker, Thermometer, Lock, Phone,
//   Smartphone, Mic, Radio, Printer, Monitor, Coffee,
//   Lamp, Wind, VideoIcon, Gamepad, Music, Bluetooth
// } from 'lucide-react';
// import { useDispatch } from 'react-redux';
// import { toggleDecorativeMode } from '../store/houseSlice';
// import { updateSwitchPosition,updateSensorPosition } from '../store/houseSlice';
// import { SensorPositionPopup } from './SensorPositionPopup';
// import { LongPressPopup } from "./ui/LongPressPopup"; // Assuming this is defined

// const SwitchboardList = ({
//   switchboards,
//   material,
//   onAddSwitch,
//   onRemoveSwitch,
//   onRemoveSwitchboard, 
//   onToggleRocker,
//   onBoardTypeChange,
//   onBoardMaterialChange, 
//   startIndex,
//   roomName, 
//   isAttached = false
// }) => {
//   const [sensorEditingSide, setSensorEditingSide] = useState(null);
//   // --- NEW LOCAL STATE FOR INPUT CONTROL
// const [editingBoard, setEditingBoard] = useState(null);
//   const [tempName, setTempName] = useState('');

//   // const currentRoom = useSelector((state) => state.house.currentRoom); // Not used
//   const [hoveredBoard, setHoveredBoard] = useState(null);
//   // const [showMoreOptions, setShowMoreOptions] = useState(null); // Not used
//   const [openBoardDropdown, setOpenBoardDropdown] = useState(null);
//   const [searchTerm,         setSearchTerm]       = useState('');
//   const [showModal, setShowModal] = useState(false);
//   const [selectedSwitch, setSelectedSwitch] = useState(null);
//   const [showSensorPositionModal, setShowSensorPositionModal] = useState(false);
//   const [selectedSensorBoardId, setSelectedSensorBoardId] = useState(null);
//   const [selectedOpenValue, setSelectedOpenValue] = useState(''); 
//   const [selectedAhValue,   setSelectedAhValue]   = useState('');
//   // const [selectedSensorSide, setSelectedSensorSide] = useState({}); // Not used below
//   const longPressTimers = useRef({});
//   const [selectedSwitchPosition, setSelectedSwitchPosition] = useState(null);
//   const buttonRef = useRef(null);
//   const dropdownRef = useRef(null);
//  
//    
//   const dispatch = useDispatch();
//   const rooms = useSelector((state) =>
//     state.house.flatData.map((room) => room.location)
//   );

// // --- NEW HANDLER FUNCTION ---
//   const finalizeNameUpdate = (boardId, finalName) => {
//       // Use the dispatch action imported from Redux
//       dispatch(updateSwitchboardName({
//           location: roomName,
//           switchboardId: boardId,
//           name: finalName,
//           isAttached
//       }));
//       setEditingBoard(null); // Clear editing state
//   };
  
//   // Click outside to close dropdown (retained fix)
//    useEffect(() => {
//     function handleClickOutside(event) {
//       if (openBoardDropdown && dropdownRef.current && buttonRef.current) {
//         const target = event.target;
//         if (
//           !dropdownRef.current.contains(target) &&
//           !buttonRef.current.contains(target)
//         ) {
//           setOpenBoardDropdown(null);
//         }
//       }
//     }
//     document.addEventListener('mousedown', handleClickOutside);
//     return () => document.removeEventListener('mousedown', handleClickOutside);
//   }, [openBoardDropdown]);


//  
// // Early return if no boards
// if (!Array.isArray(switchboards) || switchboards.length === 0) {
//       return <div style={{ color: 'white' }}>No switchboards available.</div>;
//     }
//   
//     
//   const primarySwitchTypes = [
//     { name: 'Light', icon: Lightbulb },
//     { name: 'Fan', icon: Fan },
//     { name: 'TV', icon: Tv },
//     { name: 'Door', icon: DoorClosed },
//     { name: 'Socket', icon: Power },
//   ];

//   const additionalSwitchItems= [
//     { name: 'Speaker', icon: Speaker },
//     { name: 'TV Box', icon: Tv },
//     { name: 'Gaming', icon: Gamepad },
//     { name: 'Projector', icon: VideoIcon },
//     { name: 'Music', icon: Music },
//     { name: 'Radio', icon: Radio },
//     { name: 'Camera', icon: Camera },
//     { name: 'Security', icon: Lock },
//     { name: 'Intercom', icon: Phone },
//     { name: 'Monitor', icon: Monitor },
//     { name: 'WiFi', icon: Wifi },
//     { name: 'Bluetooth', icon: Bluetooth },
//     { name: 'Smart Phone', icon: Smartphone },
//     { name: 'Microphone', icon: Mic },
//     { name: 'Printer', icon: Printer },
//     { name: 'Temperature', icon: Thermometer },
//     { name: 'Coffee Maker', icon: Coffee },
//     { name: 'Table Lamp', icon: Lamp },
//     { name: 'Ventilation', icon: Wind },
//   ];

//   
//   // Filter the additional items based on the search term (case-insensitive)
//   const filteredAdditionalItems = additionalSwitchItems.filter(item =>
//     item.name.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   const handleLongPress = (sw, sbId) => {
//   setSelectedSwitch({ switch: sw, switchboardId: sbId });

//   //  If position is saved on the switch, retrieve it
//   const previousLeft = sw.position?.left || 'Normal';
//   const previousRight = sw.position?.right || null;

//   // Store for passing into LongPressPopup
//   setSelectedSwitchPosition({
//     left: previousLeft,
//     right: previousRight,
//   });

//   setShowModal(true);
// };


//     const handlePositionSelect = (value) => {
//     if (selectedSwitch) {
//       dispatch(updateSwitchPosition({
//         switchId: selectedSwitch.switch.id,
//         switchboardId: selectedSwitch.switchboardId,
//         location: roomName,
//         position:{
//         left: value.left,
//         right: value.right,
//         },
//         isAttached,
//       }));
//     }
//     setShowModal(false);
//   };
// const handleSensorPositionSelect = () => {
//     if (!selectedSensorBoardId || !sensorEditingSide) return;

//     // at least one side must be chosen:
//     if (!selectedOpenValue && !selectedAhValue) return;

//    dispatch(updateSensorPosition({
//      location:      roomName,
//      switchboardId: selectedSensorBoardId,
//      side:          sensorEditingSide,    // 'left' or 'right'
//      choice: {
//        open: selectedOpenValue,
//        ah:   selectedAhValue,
//      },
//      isAttached,
//    }));

//    setShowSensorPositionModal(false);
//  };
//   const handleToggleDecorative = (boardId) => {
//     dispatch(toggleDecorativeMode({ location: roomName, switchboardId: boardId, isAttached }));
//   };

//   // IMPROVED UI/UX: Updated Board Styles
//   const getBoardStyle = (material, isDecorative) => {
//     // Increased height, cleaner shadow, and fixed size
//     const baseStyle = 'relative rounded-xl shadow-lg transition-all duration-300 w-[320px] h-[350px] overflow-hidden'; 

//     if (isDecorative) {
//       return `${baseStyle} bg-gradient-to-br from-amber-50 to-rose-50 border-2 border-amber-300 shadow-[0_0_20px_rgba(251,191,36,0.5)]`;
//     }
//     
//     switch (material) {
//       case 'wood':
//         return `${baseStyle} bg-[#fcf9f6] before:absolute before:inset-0 before:bg-[url('https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&q=80&w=1000')] before:opacity-10 before:bg-cover before:rounded-xl before:z-0`;
//       case 'glass':
//         return `${baseStyle} bg-white/30 backdrop-blur-lg border border-white/40 shadow-xl`;
//       default:
//         // Clean, modern plastic/matte finish
//         return `${baseStyle} bg-white/95 border border-gray-100 shadow-md`;
//     }
//   };

//   // IMPROVED UI/UX: Updated Switch Styles
//   const getSwitchStyle = (material) => {
//     const baseStyle = 'relative p-2 rounded-xl transition-all duration-200 group flex flex-col justify-center cursor-pointer'; 
//     
//     switch (material) {
//       case 'wood':
//         return `${baseStyle} bg-[#654321]/10 hover:bg-[#654321]/20 shadow-sm`;
//       case 'glass':
//         return `${baseStyle} bg-white/15 hover:bg-white/25 backdrop-blur-sm shadow-inner`;
//       default:
//         return `${baseStyle} bg-gray-100/90 hover:bg-gray-200/90 shadow-sm`;
//     }
//   };

//   const handleSensorTypeChange = (boardId, isSensor) => {
//   onBoardTypeChange(boardId, isSensor ? 'sensor' : 'none'); 
//  // Always update selected board and open popup if sensor
//   if (isSensor
//   ) {  
//     setSelectedSensorBoardId(boardId);
//     //setShowSensorPositionModal(true); // open popup for sensor (kept commented for now)
//   }
// };

// // IMPROVED UI/UX & FUNCTIONALITY: Sensor/Non-Sensor Toggle and Buttons
// const renderBoardTypeSelector = (board) => {
//   const isSensor = board.boardType === 'sensor';

//   const leftChoice = board.sensorPosition?.left;
//   const rightChoice = board.sensorPosition?.right;

//   const leftActive = leftChoice?.open && leftChoice?.ah;
//   const rightActive = rightChoice?.open && rightChoice?.ah;

//   return (
//     <div className="flex flex-col gap-2 mb-3">
//       {/* Sensor / Non‑Sensor toggle - Updated Styling */}
//       <div className="flex items-center gap-1 p-0.5 rounded-full bg-gray-200 text-xs">
//         <motion.label
//           onClick={() => {
//             onBoardTypeChange(board.id, 'sensor');
//             setSelectedSensorBoardId(board.id);
//           }}
//           className={`flex-1 px-3 py-1 text-center cursor-pointer rounded-full transition-colors font-medium ${
//             isSensor ? 'bg-blue-600 text-white shadow-md' : 'text-gray-600 hover:text-blue-600'
//           }`}
//         >
//           Sensor
//         </motion.label>
//         <motion.label
//          onClick={() => {
//          if (board.isDecorative) {
//          handleToggleDecorative(board.id);
//           }
//            onBoardTypeChange(board.id, 'none');
//            }}
//            className={`flex-1 px-3 py-1 text-center cursor-pointer rounded-full transition-colors font-medium ${
//            !isSensor ? 'bg-blue-600 text-white shadow-md' : 'text-gray-600 hover:text-blue-600'
//            }`}
//          >
//           Non‑Sensor
//         </motion.label>
//       </div>

//       {/* Left & Right Sensor buttons (if board is sensor type) - Updated Styling */}
//       {isSensor && (
//         <div className="flex items-center gap-2">
//           <button
//             onClick={() => {
//               setSelectedSensorBoardId(board.id);
//               setSensorEditingSide('left');
//               setShowSensorPositionModal(true);
//             }}
//             className={`flex-1 py-1.5 rounded-lg text-xs font-medium transition-colors border ${
//               leftActive 
//                 ? 'bg-green-500 text-white border-green-600 shadow-sm' 
//                 : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
//             }`}
//           >
//             Left Sensor
//           </button>
//           <button
//             onClick={() => {
//               setSelectedSensorBoardId(board.id);
//               setSensorEditingSide('right');
//               setShowSensorPositionModal(true);
//             }}
//             className={`flex-1 py-1.5 rounded-lg text-xs font-medium transition-colors border ${
//               rightActive 
//                 ? 'bg-green-500 text-white border-green-600 shadow-sm' 
//                 : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
//             }`}
//           >
//             Right Sensor
//           </button>
//         </div>
//       )}
//     </div>
//   );
// };


//   return (
//     <AnimatePresence>
//       <motion.div 
//        key="board-grid-1"
//        initial={{ opacity: 0 }}
//        animate={{ opacity: 1 }}
//        exit={{ opacity: 0 }}
//        className="flex flex-wrap gap-6">
//         {switchboards.map((board, index) => (
//           <motion.div
//             
//             key={board.id}
//             layout="position"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}  
//             exit={{ opacity: 0 }}
//             className={getBoardStyle(board.material, board.isDecorative)} // Use board.material
//             onMouseEnter={() => setHoveredBoard(board.id)}
//             onMouseLeave={() => setOpenBoardDropdown(null)} 
//             onClick={() => setOpenBoardDropdown(null)}
//           >
//             <div className="relative z-10 h-full flex flex-col p-4"> {/* Increased padding */}
//                 
//                 {/* Switchboard title, decorative checkbox, AND Close Button (UI FIX) */}
//               <div className="flex justify-between items-start mb-3"> 
//                 
//                 <div className='flex flex-col'>
//                   
//                   {/* Auto-increment name if not custom-set */}
// {/*                   <input
//                     type="text"
//                     className="text-sm font-semibold text-gray-800 bg-transparent border-b border-gray-300 focus:outline-none          focus:border-blue-500 w-full mb-2"
//                     value={
//                       board.switchboardName && board.switchboardName.trim() !== ""
//                         ? board.switchboardName
//                         : `Main Board ${startIndex + index + 1}` // Auto-incrementing name
//                     }
//                     onChange={(e) =>
//                       dispatch({
//                         type: 'house/updateSwitchboardName',
//                         payload: {
//                           location: roomName,
//                           switchboardId: board.id,
//                           name: e.target.value,
//                           isAttached
//                         },
//                       })
//                     }
//                   /> */}
               

// <input
//     type="text"
//     className="text-sm font-semibold text-gray-800 bg-transparent border-b border-gray-300 focus:outline-none          focus:border-blue-500 w-full mb-2"
    
//     //  Controlled Value: Use local state (tempName) if editing, 
//     //  otherwise use the Redux state value.
//     value={
//         editingBoard === board.id 
//             ? tempName 
//             : (board.switchboardName && board.switchboardName.trim() !== ""
//                 ? board.switchboardName
//                 : `${isAttached ? "Attached" : "Main"} Board ${startIndex + index + 1}`)
//     }
    
//     // Start editing (Focus): Set the local state to the current value.
//     onFocus={() => {
//         setEditingBoard(board.id);
//         // Load current Redux name/default name into local state
//         setTempName(board.switchboardName || `${isAttached ? "Attached" : "Main"} Board ${startIndex + index + 1}`);
//     }}
    
//     // Handle typing (Local Update): Update tempName immediately (smooth typing).
//     onChange={(e) => setTempName(e.target.value)}
    
//     // Finalize update (Dispatch Redux action) when focus is lost.
//     onBlur={() => {
//         if (editingBoard === board.id) {
//             // Trim whitespace and dispatch the action via the handler function
//             const finalName = tempName.trim() === "" ? tempName : tempName.trim();
//             finalizeNameUpdate(board.id, finalName);
//         }
//     }}
    
//     //  Also finalize on Enter key.
//     onKeyDown={(e) => {
//         if (e.key === 'Enter') {
//             e.currentTarget.blur(); // This triggers onBlur, which calls finalizeNameUpdate
//         }
//     }}
// />

//                   <div className="flex items-center gap-3">
//                     <label className="flex items-center gap-1 cursor-pointer">
//                       <input
//                        type="checkbox"
//                        checked={board.isDecorative}
//                         onChange={() => {
//                         if (!board.isDecorative) {
//                          if (board.boardType === 'none') {
//                            onBoardTypeChange(board.id, 'sensor');
//                            }
//                            }
//                            handleToggleDecorative(board.id);
//                            }}
//                           className="form-checkbox h-3 w-3 text-amber-500 rounded transition-colors"
//                       />
//                       <span className="text-[10px] text-gray-600">Decorative</span>
//                     </label>
//                     {onBoardMaterialChange && (
//                       <select
//                         value={board.material}
//                         onChange={(e) =>
//                           onBoardMaterialChange(
//                             board.id,
//                             e.target.value 
//                           )
//                         }
//                         className="bg-gray-100 rounded px-2 py-0.5 text-xs text-gray-700 border-none"
//                       >
//                         <option value="plastic">Plastic</option>
//                         <option value="wood">Wood</option>
//                         <option value="glass">Glass</option>
//                       </select>
//                     )}
//                   </div>
//                 </div>


//                 {/* FIX: Move Close Button inside the header area */}
//                 <button
//                   onClick={() => onRemoveSwitchboard(board.id)}
//                   className="p-1 rounded-full bg-red-100 hover:bg-red-200 text-red-500 transition-colors self-start"
//                   title="Remove Switchboard"
//                 >
//                   <X size={12} />
//                 </button>
//               </div>

//                     
//               {/* Decorative elements when mode is enabled */}
//               {board.isDecorative && (
//                 <motion.div
//                   initial={{ opacity: 0 }}
//                   animate={{ opacity: 1 }} 
//                   className="absolute inset-0 pointer-events-none"
//                 >
//                   <div className="absolute top-0 left-0 w-12 h-12 bg-gradient-to-br from-amber-200 to-transparent opacity-40" />
//                   <div className="absolute top-0 right-0 w-12 h-12 bg-gradient-to-bl from-rose-200 to-transparent opacity-40" />
//                   <div className="absolute bottom-0 left-0 w-12 h-12 bg-gradient-to-tr from-amber-200 to-transparent opacity-40" />
//                   <div className="absolute bottom-0 right-0 w-12 h-12 bg-gradient-to-tl from-rose-200 to-transparent opacity-40" />
//                 </motion.div>
//               )}
//                {/* Board Type Selector */}
//               {renderBoardTypeSelector(board)}

//               {/* Primary Switch Buttons (IMPROVED UI) */}
//               <div className="relative">
//                 <div className="grid grid-cols-5 gap-2">
//                   {primarySwitchTypes.map(({ name, icon: Icon }) => (
//                     <button
//                       key={`${board.id}-${name}`}
//                       onClick={() => onAddSwitch(board.id, name)}
//                       className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors shadow-sm"
//                       title={`Add ${name} Switch`}
//                     >
//                       <Icon className="w-4 h-4 text-gray-600" />
//                     </button>
//                   ))}
//                 </div>
//               </div>
//             
//       {/* ADD MORE Button and Dropdown */}
//       <div className="relative mt-3">
//                 <button
//                   onClick={e => {
//                     e.stopPropagation();
//                     setOpenBoardDropdown(prev => (prev === board.id ? null : board.id));
//                     setSearchTerm('');
//                   }}
//                   className="px-3 py-1.5 w-full bg-blue-500 rounded-lg text-xs font-semibold text-white hover:bg-blue-600 shadow-md transition-colors"
//                 >
//       <Plus size={14} className="inline mr-1 -mt-0.5" /> ADD MORE SWITCHES
//        </button>


//                 <AnimatePresence>
//         {openBoardDropdown === board.id && (
//                     <motion.div
//                       key="add-more-dropdown"
//                       initial={{ opacity: 0, y: -10 }}
//                       animate={{ opacity: 1, y: 0 }}
//                       exit={{ opacity: 0, y: -10 }}
//                       transition={{ duration: 0.2 }}
//                       className="absolute left-0 mt-2 w-full bg-white text-black rounded-lg shadow-xl z-50 border border-gray-100"
//                       onClick={e => e.stopPropagation()}
//                     >
//                       {/* Search bar */}
//                       <div className="p-2 border-b border-gray-200">
//                         <input
//                           type="text"
//                           placeholder="Search"
//                           value={searchTerm}
//                           onChange={(e) => setSearchTerm(e.target.value)}
//                           className="w-full p-1 text-xs rounded border border-gray-300 focus:outline-none"
//                         />
//                       </div>
//                       {/* Scrollable list of filtered items */}
//                       <div className="max-h-48 overflow-y-auto">
//                         {filteredAdditionalItems.length === 0 ? (
//                           <div className="p-2 text-xs text-gray-600">
//                             No results
//                           </div>
//                         ) : (
//                           filteredAdditionalItems.map((item) => (
//                             <button
//                               key={item.name}
//                               
//                               onClick={e => {
//                                 e.stopPropagation();
//                                 onAddSwitch(board.id, item.name);
//                                 setOpenBoardDropdown(null); // close on select
//                                 setSearchTerm('');
//                               }}

//                               className="flex items-center gap-2 w-full p-2 hover:bg-blue-50 text-left text-xs"
//                             >
//                               <item.icon className="w-4 h-4 text-gray-700" />
//                               <span>{item.name}</span>
//                             </button>
//                           ))
//                         )}
//                       </div>
//                     </motion.div>
//                   )}
//                 </AnimatePresence>
//               </div>
//   {/* Switches Rendering (IMPROVED UI) */}
//               <div className="grid grid-cols-2 gap-2 mt-4 overflow-y-auto max-h-[120px] scrollbar-thin scrollbar-thumb-gray-400/50 scrollbar-track-transparent pr-1">
//                 {board.switches
//                 .filter(switch_ => switch_.type !== "N/A") // Only show selected switches in UI
//                 .map((switch_) => {
//                   
//                   const allSwitchTypes = [                                
//                     ...primarySwitchTypes,
//                     ...additionalSwitchItems
//                   ]; 
//                   const IconComponent = allSwitchTypes.find(t => t.name === switch_.type)?.icon || Lightbulb;
//                   return (
//                     <motion.div
//                       key={`${board.id}-${switch_.id}`}
//                       layout="position"
//                       initial={{ opacity: 0 }}
//                       animate={{ opacity: 1 }}
//                       exit={{ opacity: 0 }}
//                       className={getSwitchStyle(board.material)}
//                       onMouseDown={() => {
//                         const timer = setTimeout(() => handleLongPress(switch_, board.id), 600);
//                         longPressTimers.current[`${board.id}-${switch_.id}`] = timer;
//                       }}
//                       onMouseUp={() => clearTimeout(longPressTimers.current[`${board.id}-${switch_.id}`])}
//                       onMouseLeave={() => clearTimeout(longPressTimers.current[`${board.id}-${switch_.id}`])}
//                     >
//                       {/* Delete Button: Made smaller and fixed position */}
//                       <button
//                         onClick={() => onRemoveSwitch(board.id, switch_.id)}
//                         className="absolute -top-1 -right-1 p-0.5 rounded-full bg-red-500 text-white opacity-0 group-hover:opacity-100 transition-opacity z-20"
//                       >
//                         <Trash2 size={9} />
//                       </button>
//                       
//                       <div className="flex items-center gap-2 mb-1">
//                         <IconComponent className="w-4 h-4 text-gray-700" />
//                         <span className="text-xs font-medium text-gray-800 truncate">{switch_.type}</span>
//                       </div>

//                        {/* Rocker Toggle and Position Display */}
//                       <div className="flex justify-between items-center mt-1">
//                         <label className="flex items-center gap-1 cursor-pointer group/label">
//                           <input
//                             type="checkbox"
//                             checked={switch_.features?.rocker ?? false}
//                             onChange={() => onToggleRocker(board.id, switch_.id, switch_.features?.rocker??false)}
//                             className="form-checkbox h-3 w-3 text-blue-500 rounded transition-colors"
//                           />
//                           <span className="text-[10px] text-gray-500 group-hover/label:text-gray-700 transition-colors">Rocker</span>
//                         </label>
//                         
//                         <div className="text-[10px] text-blue-600 font-semibold">
//                           {typeof switch_.position === 'string'
//                             ? switch_.position
//                             : switch_.position
//                               ? `${switch_.position.left ?? ''} - ${switch_.position.right ?? ''}`
//                               : '-'}
//                         </div>
//                       </div>
//                     </motion.div>
//                   );
//                 })}


//               </div>
//           

//           </div>
//         </motion.div>
//       ))}
//     </motion.div>
//      {/* Removed redundant switch rendering block to clean up code */}
//       
// {showModal && selectedSwitch && (
//     <motion.div
//       key="long-press-popup"
//       initial={{ opacity: 0, scale: 0.95 }}
//       animate={{ opacity: 1, scale: 1 }}
//       exit={{ opacity: 0, scale: 0.95 }}
//       transition={{ duration: 0.2 }}
//       className="fixed inset-0 flex items-center justify-center z-50 bg-black/30"
//     >
//       <LongPressPopup
//         rooms={rooms}
//         initialLeft={selectedSwitch?.switch.position?.left ?? 'Normal'}
//         initialRight={selectedSwitch?.switch.position?.right ?? null}
//         onSelect={handlePositionSelect}
//         onClose={() => setShowModal(false)}
//       />
//     </motion.div>
//   )}

//   {showSensorPositionModal && selectedSensorBoardId && sensorEditingSide && (
//     <motion.div
//       key="sensor-position-popup"
//       initial={{ opacity: 0, y: 20 }}
//       animate={{ opacity: 1, y: 0 }}
//       exit={{ opacity: 0, y: 20 }}
//       transition={{ duration: 0.2 }}
//       className="fixed inset-0 flex items-center justify-center z-50"
//     >
//       <SensorPositionPopup
//         side={sensorEditingSide}
//         initialOpen={
//           switchboards.find(b => b.id === selectedSensorBoardId)
//             ?.sensorPosition?.[sensorEditingSide]?.open ?? null
//         }
//         initialAh={
//           switchboards.find(b => b.id === selectedSensorBoardId)
//             ?.sensorPosition?.[sensorEditingSide]?.ah ?? null
//         }
//         initialCheckbox={
//       switchboards.find(b => b.id === selectedSensorBoardId)
//       ?.sensorPosition?.[sensorEditingSide]?.checkbox ?? 0
//       }
//         onSelect={(side, choice) =>
//           dispatch(updateSensorPosition({
//             location: roomName,
//             switchboardId: selectedSensorBoardId,
//             side,
//             choice,
//             isAttached,
//           }))
//         }
//         onClose={() => setShowSensorPositionModal(false)}
//       />
//     </motion.div>
//   )}
// </AnimatePresence>
//   );
// }
// export default SwitchboardList;