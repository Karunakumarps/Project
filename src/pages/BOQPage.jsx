// import React from 'react';
// import { useSelector } from 'react-redux';
// // import { RootState } from '../store/store';

// const BOQPage= () => {
//   // const boqData = useSelector((state: RootState) => state.boq.data);
//   const boqData = useSelector((state) => state.house.flatData); //  not from boq.data


//   return (
//     <div className="p-6 mt-24 bg-gray-900 min-h-screen text-white">
//       <h2 className="text-3xl font-bold mb-6 text-white">Bill of Quantities (BOQ)</h2>
//       {boqData.length === 0 ? (
//         <p>No data available.</p>
//       ) : (
//         boqData.map((room, index) => (
//           <div key={index} className="mb-8 border-b border-gray-700 pb-6">
//             <h3 className="text-2xl font-semibold mb-2">{room.location}</h3>
//             <p className="text-sm mb-4">Type: <span className="italic">{room.type}</span></p>

//             {/* Main Switchboards */}
//             <h4 className="text-lg font-semibold mb-1">Main Switchboards</h4>
//             {room.switchboards.length === 0 ? (
//               <p className="text-gray-400 mb-3">None</p>
//             ) : (
//               <table className="table-auto border-collapse w-full mb-4 text-sm text-left">
//                 <thead>
//                   <tr className="bg-gray-800 text-white">
//                     <th className="border px-4 py-2">Sl.no</th>
//                     <th className="border px-4 py-2">Switchboard</th>
//                     <th className="border px-4 py-2">Material</th>
//                     <th className="border px-4 py-2">Type</th>
//                     <th className="border px-4 py-2">Switches</th>
//                   </tr>
//                 </thead> 
//                 <tbody> 
//                   {room.switchboards.map((sb, sbIndex) => (
//                     <tr key={sbIndex} className="bg-gray-700">
//                       <td className="border px-4 py-2">{sbIndex + 1}</td>
//                       <td className="border px-4 py-2">{sb.switchboardName || `Switchboard ${sbIndex + 1}`}</td>
//                       <td className="border px-4 py-2">{sb.material}</td>
//                       <td className="border px-4 py-2">{sb.boardType|| 'none'}</td>
//                       <td className="border px-4 py-2">
//                         {sb.switches.filter(sw => sw.type && sw.type !== 'N/A').length === 0 ? (
//                           <p className="text-gray-400 italic">No valid switches</p>
//                         ) : (
//                           <ul className="list-disc pl-4">
//                             {sb.switches
//                               .filter(sw => sw.type && sw.type !== 'N/A')
//                               .map((sw, i) => (
//                                 <li key={i}>
//                                   ID: {sw.id}, Type: {sw.type}
//                                 </li>
//                               ))}
//                           </ul>
//                         )}
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             )}

//             {/* Attached Switchboards */}
//             <h4 className="text-lg font-semibold mb-1">Attached Switchboards</h4>
//             {room.subLocation.length === 0 ? (
//               <p className="text-gray-400">None</p>
//             ) : (
//               room.subLocation.map((attached, attachedIndex) => (
//                 <div key={attachedIndex} className="mb-4 ml-4">
//                   <p className="italic font-medium mb-2">Attached to: {attached.location}</p>
//                   <table className="table-auto border-collapse w-full text-sm text-left">
//                     <thead>
//                       <tr className="bg-gray-800 text-white">
//                         <th className="border px-4 py-2">Sl.no</th>
//                         <th className="border px-4 py-2">Switchboard</th>
//                         <th className="border px-4 py-2">Material</th>
//                         <th className="border px-4 py-2">Type</th>
//                         <th className="border px-4 py-2">Switches</th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {attached.switchboards.map((sb, sbIndex) => (
//                         <tr key={sbIndex} className="bg-gray-700">
//                           <td className="border px-4 py-2">{sbIndex + 1}</td>
//                           <td className="border px-4 py-2">{sb.switchboardName || `Switchboard ${sbIndex + 1}`}</td>
//                           <td className="border px-4 py-2">{sb.material}</td>
//                           <td className="border px-4 py-2">{sb.boardType|| 'none'}</td>
//                           <td className="border px-4 py-2">
//                             {sb.switches.filter(sw => sw.type && sw.type !== 'N/A').length === 0 ? (
//                               <p className="text-gray-400 italic">No valid switches</p>
//                             ) : (
//                               <ul className="list-disc pl-4">
//                                 {sb.switches
//                                   .filter(sw => sw.type && sw.type !== 'N/A')
//                                   .map((sw, i) => (
//                                     <li key={i}>
//                                       ID: {sw.id}, Type: {sw.type}
//                                     </li>
//                                   ))}
//                               </ul>
//                             )}
//                           </td>
//                         </tr>
//                       ))}
//                     </tbody>
//                   </table>
//                 </div>
//               ))
//             )}
//           </div>
//         ))
//       )}
//     </div>
//   );
// };

// export default BOQPage;







// import React from 'react';
// import { useSelector } from 'react-redux';
// import { LayoutList, Zap, Home, Download } from 'lucide-react'; 

// // --- Utility function for data export (CSV format) ---
// const exportToCsv = (data, filename) => {
//     // Flatten the data into rows
//     let csvContent = "Room,Board Type,Switchboard Name,Material,Type,Switch ID,Switch Type,Rocker\n";

//     data.forEach(room => {
//         // Handle Main Switchboards
//         room.switchboards.forEach(sb => {
//             sb.switches.filter(sw => sw.type && sw.type !== 'N/A').forEach(sw => {
//                 csvContent += `"${room.location}","Main","${sb.switchboardName || 'N/A'}","${sb.material}","${sb.boardType || 'none'}","${sw.id}","${sw.type}","${sw.features?.rocker ? 'Yes' : 'No'}"\n`;
//             });
//         });

//         // Handle Attached Switchboards
//         room.subLocation?.[0]?.switchboards.forEach(sb => {
//             sb.switches.filter(sw => sw.type && sw.type !== 'N/A').forEach(sw => {
//                 csvContent += `"${room.location}","Attached","${sb.switchboardName || 'N/A'}","${sb.material}","${sb.boardType || 'none'}","${sw.id}","${sw.type}","${sw.features?.rocker ? 'Yes' : 'No'}"\n`;
//             });
//         });
//     });

//     // Create a blob and trigger download
//     const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
//     const link = document.createElement('a');
//     link.href = URL.createObjectURL(blob);
//     link.setAttribute('download', filename);
//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);
// };
// // ----------------------------------------------------


// const BOQPage = () => {
//     const flatData = useSelector((state) => state.house.flatData);

//     const roomsWithData = flatData.filter(room => 
//         room.switchboards.length > 0 || (
//             room.subLocation && room.subLocation.some(sub => sub.switchboards && sub.switchboards.length > 0)
//         )
//     );
    
//     // Handler to initiate the download
//     const handleDownload = () => {
//         exportToCsv(roomsWithData, 'Bill_of_Quantities_Export.csv');
//     };

//     return (
//         <div className="p-8 md:p-12 mt-20 bg-gray-900 min-h-screen text-white">
//             <div className="max-w-7xl mx-auto">
//                 <div className="flex justify-between items-center mb-8 border-b border-gray-700 pb-4">
//                     <h2 className="text-4xl font-extrabold flex items-center gap-3 text-blue-400">
//                         <LayoutList size={36} /> Bill of Quantities (BOQ)
//                     </h2>
                    
