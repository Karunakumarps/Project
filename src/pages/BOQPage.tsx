import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store/store';

const BOQPage: React.FC = () => {
  // const boqData = useSelector((state: RootState) => state.boq.data);
  const boqData = useSelector((state: RootState) => state.house.flatData); //  not from boq.data


  return (
    <div className="p-6 mt-24 bg-gray-900 min-h-screen text-white">
      <h2 className="text-3xl font-bold mb-6 text-white">Bill of Quantities (BOQ)</h2>
      {boqData.length === 0 ? (
        <p>No data available.</p>
      ) : (
        boqData.map((room, index) => (
          <div key={index} className="mb-8 border-b border-gray-700 pb-6">
            <h3 className="text-2xl font-semibold mb-2">{room.location}</h3>
            <p className="text-sm mb-4">Type: <span className="italic">{room.type}</span></p>

            {/* Main Switchboards */}
            <h4 className="text-lg font-semibold mb-1">Main Switchboards</h4>
            {room.switchboards.length === 0 ? (
              <p className="text-gray-400 mb-3">None</p>
            ) : (
              <table className="table-auto border-collapse w-full mb-4 text-sm text-left">
                <thead>
                  <tr className="bg-gray-800 text-white">
                    <th className="border px-4 py-2">Sl.no</th>
                    <th className="border px-4 py-2">Switchboard</th>
                    <th className="border px-4 py-2">Material</th>
                    <th className="border px-4 py-2">Type</th>
                    <th className="border px-4 py-2">Switches</th>
                  </tr>
                </thead>
                <tbody>
                  {room.switchboards.map((sb, sbIndex) => (
                    <tr key={sbIndex} className="bg-gray-700">
                      <td className="border px-4 py-2">{sbIndex + 1}</td>
                      <td className="border px-4 py-2">{sb.switchboardName || `Switchboard ${sbIndex + 1}`}</td>
                      <td className="border px-4 py-2">{sb.material}</td>
                      <td className="border px-4 py-2">{sb.boardType|| 'none'}</td>
                      <td className="border px-4 py-2">
                        {sb.switches.filter(sw => sw.type && sw.type !== 'N/A').length === 0 ? (
                          <p className="text-gray-400 italic">No valid switches</p>
                        ) : (
                          <ul className="list-disc pl-4">
                            {sb.switches
                              .filter(sw => sw.type && sw.type !== 'N/A')
                              .map((sw, i) => (
                                <li key={i}>
                                  ID: {sw.id}, Type: {sw.type}
                                </li>
                              ))}
                          </ul>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {/* Attached Switchboards */}
            <h4 className="text-lg font-semibold mb-1">Attached Switchboards</h4>
            {room.subLocation.length === 0 ? (
              <p className="text-gray-400">None</p>
            ) : (
              room.subLocation.map((attached, attachedIndex) => (
                <div key={attachedIndex} className="mb-4 ml-4">
                  <p className="italic font-medium mb-2">Attached to: {attached.location}</p>
                  <table className="table-auto border-collapse w-full text-sm text-left">
                    <thead>
                      <tr className="bg-gray-800 text-white">
                        <th className="border px-4 py-2">Sl.no</th>
                        <th className="border px-4 py-2">Switchboard</th>
                        <th className="border px-4 py-2">Material</th>
                        <th className="border px-4 py-2">Type</th>
                        <th className="border px-4 py-2">Switches</th>
                      </tr>
                    </thead>
                    <tbody>
                      {attached.switchboards.map((sb, sbIndex) => (
                        <tr key={sbIndex} className="bg-gray-700">
                          <td className="border px-4 py-2">{sbIndex + 1}</td>
                          <td className="border px-4 py-2">{sb.switchboardName || `Switchboard ${sbIndex + 1}`}</td>
                          <td className="border px-4 py-2">{sb.material}</td>
                          <td className="border px-4 py-2">{sb.boardType|| 'none'}</td>
                          <td className="border px-4 py-2">
                            {sb.switches.filter(sw => sw.type && sw.type !== 'N/A').length === 0 ? (
                              <p className="text-gray-400 italic">No valid switches</p>
                            ) : (
                              <ul className="list-disc pl-4">
                                {sb.switches
                                  .filter(sw => sw.type && sw.type !== 'N/A')
                                  .map((sw, i) => (
                                    <li key={i}>
                                      ID: {sw.id}, Type: {sw.type}
                                    </li>
                                  ))}
                              </ul>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ))
            )}
          </div>
        ))
      )}
    </div>
  );
};

export default BOQPage;
