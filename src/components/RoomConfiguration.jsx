
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, Plus, ChevronLeft } from 'lucide-react';
// import { RootState } from '../store/store';
import SwitchboardConfig from './SwitchboardConfig';
import { setCurrentRoom, addRoom } from '../store/houseSlice';
// import { FlatData, HouseType } from '../store/types';
import { useRef } from 'react';
import { deleteRoom } from '../store/houseSlice';
import { DEFAULT_ROOMS } from '../components/constants/defaultRooms';
import { Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom'; 
import { useLocation } from "react-router-dom";
import axios from 'axios';
import { clearFlatData} from '../store/houseSlice';


// interface RoomConfigurationProps {
//   houseType: HouseType;
//   onBack: () => void; 
// }

const RoomConfiguration= ({ houseType, onBack }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate(); 
  const location = useLocation();

  const currentRoom = useSelector((state) => state.house.currentRoom);
  const flatData = useSelector((state) => state.house.flatData);
  const [showAll, setShowAll] = useState(false);

  // prefer selectedEmail from location.state (employee flow), else use logged-in user email
  const authUserEmail = useSelector((state) => state.auth.user?.email);
  // prefer selectedEmail from location.state (employee flow) else logged-in user email
  const selectedEmailFromState = location.state?.selectedEmail;
  const effectiveEmail = location.state?.selectedEmail ?? authUserEmail;
  // you still have selectedHomeId & selectedEmail available if needed:
  const selectedEmail = location.state?.selectedEmail;
  const selectedHomeId = location.state?.selectedHomeId;

  const role = location.state?.selectedRole || localStorage.getItem("selectedRole");

  const initializedRef = useRef(false);
  useEffect(() => {
        // Avoid running twice (React StrictMode) — we still want to run on mount once
    if (initializedRef.current) return;
    initializedRef.current = true;
    // helper for adding one room object to Redux
    const addRoomToRedux = (room) => {
      const newRoom= {
        name: room.location,
        location: room.location,
        switchboards: room.switchboards || [],
        subLocation: room.subLocation || [],
      };
      dispatch(addRoom(newRoom));
    };

    const addDefaultRooms = () => {
      if (houseType === 'Custom') return;
      const defaultRooms = [
        'Living Room',
        'Master Bedroom',
        ...(houseType === '2BHK' || houseType === '3BHK' || houseType === '4BHK' ? ['Bedroom 2'] : []),
        ...(houseType === '3BHK' || houseType === '4BHK' ? ['Bedroom 3'] : []),
        ...(houseType === '4BHK' ? ['Bedroom 4'] : []),
        'Kitchen',
        'Bathroom'
      ];

      dispatch(clearFlatData());
      defaultRooms.forEach(roomLocation => {
        const newRoom = {
          name: roomLocation,
          location: roomLocation,
          switchboards: [],
          subLocation: []
        };
        dispatch(addRoom(newRoom));
      });
      setShowAll(true);
    };
  
    const loadRooms = async () => {
      try {
        // If we don't have an email, fallback to defaults (employee might use location.state.selectedEmail)
        if (!effectiveEmail) {
          console.log('RoomConfiguration: no effectiveEmail, using defaults if needed');
          if (flatData.length === 0) addDefaultRooms();
          return;
        }

        console.log('RoomConfiguration: fetching server rooms for', effectiveEmail);
        const res = await axios.get(`${import.meta.env.VITE_APP_API_URL}/configurator/get_user_data.php?email=${effectiveEmail}`);
        const userData = res.data;
        console.log('RoomConfiguration: fetched userData', userData);
        if (!userData) {
          console.warn('No data returned from server for', effectiveEmail, res?.data);
        }
      
        const flatConfigs = userData?.flat_configs ?? [];

        if (flatConfigs.length > 0) {
          // Replace whatever is in Redux with server rooms (clear then add)
          dispatch(clearFlatData());

          // iterate server-provided flatConfigs -> FlatData
           // Add every FlatData entry returned by server
          flatConfigs.forEach((fc) => {
            (fc.FlatData || []).forEach((room) => {
              // add each server room into Redux
              addRoomToRedux(room);
            });
          });

          // if no currentRoom selected, pick the first server room
          // if (!currentRoom) {
            const firstRoom = flatConfigs[0]?.FlatData?.[0]?.location;
            if (firstRoom) {
              dispatch(setCurrentRoom(firstRoom));
            }
          // }

          setShowAll(true);
          console.log('RoomConfiguration: loaded rooms from server, count:', flatData.length);
          return;
        }

        // If server returned no rooms, and Redux empty, add defaults
        if (flatData.length === 0) {
          addDefaultRooms();
        }
      } catch (err) {
        console.error('Error fetching user data:', err);
        // On fetch failure, fall back to defaults if nothing exists
        if (flatData.length === 0) {
          addDefaultRooms();
        }
      }
    };

    loadRooms();
    // run when effectiveEmail or houseType changes
  }, [dispatch, houseType, effectiveEmail]); // intentionally not depending on flatData to avoid loops

  const handleAddRoom = (roomName) => {
    const newRoom = {
      name: roomName,
      location: roomName,
      switchboards: [],
      subLocation: []
    };
    dispatch(addRoom(newRoom));
  };

  const handleAddCustomRoom = () => {
    const roomLocation = prompt('Enter room location:');
    if (roomLocation && !flatData.some(room => room.location.toLowerCase() === roomLocation.toLowerCase())) {
      const newRoom= {
        name: roomLocation,
        location: roomLocation,
        switchboards: [],
        subLocation: []
      };
      dispatch(addRoom(newRoom));
      setShowAll(true);
    } else if (roomLocation) {
      alert('A room with this location already exists. Please choose a different location.');
    }
  };

  const handleRoomSelect = (location) => {
    dispatch(setCurrentRoom(location));
    setShowAll(false);
  };

  const handleDeleteRoom = (location) => {
    if (window.confirm(`Are you sure you want to delete "${location}"?`)) {
      dispatch(deleteRoom(location));
    }
  };

  return (
    <div
      className="
        grid grid-cols-[250px_1fr]
        h-dvh
        overflow-auto
        bg-gray-900 text-white
      "
    >
      {/* Sidebar */}
      <aside className="bg-gray-800 py-6 px-4">
        <button
          onClick={onBack}
          className="flex items-center text-white mb-4 hover:text-blue-400 transition-colors"
        >
          <ChevronLeft className="mr-2" />
          Back to House Types
        </button>

        <h2 className="text-xl text-white font-bold mb-4">{houseType}</h2>

        <div className="flex flex-col space-y-2 overflow-y-auto max-h-[75vh] pr-1">
          {flatData.map(room => (
            <motion.div
              key={room.location}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className={`flex items-center justify-between px-3 py-2 rounded-lg transition-all duration-200 cursor-pointer ${
                currentRoom === room.location && !showAll
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-300 hover:bg-gray-700'
              }`}
              onClick={() => handleRoomSelect(room.location)}
            >
              <div className="flex items-center gap-2">
                <Home size={18} />
                <span>{room.location}</span>
              </div>

              {!DEFAULT_ROOMS.includes(room.location) && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteRoom(room.location);
                  }}
                  className="text-red-500 hover:text-red-700"
                  title="Delete Room"
                >
                  <Trash2 size={16} />
                </button>
              )}
            </motion.div>
          ))}

          <button
            onClick={handleAddCustomRoom}
            className="flex items-center px-3 py-2 rounded-lg text-gray-300 hover:bg-gray-700 transition-colors"
          >
            <Plus className="mr-2" size={18} />
            Add Room
          </button>
          {role === 'employee' && (
            <button
              onClick={() => navigate('/employee')}
              className="mt-4 flex items-center justify-center bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-4 py-2 rounded-lg shadow-md transition-colors"
            >
              <ChevronLeft className="mr-2" size={18} />
              Back to Overview
            </button>
          )}
        </div>
      </aside>

      {/* Main Config Section */}
      <main className="flex-1 flex flex-col p-6 mt-10 overflow-y-auto bg-white bg-opacity-10 backdrop-blur-md rounded-lg">
        <div className="flex justify-between items-center mb-4 px-4">
          <div className="w-1/3" />
          <div className="w-1/3 flex justify-center">
            {flatData.length > 0 && (
              <button
                onClick={() => setShowAll(prev => !prev)}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                {showAll ? 'Back to Single Room View' : 'Show All Rooms'}
              </button>
            )}
          </div>
          <div className="w-1/3" />
        </div>

        <AnimatePresence mode="wait">
          {showAll ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              {flatData.map(room => (
                <motion.div
                  key={room.location}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white bg-opacity-10 backdrop-blur-md rounded-xl shadow p-4 text-white"
                >
                  <h3 className="text-lg font-bold mb-2">{room.location}</h3>
                  <SwitchboardConfig roomName={room.location} />
                </motion.div>
              ))}
            </motion.div>
          ) : currentRoom ? (
            <motion.div
              key={currentRoom}
              layout
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="text-white"
            >
              <SwitchboardConfig roomName={currentRoom} />
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="h-full flex items-center justify-center text-gray-200"
            >
              {flatData.length === 0 ? (
                <div className="text-center">
                  <h3 className="text-xl mb-4">Start by adding a room to your house</h3>
                  <button
                    onClick={handleAddCustomRoom}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-colors"
                  >
                    <Plus className="inline mr-2" size={20} />
                    Add First Room
                  </button>
                </div>
              ) : (
                'Select a room to configure switchboards'
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default RoomConfiguration;