//                     {/* --- DOWNLOAD BUTTON --- */}
//                     {roomsWithData.length > 0 && (
//                         <button
//                             onClick={handleDownload}
//                             className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2 font-semibold shadow-md"
//                         >
//                             <Download size={20} /> Download
//                         </button>
//                     )}
//                     {/* --------------------------- */}
//                 </div>

//                 {roomsWithData.length === 0 ? (
//                     <div className="bg-gray-800 p-6 rounded-xl text-center shadow-lg">
//                         <p className="text-gray-400">No configured switchboards found in any room.</p>
//                     </div>
//                 ) : (
//                     roomsWithData.map((room, index) => (
//                         <RoomCard key={index} room={room} roomIndex={index} />
//                     ))
//                 )}
//             </div>
//         </div>
//     );
// };

// // --- Sub-Component for Room Display ---

// const RoomCard = ({ room, roomIndex }) => {
//     const attachedSwitchboards = room.subLocation?.[0]?.switchboards || [];
//     const hasMainBoards = room.switchboards.length > 0;
//     const hasAttachedBoards = attachedSwitchboards.length > 0;

//     if (!hasMainBoards && !hasAttachedBoards) {
//         return null;
//     }

//     return (
//         <div className="mb-10 p-6 bg-gray-800 rounded-xl shadow-2xl border border-gray-700">
            
//             <h3 className="text-2xl font-bold mb-4 flex items-center gap-2 text-white border-b border-blue-500/50 pb-2">
//                 <Home size={24} className="text-blue-400" /> {room.location}
//             </h3>

//             {hasMainBoards && (
//                 <TableSection
//                     title="Main Switchboards"
//                     switchboards={room.switchboards}
//                     sectionColor="text-yellow-400"
//                 />
//             )}

//             {hasAttachedBoards && (
//                 <TableSection
//                     title="Attached Switchboards"
//                     switchboards={attachedSwitchboards}
//                     isAttached={true}
//                     sectionColor="text-green-400"
//                 />
//             )}
//         </div>
//     );
// };


// // --- Sub-Component for Table Structure ---

// const TableSection = ({ title, switchboards, sectionColor, isAttached = false }) => {
    
//     // Refined table styles for better separation and look
//     const headerClass = "px-4 py-2 border-b border-gray-600 font-bold uppercase tracking-wider text-xs";
//     const cellClass = "px-4 py-3 border-b border-gray-700 text-sm";
    
//     return (
//         <div className={`mt-6 ${isAttached ? 'pt-4 border-t border-gray-700' : ''}`}>
//             <h4 className={`text-xl font-semibold mb-3 ${sectionColor} flex items-center gap-2`}>
//                 <Zap size={20}  /> {title}
//             </h4>
            
//             <table className="table-auto w-full border-separate border-spacing-y-2 text-left">
//                 <thead>
//                     <tr className="bg-gray-700 rounded-lg shadow-inner">
//                         <th className={headerClass + " rounded-tl-lg"}>Sl.no</th>
//                         <th className={headerClass}>Switchboard Name</th>
//                         <th className={headerClass}>Material</th>
//                         <th className={headerClass}>Type</th>
//                         <th className={headerClass + " rounded-tr-lg w-1/3"}>Switches (Type)</th> {/* 💡 UPDATED HEADER TEXT */}
//                     </tr>
//                 </thead> 
//                 <tbody> 
//                     {switchboards.map((sb, sbIndex) => (
//                         <tr key={sb.id || sbIndex} className="bg-gray-700 hover:bg-gray-600 transition-colors duration-200 rounded-lg shadow-md">
//                             <td className={cellClass + " rounded-l-lg"}>{sbIndex + 1}</td>
//                             <td className={cellClass}>
//                                 <span className="font-medium text-white">
//                                     {sb.switchboardName || `Switchboard ${sbIndex + 1}`}
//                                 </span>
//                             </td>
//                             <td className={cellClass + " capitalize"}>{sb.material}</td>
//                             <td className={cellClass + " capitalize"}>{sb.boardType || 'none'}</td>
//                             <td className={cellClass + " rounded-r-lg"}>
//                                 {/* Calls updated SwitchesList for cleaner output */}
//                                 <SwitchesList switches={sb.switches} />
//                             </td>
//                         </tr>
//                     ))}
//                 </tbody>
//             </table>
//         </div>
//     );
// };


// // Sub-Component for Switches List

// const SwitchesList = ({ switches }) => {
//     const validSwitches = switches.filter(sw => sw.type && sw.type !== 'N/A');
    
//     if (validSwitches.length === 0) {
//         return <p className="text-gray-400 italic text-xs">None</p>;
//     }
    
//     // Use an unordered list (<ul>) for vertical separation
//     //  Only display the switch type (name)
//     return (
//         <ul className="list-none space-y-0.5 p-0">
//             {validSwitches.map((sw, i) => (
//                 <li key={sw.id || i} className="text-gray-300 text-xs font-mono tracking-tight">
//                     {/*  Only display the Type (Switch Name) */}
//                     {sw.type} 
//                     {sw.features?.rocker && <span className="text-blue-400 ml-1">(Rocker)</span>}
//                 </li>
//             ))}
//         </ul>
//     );
// };

// export default BOQPage;

import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { LayoutList, Zap, Home, Download, Link as LinkIcon, Image as ImageIcon } from 'lucide-react'; 
import aiomeLogoBoard1 from '../assets/Board1.png'
import aiomeLogoBoard2 from '../assets/Board2.png'

// --- Constants for Background Textures ---
const PLASTIC_BG = aiomeLogoBoard1;
const GLASS_BG = aiomeLogoBoard2;

// --- Utility function for data export ---
const exportToCsv = (data, filename) => {
    let csvContent = "Room,Category,Switchboard Name,Material,Type,Switches\n";

    data.forEach(room => {
        let isFirstRowForRoom = true;
        const processBoards = (boards, categoryLabel) => {
            if (!boards) return;
            boards.forEach((sb, index) => {
                const switchList = sb.switches
                    .filter(sw => sw.type && sw.type !== 'N/A')
                    .map(sw => {
                        const rockerText = sw.features?.rocker ? ' (Rocker)' : '';
                        return `${sw.type}${rockerText}`;
                    })
                    .join(', ');

                const roomNameCell = isFirstRowForRoom ? room.location : "";
                csvContent += `"${roomNameCell}","${categoryLabel}","${sb.switchboardName || `Board ${index + 1}`}","${sb.material}","${sb.boardType || 'None'}","${switchList}"\n`;
                isFirstRowForRoom = false; 
            });
        };

        processBoards(room.switchboards, "Main");
        if (room.subLocation && room.subLocation.length > 0) {
            room.subLocation.forEach(sub => {
                processBoards(sub.switchboards, "Attached");
            });
        }
    });

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};

