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







import React from 'react';
import { useSelector } from 'react-redux';
import { LayoutList, Zap, Home, Download } from 'lucide-react'; 

// --- Utility function for data export (CSV format) ---
const exportToCsv = (data, filename) => {
    // Flatten the data into rows
    let csvContent = "Room,Board Type,Switchboard Name,Material,Type,Switch ID,Switch Type,Rocker\n";

    data.forEach(room => {
        // Handle Main Switchboards
        room.switchboards.forEach(sb => {
            sb.switches.filter(sw => sw.type && sw.type !== 'N/A').forEach(sw => {
                csvContent += `"${room.location}","Main","${sb.switchboardName || 'N/A'}","${sb.material}","${sb.boardType || 'none'}","${sw.id}","${sw.type}","${sw.features?.rocker ? 'Yes' : 'No'}"\n`;
            });
        });

        // Handle Attached Switchboards
        room.subLocation?.[0]?.switchboards.forEach(sb => {
            sb.switches.filter(sw => sw.type && sw.type !== 'N/A').forEach(sw => {
                csvContent += `"${room.location}","Attached","${sb.switchboardName || 'N/A'}","${sb.material}","${sb.boardType || 'none'}","${sw.id}","${sw.type}","${sw.features?.rocker ? 'Yes' : 'No'}"\n`;
            });
        });
    });

    // Create a blob and trigger download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};
// ----------------------------------------------------


const BOQPage = () => {
    const flatData = useSelector((state) => state.house.flatData);

    const roomsWithData = flatData.filter(room => 
        room.switchboards.length > 0 || (
            room.subLocation && room.subLocation.some(sub => sub.switchboards && sub.switchboards.length > 0)
        )
    );
    
    // Handler to initiate the download
    const handleDownload = () => {
        exportToCsv(roomsWithData, 'Bill_of_Quantities_Export.csv');
    };

    return (
        <div className="p-8 md:p-12 mt-20 bg-gray-900 min-h-screen text-white">
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-center mb-8 border-b border-gray-700 pb-4">
                    <h2 className="text-4xl font-extrabold flex items-center gap-3 text-blue-400">
                        <LayoutList size={36} /> Bill of Quantities (BOQ)
                    </h2>
                    
                    {/* --- DOWNLOAD BUTTON --- */}
                    {roomsWithData.length > 0 && (
                        <button
                            onClick={handleDownload}
                            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2 font-semibold shadow-md"
                        >
                            <Download size={20} /> Download
                        </button>
                    )}
                    {/* --------------------------- */}
                </div>

                {roomsWithData.length === 0 ? (
                    <div className="bg-gray-800 p-6 rounded-xl text-center shadow-lg">
                        <p className="text-gray-400">No configured switchboards found in any room.</p>
                    </div>
                ) : (
                    roomsWithData.map((room, index) => (
                        <RoomCard key={index} room={room} roomIndex={index} />
                    ))
                )}
            </div>
        </div>
    );
};

// --- Sub-Component for Room Display ---

const RoomCard = ({ room, roomIndex }) => {
    const attachedSwitchboards = room.subLocation?.[0]?.switchboards || [];
    const hasMainBoards = room.switchboards.length > 0;
    const hasAttachedBoards = attachedSwitchboards.length > 0;

    if (!hasMainBoards && !hasAttachedBoards) {
        return null;
    }

    return (
        <div className="mb-10 p-6 bg-gray-800 rounded-xl shadow-2xl border border-gray-700">
            
            <h3 className="text-2xl font-bold mb-4 flex items-center gap-2 text-white border-b border-blue-500/50 pb-2">
                <Home size={24} className="text-blue-400" /> {room.location}
            </h3>

            {hasMainBoards && (
                <TableSection
                    title="Main Switchboards"
                    switchboards={room.switchboards}
                    sectionColor="text-yellow-400"
                />
            )}

            {hasAttachedBoards && (
                <TableSection
                    title="Attached Switchboards"
                    switchboards={attachedSwitchboards}
                    isAttached={true}
                    sectionColor="text-green-400"
                />
            )}
        </div>
    );
};


// --- Sub-Component for Table Structure ---

const TableSection = ({ title, switchboards, sectionColor, isAttached = false }) => {
    
    // Refined table styles for better separation and look
    const headerClass = "px-4 py-2 border-b border-gray-600 font-bold uppercase tracking-wider text-xs";
    const cellClass = "px-4 py-3 border-b border-gray-700 text-sm";
    
    return (
        <div className={`mt-6 ${isAttached ? 'pt-4 border-t border-gray-700' : ''}`}>
            <h4 className={`text-xl font-semibold mb-3 ${sectionColor} flex items-center gap-2`}>
                <Zap size={20} /> {title}
            </h4>
            
            <table className="table-auto w-full border-separate border-spacing-y-2 text-left">
                <thead>
                    <tr className="bg-gray-700 rounded-lg shadow-inner">
                        <th className={headerClass + " rounded-tl-lg"}>Sl.no</th>
                        <th className={headerClass}>Switchboard Name</th>
                        <th className={headerClass}>Material</th>
                        <th className={headerClass}>Type</th>
                        <th className={headerClass + " rounded-tr-lg w-1/3"}>Switches (Type)</th> {/* 💡 UPDATED HEADER TEXT */}
                    </tr>
                </thead> 
                <tbody> 
                    {switchboards.map((sb, sbIndex) => (
                        <tr key={sb.id || sbIndex} className="bg-gray-700 hover:bg-gray-600 transition-colors duration-200 rounded-lg shadow-md">
                            <td className={cellClass + " rounded-l-lg"}>{sbIndex + 1}</td>
                            <td className={cellClass}>
                                <span className="font-medium text-white">
                                    {sb.switchboardName || `Switchboard ${sbIndex + 1}`}
                                </span>
                            </td>
                            <td className={cellClass + " capitalize"}>{sb.material}</td>
                            <td className={cellClass + " capitalize"}>{sb.boardType || 'none'}</td>
                            <td className={cellClass + " rounded-r-lg"}>
                                {/* Calls updated SwitchesList for cleaner output */}
                                <SwitchesList switches={sb.switches} />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};


// Sub-Component for Switches List

const SwitchesList = ({ switches }) => {
    const validSwitches = switches.filter(sw => sw.type && sw.type !== 'N/A');
    
    if (validSwitches.length === 0) {
        return <p className="text-gray-400 italic text-xs">None</p>;
    }
    
    // Use an unordered list (<ul>) for vertical separation
    //  Only display the switch type (name)
    return (
        <ul className="list-none space-y-0.5 p-0">
            {validSwitches.map((sw, i) => (
                <li key={sw.id || i} className="text-gray-300 text-xs font-mono tracking-tight">
                    {/*  Only display the Type (Switch Name) */}
                    {sw.type} 
                    {sw.features?.rocker && <span className="text-blue-400 ml-1">(Rocker)</span>}
                </li>
            ))}
        </ul>
    );
};

export default BOQPage;