const BOQPage = () => {
    const flatData = useSelector((state) => state.house.flatData);
    const [selectedTexture, setSelectedTexture] = useState('none');

    const roomsWithData = flatData.filter(room => 
        room.switchboards.length > 0 || (
            room.subLocation && room.subLocation.some(sub => sub.switchboards && sub.switchboards.length > 0)
        )
    );
    
    const handleDownload = () => {
        exportToCsv(roomsWithData, 'Bill_of_Quantities_Export.csv');
    };

    const textureOptions = [
        { id: 'none', label: 'None', image: null },
        { id: 'plastic', label: 'Plastic', image: PLASTIC_BG },
        { id: 'glass', label: 'Glass', image: GLASS_BG }
    ];

    return (
        <div className="p-2 md:p-12 mt-20 bg-gray-950 min-h-screen text-white font-sans">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 border-b border-gray-800 pb-6 gap-6 px-2">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-extrabold flex items-center gap-3 text-white tracking-tight">
                            <LayoutList className="w-8 h-8 md:w-10 md:h-10 text-blue-500" /> 
                            Bill of Quantities
                        </h2>
                        <p className="text-gray-400 mt-2 ml-1">Summary of all configured switchboards</p>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row gap-6 w-full md:w-auto items-center">
                        {/* <div className="flex items-center gap-3 bg-gray-900 p-2 rounded-xl border border-gray-800">
                           <span className="text-xs text-gray-500 font-bold uppercase tracking-wider mr-1">Material:</span>
                            {textureOptions.map((option) => (
                                <button
                                    key={option.id}
                                    onClick={() => setSelectedTexture(option.id)}
                                    onMouseEnter={() => setSelectedTexture(option.id)} 
                                    title={option.label}
                                    className={`relative w-12 h-12 rounded-lg overflow-hidden border-2 transition-all duration-300 group ${
                                        selectedTexture === option.id 
                                            ? 'border-blue-500 scale-110 shadow-[0_0_15px_rgba(59,130,246,0.4)] ring-2 ring-blue-500/20' 
                                            : 'border-gray-700 opacity-60 hover:opacity-100 hover:scale-105 hover:border-gray-500'
                                    }`}
                                >
                                    {option.image ? (
                                        <img 
                                            src={option.image} 
                                            alt={option.label} 
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <div className="w-full h-full bg-gray-800 flex items-center justify-center">
                                            <ImageIcon size={16} className="text-gray-600" />
                                        </div>
                                    )}
                                    <div className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <span className="text-[8px] font-bold uppercase tracking-widest">{option.label}</span>
                                    </div>
                                 </button>
                            ))}
                        </div> */}

                        {roomsWithData.length > 0 && (
                            <button
                                onClick={handleDownload}
                                className="bg-gray-100 hover:bg-white text-gray-900 px-6 py-2.5 rounded-xl transition-all flex items-center gap-2 font-bold shadow-lg active:scale-95"
                            >
                                <Download size={18} /> Download
                            </button> 
                        )}
                    </div>
                </div>

                {/* Content */} 
                {roomsWithData.length === 0 ? (
                    <div className="bg-gray-900/50 border border-gray-800 p-12 rounded-3xl text-center">
                        <div className="bg-gray-800 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                            <LayoutList className="text-gray-500 w-10 h-10" />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-2">No Configuration Found</h3>
                    </div>
                ) : (
                    <div className="space-y-12">
                        {roomsWithData.map((room, index) => (
                            <RoomCard 
                                key={index} 
                                room={room} 
                                roomIndex={index} 
                                selectedTexture={selectedTexture}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

const RoomCard = ({ room, roomIndex, selectedTexture }) => {
    const attachedSwitchboards = room.subLocation?.[0]?.switchboards || [];
    const hasMainBoards = room.switchboards.length > 0;
    const hasAttachedBoards = attachedSwitchboards.length > 0;

    if (!hasMainBoards && !hasAttachedBoards) return null;

    let bgStyle = {};
    let overlayClass = ""; 
    let containerHeightClass = "";

    if (selectedTexture === 'none') {
        bgStyle = { backgroundColor: '#111827' };
        overlayClass = "bg-transparent"; 
        containerHeightClass = ""; 
    } else {
        const bgImage = selectedTexture === 'plastic' ? `url(${PLASTIC_BG})` : `url(${GLASS_BG})`;
        bgStyle = { 
            backgroundImage: bgImage,
            // 'contain' ensures the whole board is visible without cropping
            backgroundSize: 'contain', 
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            backgroundColor: '#111827' // Dark background for the empty space around the contained image
        };
        overlayClass = "bg-black/5"; 
        // Adjusted mobile height to be shorter (300px) so it fits better, 
        // while desktop stays tall (600px)
        containerHeightClass = "min-h-[300px] md:min-h-[600px]"; 
    }

    return (
        <div 
            className={`${containerHeightClass} rounded-3xl shadow-2xl overflow-hidden border border-gray-700/50 relative transition-all duration-500`}
            style={bgStyle}
        >
            <div className={`${overlayClass} w-full h-full transition-all duration-500 p-6 md:p-8`}>
                
                <div className="flex items-center gap-4 mb-8">
                    <div className="p-3 rounded-2xl bg-white/10 backdrop-blur-sm shadow-sm">
                        <Home size={24} className="text-white drop-shadow-md" />
                    </div>
                    <h3 className="text-2xl md:text-3xl font-black text-white tracking-wide drop-shadow-lg shadow-black">
                        {room.location}
                    </h3>
                </div>

                {selectedTexture === 'none' && (
                    <div className="space-y-8 animate-in fade-in duration-500">
                        {hasMainBoards && (
                            <TableGridSection
                                title="Main Switchboards"
                                icon={<Zap size={18} className="text-yellow-300 drop-shadow-sm" />}
                                switchboards={room.switchboards}
                            />
                        )}

                        {hasAttachedBoards && (
                            <TableGridSection
                                title="Attached Switchboards"
                                icon={<LinkIcon size={18} className="text-green-300 drop-shadow-sm" />}
                                switchboards={attachedSwitchboards}
                                isAttached={true}
                            />
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

const TableGridSection = ({ title, icon, switchboards }) => {
    return (
        <div className="rounded-2xl overflow-hidden bg-gray-900/30 border border-white/5 backdrop-blur-sm">
            <div className="px-6 py-3 flex items-center gap-3 border-b border-white/10 bg-white/5">
                {icon}
                <h4 className="font-bold text-sm md:text-base uppercase tracking-widest text-white">
                    {title}
                </h4>
            </div>
            <div className="grid grid-cols-[0.5fr_1.5fr_1fr_1fr_2fr] border-b border-white/10 text-xs font-bold text-gray-400 uppercase tracking-wider py-3 bg-black/20">
                <div className="hidden md:block px-6">Sl.No</div>
                <div className="px-4 md:px-6">Name</div>
                <div className="px-4 md:px-6">Material</div>
                <div className="hidden md:block px-6">Type</div>
                <div className="px-4 md:px-6">Switches</div>
            </div>
            <div className="divide-y divide-white/5">
                {switchboards.map((sb, sbIndex) => (
                    <div key={sbIndex} 
                         className="grid grid-cols-[1.2fr_0.8fr_2fr] md:grid-cols-[0.5fr_1.5fr_1fr_1fr_2fr] 
                                    items-center min-h-[60px] py-3 hover:bg-white/5 transition-colors">
                        <div className="hidden md:flex px-6 text-sm text-gray-400 font-mono">
                            {String(sbIndex + 1).padStart(2, '0')}
                        </div>
                        <div className="px-4 md:px-6 flex flex-col justify-center">
                            <span className="text-sm md:text-base font-bold text-white mb-1 md:mb-0">
                                {sb.switchboardName || `Board ${sbIndex + 1}`}
                            </span>
                            <span className="md:hidden text-[10px] text-gray-500 uppercase mt-1">
                                {sb.boardType || 'None'}
                            </span>
                        </div>
                        <div className="px-4 md:px-6 text-sm text-gray-300 font-medium capitalize">
                            {sb.material}
                        </div>
                        <div className="hidden md:flex px-6">
                            <span className="text-sm text-gray-400 font-medium">
                                {sb.boardType || 'None'}
                            </span>
                        </div>
                        <div className="px-4 md:px-6 flex items-center">
                            <SwitchesList switches={sb.switches} />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const SwitchesList = ({ switches }) => {
    const validSwitches = switches.filter(sw => sw.type && sw.type !== 'N/A');
    if (validSwitches.length === 0) return <span className="text-gray-600 italic text-xs">No switches</span>;
    return (
        <div className="flex flex-wrap gap-2">
            {validSwitches.map((sw, i) => (
                <div key={i} className="bg-gray-800 text-gray-200 text-xs px-2.5 py-1.5 rounded-lg border border-gray-700 flex items-center gap-2 shadow-sm whitespace-nowrap">
                   <div className={`w-1.5 h-1.5 rounded-full ${sw.features?.rocker ? 'bg-purple-500' : 'bg-blue-500'}`}></div>
                   <span className="font-medium tracking-wide">{sw.type}</span>
                </div>
            ))}
        </div>
    );
};

export default BOQPage;

// import React, { useState } from 'react';
// import { useSelector } from 'react-redux';
// import { LayoutList, Zap, Home, Download, Link as LinkIcon } from 'lucide-react'; 
// import aiomeLogoBoard1 from '../assets/Board1.png'
// import aiomeLogoBoard2 from '../assets/Board2.png'

// // --- Constants for Background Textures ---
// const PLASTIC_BG =aiomeLogoBoard1 ;
// const GLASS_BG = aiomeLogoBoard2;

// // --- Utility function for data export (CSV format) ---
// const exportToCsv = (data, filename) => {
//     let csvContent = "Room,Category,Switchboard Name,Material,Type,Switches\n";

//     data.forEach(room => {
//         let isFirstRowForRoom = true;
//         const processBoards = (boards, categoryLabel) => {
//             if (!boards) return;
//             boards.forEach((sb, index) => {
//                 const switchList = sb.switches
//                     .filter(sw => sw.type && sw.type !== 'N/A')
//                     .map(sw => {
//                         const rockerText = sw.features?.rocker ? ' (Rocker)' : '';
//                         return `${sw.type}${rockerText}`;
//                     })
//                     .join(', ');

//                 const roomNameCell = isFirstRowForRoom ? room.location : "";
//                 csvContent += `"${roomNameCell}","${categoryLabel}","${sb.switchboardName || `Board ${index + 1}`}","${sb.material}","${sb.boardType || 'None'}","${switchList}"\n`;
//                 isFirstRowForRoom = false; 
//             });
//         };

//         processBoards(room.switchboards, "Main");
//         if (room.subLocation && room.subLocation.length > 0) {
//             room.subLocation.forEach(sub => {
//                 processBoards(sub.switchboards, "Attached");
//             });
//         }
//     });

//     const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
//     const link = document.createElement('a');
//     link.href = URL.createObjectURL(blob);
//     link.setAttribute('download', filename);
//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);
// };

// const BOQPage = () => {
//     const flatData = useSelector((state) => state.house.flatData);
    
//     // State to manage the selected background texture
//     const [selectedTexture, setSelectedTexture] = useState('plastic');

//     const roomsWithData = flatData.filter(room => 
//         room.switchboards.length > 0 || (
//             room.subLocation && room.subLocation.some(sub => sub.switchboards && sub.switchboards.length > 0)
//         )
//     );
    
//     const handleDownload = () => {
//         exportToCsv(roomsWithData, 'Bill_of_Quantities_Export.csv');
//     };

//     return (
//         <div className="p-2 md:p-12 mt-20 bg-gray-950 min-h-screen text-white">
//             <div className="max-w-7xl mx-auto">
//                 {/* Header */}
//                 <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 md:mb-10 border-b border-gray-800 pb-4 md:pb-6 gap-4 px-2">
//                     <div>
//                         <h2 className="text-2xl md:text-4xl font-extrabold flex items-center gap-3 text-white tracking-tight">
//                             <LayoutList className="w-6 h-6 md:w-10 md:h-10 text-blue-500" /> 
//                             Bill of Quantities
//                         </h2>
//                         <p className="text-gray-400 mt-1 ml-1 text-xs md:text-base">Summary of all configured switchboards</p>
//                     </div>
                    
//                     <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
//                         {/* Texture Toggle Buttons */}
//                         <div className="flex bg-gray-800 rounded-lg p-1 self-start md:self-center">
//                             <button
//                                 onClick={() => setSelectedTexture('plastic')}
//                                 className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
//                                     selectedTexture === 'plastic' ? 'bg-blue-600 text-white shadow-md' : 'text-gray-400 hover:text-white'
//                                 }`}
//                             >
//                                 Plastic
//                             </button>
//                             <button
//                                 onClick={() => setSelectedTexture('glass')}
//                                 className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
//                                     selectedTexture === 'glass' ? 'bg-blue-600 text-white shadow-md' : 'text-gray-400 hover:text-white'
//                                 }`}
//                             >
//                                 Glass
//                             </button>
//                         </div>

//                         {roomsWithData.length > 0 && (
//                             <button
//                                 onClick={handleDownload}
//                                 className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 md:px-6 md:py-2.5 rounded-lg transition-all flex items-center gap-2 font-bold shadow-lg hover:shadow-blue-500/20 active:scale-95 text-xs md:text-base justify-center"
//                             >
//                                 <Download size={16} /> Download
//                             </button>
//                         )}
//                     </div>
//                 </div>

//                 {/* Content */}
//                 {roomsWithData.length === 0 ? (
//                     <div className="bg-gray-800/50 border border-gray-700 p-10 rounded-2xl text-center shadow-xl">
//                         <div className="bg-gray-700/50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
//                             <LayoutList className="text-gray-500 w-8 h-8" />
//                         </div>
//                         <h3 className="text-xl font-bold text-white mb-2">No Configuration Found</h3>
//                     </div>
//                 ) : (
//                     <div className="space-y-8 md:space-y-12">
//                         {roomsWithData.map((room, index) => (
//                             <RoomCard 
//                                 key={index} 
//                                 room={room} 
//                                 roomIndex={index} 
//                                 selectedTexture={selectedTexture}
//                             />
//                         ))}
//                     </div>
//                 )}
//             </div>
//         </div>
//     );
// };

// const RoomCard = ({ room, roomIndex, selectedTexture }) => {
//     const attachedSwitchboards = room.subLocation?.[0]?.switchboards || [];
//     const hasMainBoards = room.switchboards.length > 0;
//     const hasAttachedBoards = attachedSwitchboards.length > 0;

//     if (!hasMainBoards && !hasAttachedBoards) return null;

//     // Determine background image
//     const bgImage = selectedTexture === 'plastic' ? `url(${PLASTIC_BG})` : `url(${GLASS_BG})`;

//     return (
//         <div 
//             className="rounded-xl shadow-2xl overflow-hidden border border-gray-700/50 relative transition-all duration-500"
//             style={{
//                 backgroundImage: bgImage,
//                 backgroundSize: 'cover',
//                 backgroundPosition: 'center'
//             }}
//         >
//             {/* Overlay to ensure text readability on top of textures */}
//             <div className="bg-gray-950/85 backdrop-blur-sm w-full h-full">
                
//                 <div className="bg-gradient-to-r from-gray-900/80 to-transparent p-4 md:p-5 border-b border-gray-700/50 flex items-center gap-3">
//                     <div className="bg-blue-500/20 p-2 rounded-lg backdrop-blur-md border border-blue-500/30">
//                         <Home size={20} className="text-blue-400" />
//                     </div>
//                     <h3 className="text-xl md:text-2xl font-bold text-white tracking-wide drop-shadow-md">
//                         {room.location}
//                     </h3>
//                 </div>

//                 <div className="p-2 md:p-6 space-y-6 md:space-y-8">
//                     {hasMainBoards && (
//                         <TableGridSection
//                             title="Main Switchboards"
//                             icon={<Zap size={16} />}
//                             switchboards={room.switchboards}
//                             theme="blue"
//                         />
//                     )}

//                     {hasAttachedBoards && (
//                         <TableGridSection
//                             title="Attached Switchboards"
//                             icon={<LinkIcon size={16} />}
//                             switchboards={attachedSwitchboards}
//                             isAttached={true}
//                             theme="green"
//                         />
//                     )}
//                 </div>
//             </div>
//         </div>
//     );
// };

// // --- RESPONSIVE GRID TABLE ---
// const TableGridSection = ({ title, icon, switchboards, theme }) => {
//     const themeStyles = {
//         blue: {
//             headerText: "text-blue-400",
//             iconBg: "bg-blue-500/20",
//             border: "border-blue-500/30",
//         },
//         green: {
//             headerText: "text-green-400",
//             iconBg: "bg-green-500/20",
//             border: "border-green-500/30",
//         }
//     };
//     const style = themeStyles[theme] || themeStyles.blue;

//     return (
//         <div className={`rounded-lg border ${style.border} overflow-hidden bg-gray-900/60 backdrop-blur-md shadow-inner`}>
            
//             {/* Section Title */}
//             <div className={`px-4 py-3 flex items-center gap-2 border-b ${style.border} bg-gray-800/80`}>
//                 <div className={`p-1 rounded ${style.iconBg} ${style.headerText}`}>
//                     {icon}
//                 </div>
//                 <h4 className={`font-bold text-xs md:text-sm uppercase tracking-wider ${style.headerText}`}>
//                     {title}
//                 </h4>
//             </div>

//             {/* --- HEADER ROW --- */}
//             {/* Grid Columns defined differently for Mobile (3 cols) vs Desktop (5 cols) */}
//             <div className="grid bg-gray-800/90 border-b border-gray-700 text-[10px] md:text-xs font-bold text-gray-400 uppercase tracking-wider
//                             grid-cols-[1.2fr_0.8fr_2fr] md:grid-cols-[0.5fr_1.5fr_1fr_1fr_2fr]">
                
//                 {/* Desktop: SL */}
//                 <div className="hidden md:block px-4 py-3 border-r border-gray-700/50">Sl.No</div>
                
//                 {/* Mobile: BOARD / TYPE | Desktop: Name */}
//                 <div className="px-3 py-3 md:px-4 border-r border-gray-700/50">
//                     <span className="md:hidden">Board / Type</span>
//                     <span className="hidden md:block">Switchboard Name</span>
//                 </div>

//                 {/* Material */}
//                 <div className="px-3 py-3 md:px-4 border-r border-gray-700/50">Material</div>

//                 {/* Desktop: Type */}
//                 <div className="hidden md:block px-4 py-3 border-r border-gray-700/50">Type</div>

//                 {/* Switches */}
//                 <div className="px-3 py-3 md:px-4">Switches</div>
//             </div>

//             {/* --- DATA ROWS --- */}
//             <div>
//                 {switchboards.map((sb, sbIndex) => (
//                     <div key={sbIndex} 
//                          className="grid grid-cols-[1.2fr_0.8fr_2fr] md:grid-cols-[0.5fr_1.5fr_1fr_1fr_2fr] 
//                                     border-b border-gray-700/50 hover:bg-gray-800/50 transition-colors items-center min-h-[60px]">
                        
//                         {/* Desktop: SL */}
//                         <div className="hidden md:flex px-4 py-3 text-sm text-gray-500 font-mono border-r border-gray-700/30 h-full items-center">
//                             {String(sbIndex + 1).padStart(2, '0')}
//                         </div>

//                         {/* Mobile: Name + Type Stacked | Desktop: Name Only */}
//                         <div className="px-3 py-3 md:px-4 border-r border-gray-700/30 h-full flex flex-col justify-center">
//                             <span className="text-sm font-bold text-gray-200 leading-tight mb-1 md:mb-0">
//                                 {sb.switchboardName || `Board ${sbIndex + 1}`}
//                             </span>
//                             {/* Mobile Only: Type Badge */}
//                             <span className="md:hidden text-[9px] text-gray-400 uppercase bg-gray-800 px-1.5 py-0.5 rounded border border-gray-700 w-fit">
//                                 {sb.boardType || 'None'}
//                             </span>
//                         </div>

//                         {/* Material */}
//                         <div className="px-3 py-3 md:px-4 text-xs md:text-sm text-gray-300 capitalize border-r border-gray-700/30 h-full flex items-center">
//                             {sb.material}
//                         </div>

//                         {/* Desktop: Type */}
//                         <div className="hidden md:flex px-4 py-3 border-r border-gray-700/30 h-full items-center">
//                             <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-800 text-gray-300 border border-gray-700">
//                                 {sb.boardType || 'None'}
//                             </span>
//                         </div>

//                         {/* Switches */}
//                         <div className="px-3 py-3 md:px-4 h-full flex items-center">
//                             <SwitchesList switches={sb.switches} theme={theme} />
//                         </div>
//                     </div>
//                 ))}
//             </div>
//         </div>
//     );
// };

// const SwitchesList = ({ switches, theme }) => {
//     const validSwitches = switches.filter(sw => sw.type && sw.type !== 'N/A');
//     if (validSwitches.length === 0) return <span className="text-gray-600 italic text-[10px] md:text-xs">Empty</span>;
    
//     const dotColor = theme === 'green' ? 'bg-green-400' : 'bg-blue-400';

//     return (
//         <div className="flex flex-wrap gap-1.5">
//             {validSwitches.map((sw, i) => (
//                 <div key={i} className="bg-gray-800 text-gray-300 text-[9px] md:text-xs px-2 py-1 rounded border border-gray-700/80 flex items-center gap-1 shadow-sm whitespace-nowrap">
//                    <div className={`w-1 h-1 md:w-1.5 md:h-1.5 rounded-full ${sw.features?.rocker ? 'bg-purple-400' : dotColor}`}></div>
//                    <span className="font-medium">{sw.type}</span>
//                    {sw.features?.rocker && (
//                        <span className="text-[8px] bg-purple-500/20 text-purple-300 px-1 rounded border border-purple-500/30 ml-1">R</span>
//                    )}
//                 </div>
//             ))}
//         </div>
//     );
// };

// export default BOQPage;


// import React from 'react';
// import { useSelector } from 'react-redux';
// import { LayoutList, Zap, Home, Download, Link as LinkIcon } from 'lucide-react'; 

// // --- Utility function for data export (CSV format) ---
// const exportToCsv = (data, filename) => {
//     let csvContent = "Room,Category,Switchboard Name,Material,Type,Switches\n";

//     data.forEach(room => {
//         let isFirstRowForRoom = true;
//         const processBoards = (boards, categoryLabel) => {
//             if (!boards) return;
//             boards.forEach((sb, index) => {
//                 const switchList = sb.switches
//                     .filter(sw => sw.type && sw.type !== 'N/A')
//                     .map(sw => {
//                         const rockerText = sw.features?.rocker ? ' (Rocker)' : '';
//                         return `${sw.type}${rockerText}`;
//                     })
//                     .join(', ');

//                 const roomNameCell = isFirstRowForRoom ? room.location : "";
//                 csvContent += `"${roomNameCell}","${categoryLabel}","${sb.switchboardName || `Board ${index + 1}`}","${sb.material}","${sb.boardType || 'None'}","${switchList}"\n`;
//                 isFirstRowForRoom = false; 
//             });
//         };

//         processBoards(room.switchboards, "Main");
//         if (room.subLocation && room.subLocation.length > 0) {
//             room.subLocation.forEach(sub => {
//                 processBoards(sub.switchboards, "Attached");
//             });
//         }
//     });

//     const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
//     const link = document.createElement('a');
//     link.href = URL.createObjectURL(blob);
//     link.setAttribute('download', filename);
//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);
// };

// const BOQPage = () => {
//     const flatData = useSelector((state) => state.house.flatData);

//     const roomsWithData = flatData.filter(room => 
//         room.switchboards.length > 0 || (
//             room.subLocation && room.subLocation.some(sub => sub.switchboards && sub.switchboards.length > 0)
//         )
//     );
    
//     const handleDownload = () => {
//         exportToCsv(roomsWithData, 'Bill_of_Quantities_Export.csv');
//     };

//     return (
//         <div className="p-2 md:p-12 mt-20 bg-gray-900 min-h-screen text-white">
//             <div className="max-w-7xl mx-auto">
//                 {/* Header */}
//                 <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 md:mb-10 border-b border-gray-700 pb-4 md:pb-6 gap-4 px-2">
//                     <div>
//                         <h2 className="text-2xl md:text-4xl font-extrabold flex items-center gap-3 text-white tracking-tight">
//                             <LayoutList className="w-6 h-6 md:w-10 md:h-10 text-blue-500" /> 
//                             Bill of Quantities
//                         </h2>
//                         <p className="text-gray-400 mt-1 ml-1 text-xs md:text-base">Summary of all configured switchboards</p>
//                     </div>
                    
//                     {roomsWithData.length > 0 && (
//                         <button
//                             onClick={handleDownload}
//                             className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 md:px-6 md:py-2.5 rounded-lg transition-all flex items-center gap-2 font-bold shadow-lg hover:shadow-blue-500/20 active:scale-95 text-xs md:text-base w-full md:w-auto justify-center"
//                         >
//                             <Download size={16} /> Download
//                         </button>
//                     )}
//                 </div>

//                 {/* Content */}
//                 {roomsWithData.length === 0 ? (
//                     <div className="bg-gray-800/50 border border-gray-700 p-10 rounded-2xl text-center shadow-xl">
//                         <div className="bg-gray-700/50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
//                             <LayoutList className="text-gray-500 w-8 h-8" />
//                         </div>
//                         <h3 className="text-xl font-bold text-white mb-2">No Configuration Found</h3>
//                     </div>
//                 ) : (
//                     <div className="space-y-8 md:space-y-12">
//                         {roomsWithData.map((room, index) => (
//                             <RoomCard key={index} room={room} roomIndex={index} />
//                         ))}
//                     </div>
//                 )}
//             </div>
//         </div>
//     );
// };

// const RoomCard = ({ room, roomIndex }) => {
//     const attachedSwitchboards = room.subLocation?.[0]?.switchboards || [];
//     const hasMainBoards = room.switchboards.length > 0;
//     const hasAttachedBoards = attachedSwitchboards.length > 0;

//     if (!hasMainBoards && !hasAttachedBoards) return null;

//     return (
//         <div className="bg-gray-800 rounded-xl shadow-xl overflow-hidden border border-gray-700/50">
//             <div className="bg-gradient-to-r from-gray-800 to-gray-750 p-4 md:p-5 border-b border-gray-700 flex items-center gap-3">
//                 <div className="bg-blue-500/10 p-2 rounded-lg">
//                     <Home size={20} className="text-blue-400" />
//                 </div>
//                 <h3 className="text-xl md:text-2xl font-bold text-white tracking-wide">
//                     {room.location}
//                 </h3>
//             </div>

//             <div className="p-2 md:p-6 space-y-6 md:space-y-8">
//                 {hasMainBoards && (
//                     <TableGridSection
//                         title="Main Switchboards"
//                         icon={<Zap size={16} />}
//                         switchboards={room.switchboards}
//                         theme="blue"
//                     />
//                 )}

//                 {hasAttachedBoards && (
//                     <TableGridSection
//                         title="Attached Switchboards"
//                         icon={<LinkIcon size={16} />}
//                         switchboards={attachedSwitchboards}
//                         isAttached={true}
//                         theme="green"
//                     />
//                 )}
//             </div>
//         </div>
//     );
// };

// // --- RESPONSIVE GRID TABLE ---
// const TableGridSection = ({ title, icon, switchboards, theme }) => {
//     const themeStyles = {
//         blue: {
//             headerText: "text-blue-500",
//             iconBg: "bg-blue-500/10",
//             border: "border-blue-500/20",
//         },
//         green: {
//             headerText: "text-green-500",
//             iconBg: "bg-green-500/10",
//             border: "border-green-500/20",
//         }
//     };
//     const style = themeStyles[theme] || themeStyles.blue;

//     return (
//         <div className={`rounded-lg border ${style.border} overflow-hidden bg-gray-900/40`}>
            
//             {/* Section Title */}
//             <div className={`px-4 py-3 flex items-center gap-2 border-b ${style.border} bg-gray-800`}>
//                 <div className={`p-1 rounded ${style.iconBg} ${style.headerText}`}>
//                     {icon}
//                 </div>
//                 <h4 className={`font-bold text-xs md:text-sm uppercase tracking-wider ${style.headerText}`}>
//                     {title}
//                 </h4>
//             </div>

//             {/* --- HEADER ROW --- */}
//             {/* Grid Columns defined differently for Mobile (3 cols) vs Desktop (5 cols) */}
//             <div className="grid bg-gray-800/80 border-b border-gray-700 text-[10px] md:text-xs font-bold text-gray-400 uppercase tracking-wider
//                             grid-cols-[1.2fr_0.8fr_2fr] md:grid-cols-[0.5fr_1.5fr_1fr_1fr_2fr]">
                
//                 {/* Desktop: SL */}
//                 <div className="hidden md:block px-4 py-3 border-r border-gray-700/50">Sl.No</div>
                
//                 {/* Mobile: BOARD / TYPE | Desktop: Name */}
//                 <div className="px-3 py-3 md:px-4 border-r border-gray-700/50">
//                     <span className="md:hidden">Board / Type</span>
//                     <span className="hidden md:block">Switchboard Name</span>
//                 </div>

//                 {/* Material */}
//                 <div className="px-3 py-3 md:px-4 border-r border-gray-700/50">Material</div>

//                 {/* Desktop: Type */}
//                 <div className="hidden md:block px-4 py-3 border-r border-gray-700/50">Type</div>

//                 {/* Switches */}
//                 <div className="px-3 py-3 md:px-4">Switches</div>
//             </div>

//             {/* --- DATA ROWS --- */}
//             <div>
//                 {switchboards.map((sb, sbIndex) => (
//                     <div key={sbIndex} 
//                          className="grid grid-cols-[1.2fr_0.8fr_2fr] md:grid-cols-[0.5fr_1.5fr_1fr_1fr_2fr] 
//                                     border-b border-gray-700/50 hover:bg-gray-800/30 transition-colors items-center min-h-[60px]">
                        
//                         {/* Desktop: SL */}
//                         <div className="hidden md:flex px-4 py-3 text-sm text-gray-500 font-mono border-r border-gray-700/30 h-full items-center">
//                             {String(sbIndex + 1).padStart(2, '0')}
//                         </div>

//                         {/* Mobile: Name + Type Stacked | Desktop: Name Only */}
//                         <div className="px-3 py-3 md:px-4 border-r border-gray-700/30 h-full flex flex-col justify-center">
//                             <span className="text-sm font-bold text-white leading-tight mb-1 md:mb-0">
//                                 {sb.switchboardName || `Board ${sbIndex + 1}`}
//                             </span>
//                             {/* Mobile Only: Type Badge */}
//                             <span className="md:hidden text-[9px] text-gray-400 uppercase bg-gray-800 px-1.5 py-0.5 rounded border border-gray-700 w-fit">
//                                 {sb.boardType || 'None'}
//                             </span>
//                         </div>

//                         {/* Material */}
//                         <div className="px-3 py-3 md:px-4 text-xs md:text-sm text-gray-300 capitalize border-r border-gray-700/30 h-full flex items-center">
//                             {sb.material}
//                         </div>

//                         {/* Desktop: Type */}
//                         <div className="hidden md:flex px-4 py-3 border-r border-gray-700/30 h-full items-center">
//                             <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-800 text-gray-300 border border-gray-700">
//                                 {sb.boardType || 'None'}
//                             </span>
//                         </div>

//                         {/* Switches */}
//                         <div className="px-3 py-3 md:px-4 h-full flex items-center">
//                             <SwitchesList switches={sb.switches} theme={theme} />
//                         </div>
//                     </div>
//                 ))}
//             </div>
//         </div>
//     );
// };

// const SwitchesList = ({ switches, theme }) => {
//     const validSwitches = switches.filter(sw => sw.type && sw.type !== 'N/A');
//     if (validSwitches.length === 0) return <span className="text-gray-600 italic text-[10px] md:text-xs">Empty</span>;
    
//     const dotColor = theme === 'green' ? 'bg-green-400' : 'bg-blue-400';

//     return (
//         <div className="flex flex-wrap gap-1.5">
//             {validSwitches.map((sw, i) => (
//                 <div key={i} className="bg-gray-800 text-gray-300 text-[9px] md:text-xs px-2 py-1 rounded border border-gray-700/80 flex items-center gap-1 shadow-sm whitespace-nowrap">
//                    <div className={`w-1 h-1 md:w-1.5 md:h-1.5 rounded-full ${sw.features?.rocker ? 'bg-purple-400' : dotColor}`}></div>
//                    <span className="font-medium">{sw.type}</span>
//                    {sw.features?.rocker && (
//                        <span className="text-[8px] bg-purple-500/20 text-purple-300 px-1 rounded border border-purple-500/30 ml-1">R</span>
//                    )}
//                 </div>
//             ))}
//         </div>
//     );
// };

// export default BOQPage;





















// import React from 'react';
// import { useSelector } from 'react-redux';
// import { LayoutList, Zap, Home, Download, Box, Layers, ToggleLeft, Link as LinkIcon } from 'lucide-react';

// // --- Utility function for data export (CSV format) ---
// const exportToCsv = (data, filename) => {
//     let csvContent = "Room,Category,Switchboard Name,Material,Type,Switches\n";

//     data.forEach(room => {
//         let isFirstRowForRoom = true;

//         const processBoards = (boards, categoryLabel) => {
//             if (!boards) return;
//             boards.forEach((sb, index) => {
//                 const switchList = sb.switches
//                     .filter(sw => sw.type && sw.type !== 'N/A')
//                     .map(sw => {
//                         const rockerText = sw.features?.rocker ? ' (Rocker)' : '';
//                         return `${sw.type}${rockerText}`;
//                     })
//                     .join(', ');

//                 const roomNameCell = isFirstRowForRoom ? room.location : "";
//                 csvContent += `"${roomNameCell}","${categoryLabel}","${sb.switchboardName || `Board ${index + 1}`}","${sb.material}","${sb.boardType || 'None'}","${switchList}"\n`;
//                 isFirstRowForRoom = false;
//             });
//         };

//         processBoards(room.switchboards, "Main");
//         if (room.subLocation && room.subLocation.length > 0) {
//             room.subLocation.forEach(sub => {
//                 processBoards(sub.switchboards, "Attached");
//             });
//         }
//     });

//     const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
//     const link = document.createElement('a');
//     link.href = URL.createObjectURL(blob);
//     link.setAttribute('download', filename);
//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);
// };

// const BOQPage = () => {
//     const flatData = useSelector((state) => state.house.flatData);

//     const roomsWithData = flatData.filter(room =>
//         room.switchboards.length > 0 || (
//             room.subLocation && room.subLocation.some(sub => sub.switchboards && sub.switchboards.length > 0)
//         )
//     );

//     const handleDownload = () => {
//         exportToCsv(roomsWithData, 'Bill_of_Quantities_Export.csv');
//     };

//     return (
//         <div className="p-4 md:p-12 mt-20 bg-gray-900 min-h-screen text-white">
//             <div className="max-w-7xl mx-auto">
//                 {/* Page Header */}
//                 <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 border-b border-gray-700 pb-6 gap-4">
//                     <div>
//                         <h2 className="text-3xl md:text-4xl font-extrabold flex items-center gap-3 text-white tracking-tight">
//                             <LayoutList className="w-8 h-8 md:w-10 md:h-10 text-blue-500" />
//                             Bill of Quantities
//                         </h2>
//                         <p className="text-gray-400 mt-1 ml-1 text-sm md:text-base">Summary of all configured switchboards and components</p>
//                     </div>

//                     {roomsWithData.length > 0 && (
//                         <button
//                             onClick={handleDownload}
//                             className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg transition-all flex items-center gap-2 font-bold shadow-lg hover:shadow-blue-500/20 active:scale-95 text-sm md:text-base w-full md:w-auto justify-center"
//                         >
//                             <Download size={18} /> Export CSV
//                         </button>
//                     )}
//                 </div>

//                 {/* Content */}
//                 {roomsWithData.length === 0 ? (
//                     <div className="bg-gray-800/50 border border-gray-700 p-10 rounded-2xl text-center shadow-xl">
//                         <div className="bg-gray-700/50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
//                             <LayoutList className="text-gray-500 w-8 h-8" />
//                         </div>
//                         <h3 className="text-xl font-bold text-white mb-2">No Configuration Found</h3>
//                         <p className="text-gray-400">Start by adding rooms and configuring switchboards to generate your BOQ.</p>
//                     </div>
//                 ) : (
//                     <div className="space-y-12">
//                         {roomsWithData.map((room, index) => (
//                             <RoomCard key={index} room={room} roomIndex={index} />
//                         ))}
//                     </div>
//                 )}
//             </div>
//         </div>
//     );
// };

// const RoomCard = ({ room, roomIndex }) => {
//     const attachedSwitchboards = room.subLocation?.[0]?.switchboards || [];
//     const hasMainBoards = room.switchboards.length > 0;
//     const hasAttachedBoards = attachedSwitchboards.length > 0;

//     if (!hasMainBoards && !hasAttachedBoards) return null;

//     return (
//         <div className="bg-gray-800 rounded-2xl shadow-xl overflow-hidden border border-gray-700/50">
//             {/* Room Header Strip */}
//             <div className="bg-gradient-to-r from-gray-800 to-gray-750 p-5 border-b border-gray-700 flex items-center gap-3">
//                 <div className="bg-blue-500/10 p-2 rounded-lg">
//                     <Home size={24} className="text-blue-400" />
//                 </div>
//                 <h3 className="text-2xl font-bold text-white tracking-wide">
//                     {room.location}
//                 </h3>
//             </div>

//             <div className="p-6 space-y-8">
//                 {hasMainBoards && (
//                     <TableSection
//                         title="Main Switchboards"
//                         icon={<Zap size={18} />}
//                         switchboards={room.switchboards}
//                         theme="blue" // Changed theme to blue
//                     />
//                 )}

//                 {hasAttachedBoards && (
//                     <TableSection
//                         title="Attached Switchboards"
//                         icon={<LinkIcon size={18} />}
//                         switchboards={attachedSwitchboards}
//                         isAttached={true}
//                         theme="green"
//                     />
//                 )}
//             </div>
//         </div>
//     );
// };

// const TableSection = ({ title, icon, switchboards, theme, isAttached = false }) => {
//     // Theme configurations for styling headers
//     const themeStyles = {
//         yellow: {
//             headerBg: "bg-yellow-500/10",
//             headerText: "text-yellow-500",
//             borderColor: "border-yellow-500/20",
//             iconColor: "text-yellow-400"
//         },
//         green: {
//             headerBg: "bg-green-500/10",
//             headerText: "text-green-500",
//             borderColor: "border-green-500/20",
//             iconColor: "text-green-400"
//         },
//         blue: { // Added blue theme configuration
//             headerBg: "bg-blue-500/10",
//             headerText: "text-blue-500",
//             borderColor: "border-blue-500/20",
//             iconColor: "text-blue-400"
//         }
//     };

//     const style = themeStyles[theme] || themeStyles.yellow; // Fallback to yellow if theme is not found

//     // Fixed Widths for Columns to ensure alignment across tables
//     const colWidths = {
//         sl: "w-[5%] min-w-[50px]",
//         name: "w-[25%] min-w-[150px]",
//         material: "w-[15%] min-w-[100px]",
//         type: "w-[15%] min-w-[100px]",
//         switches: "w-[40%] min-w-[200px]"
//     };

//     const headerClass = `px-4 py-3 text-xs font-bold uppercase tracking-wider text-gray-400 bg-gray-900/40 text-left border-b border-gray-700`;
//     const cellClass = "px-4 py-4 text-sm border-b border-gray-700/50 align-top";

//     return (
//         <div className={`rounded-xl border ${style.borderColor} overflow-hidden`}>
//             {/* Structured Section Header */}
//             <div className={`${style.headerBg} px-4 py-3 flex items-center gap-2 border-b ${style.borderColor}`}>
//                 <div className={style.iconColor}>{icon}</div>
//                 <h4 className={`font-bold text-sm uppercase tracking-wider ${style.headerText}`}>
//                     {title}
//                 </h4>
//             </div>

//             {/* Mobile Cards View */}
//             <div className="md:hidden bg-gray-800 p-4 space-y-4">
//                 {switchboards.map((sb, sbIndex) => (
//                     <MobileCard key={sbIndex} sb={sb} index={sbIndex} theme={theme} />
//                 ))}
//             </div>

//             {/* Desktop Table View */}
//             <div className="hidden md:block w-full overflow-x-auto bg-gray-800">
//                 <table className="w-full border-collapse">
//                     <thead>
//                         <tr>
//                             <th className={`${headerClass} ${colWidths.sl}`}>Sl.No</th>
//                             <th className={`${headerClass} ${colWidths.name}`}>Switchboard Name</th>
//                             <th className={`${headerClass} ${colWidths.material}`}>Material</th>
//                             <th className={`${headerClass} ${colWidths.type}`}>Type</th>
//                             <th className={`${headerClass} ${colWidths.switches}`}>Configured Switches</th>
//                         </tr>
//                     </thead>
//                     <tbody>
//                         {switchboards.map((sb, sbIndex) => (
//                             <tr key={sbIndex} className="hover:bg-gray-700/20 transition-colors">
//                                 <td className={`${cellClass} text-gray-500 font-mono`}>
//                                     {String(sbIndex + 1).padStart(2, '0')}
//                                 </td>
//                                 <td className={`${cellClass} font-medium text-white`}>
//                                     {sb.switchboardName || `Switchboard ${sbIndex + 1}`}
//                                 </td>
//                                 <td className={`${cellClass} text-gray-300 capitalize`}>
//                                     {sb.material}
//                                 </td>
//                                 <td className={`${cellClass}`}>
//                                     <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-700 text-gray-300 border border-gray-600">
//                                         {sb.boardType || 'None'}
//                                     </span>
//                                 </td>
//                                 <td className={`${cellClass}`}>
//                                     <SwitchesList switches={sb.switches} />
//                                 </td>
//                             </tr>
//                         ))}
//                     </tbody>
//                 </table>
//             </div>
//         </div>
//     );
// };

// // Component for Mobile Card View
// const MobileCard = ({ sb, index, theme }) => {
//     const accentColor = theme === 'yellow' ? 'border-l-yellow-500' : theme === 'green' ? 'border-l-green-500' : 'border-l-blue-500';

//     return (
//         <div className={`bg-gray-700/20 rounded-lg p-4 border border-gray-600/50 border-l-4 ${accentColor} shadow-sm`}>
//             <div className="flex justify-between items-start mb-3">
//                 <div>
//                     <span className="text-xs text-gray-500 font-mono block mb-1">#{String(index + 1).padStart(2, '0')}</span>
//                     <h5 className="font-bold text-white text-base">{sb.switchboardName || `Switchboard ${index + 1}`}</h5>
//                 </div>
//                 <span className="text-xs bg-gray-700 px-2 py-1 rounded text-gray-300 border border-gray-600">
//                     {sb.boardType}
//                 </span>
//             </div>

//             <div className="grid grid-cols-2 gap-4 mb-4 text-xs text-gray-400">
//                 <div className="bg-gray-900/30 p-2 rounded">
//                     <span className="block uppercase text-[10px] opacity-70">Material</span>
//                     <span className="text-gray-200 capitalize">{sb.material}</span>
//                 </div>
//             </div>

//             <div className="space-y-2">
//                 <div className="text-[10px] uppercase text-gray-500 font-bold flex items-center gap-1">
//                     <Layers size={12} /> Switches
//                 </div>
//                 <div className="bg-gray-900/20 p-2 rounded border border-gray-700/30">
//                     <SwitchesList switches={sb.switches} />
//                 </div>
//             </div>
//         </div>
//     );
// };

// const SwitchesList = ({ switches }) => {
//     const validSwitches = switches.filter(sw => sw.type && sw.type !== 'N/A');
//     if (validSwitches.length === 0) return <span className="text-gray-500 italic text-xs">No switches configured</span>;

//     return (
//         <div className="flex flex-wrap gap-2">
//             {validSwitches.map((sw, i) => (
//                 <div key={i} className="group relative bg-gray-700/50 hover:bg-gray-700 text-gray-200 text-xs pl-2 pr-3 py-1 rounded-md flex items-center gap-2 border border-gray-600/50 transition-all">
//                     <div className={`w-1.5 h-1.5 rounded-full ${sw.features?.rocker ? 'bg-purple-400' : 'bg-blue-400'}`}></div>
//                     <span className="font-medium">{sw.type}</span>
//                     {sw.features?.rocker && (
//                         <span className="text-[9px] bg-purple-500/20 text-purple-300 px-1 rounded border border-purple-500/30">Rocker</span>
//                     )}
//                 </div>
//             ))}
//         </div>
//     );
// };

// export default BOQPage;