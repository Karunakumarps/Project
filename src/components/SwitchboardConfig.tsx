import { useRef } from 'react'; 
import React, { useState,useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Plus } from 'lucide-react';
import { RootState } from '../store/store';
import axios from 'axios';
import { clearFlatData,  loadHouseDataFromServer } from '../store/houseSlice';
import { useLocation } from 'react-router-dom';

//import {setFlatData} from '../store/houseSlice';
//import { FlatData } from '../store/types';
import {   
  addSwitchboard,
  setFlatData,
  removeSwitchboard,
  addSwitch,
  removeSwitch,
  updateBoardType,
  updateSwitchFeatures,
  updateBoardMaterial,
} from '../store/houseSlice';
import { Switchboard,FlatData, Switch, BoardType } from '../store/types';
import SwitchboardList from './SwitchboardList';
//import { Button, Menu, MenuItem, TextField } from '@mui/material';


// Convert Backend -> UI (IDs start from 1)
function normalizeFromBackend(flatData: any[]) {
  return flatData.map((room) => ({
    ...room,
    switchboards: room.switchboards.map((sb: any, idx: number) => ({
      ...sb,
      id: String(idx + 1),
    })),
    subLocation: room.subLocation?.map((sub: any) => ({
      ...sub,
      switchboards: sub.switchboards?.map((sb: any, idx: number) => ({
        ...sb,
        id: String(idx + 1),
      })) || [],
    })) || [],
  }));
}

interface SwitchboardConfigProps {
  roomId? : string | number;
  roomName: string;
  isAttached?: boolean;
}

const SwitchboardConfig: React.FC<SwitchboardConfigProps> = ({
  roomName,
  isAttached = false,
}) => {
  const dispatch = useDispatch();
  const lastFetchedEmail = useRef<string | null>(null);
   const rooms = useSelector((state: RootState) => 
    state.house.flatData.map(room => room.location)
  );
const user = useSelector((state: RootState) => state.auth.user); 
  const flatData = useSelector((state: RootState) => state.house.flatData); 
  const location = useLocation();
// const selectedEmailFromState = location.state?.selectedEmail;
// const authUserEmail = user?.email;
const selectedEmailFromState = (location.state as any)?.selectedEmail as string | undefined;
  const authUserEmail = (user && (user.email as string)) ?? undefined;
   // Log current Redux state and roomName for debugging
   console.log('Redux flatData:', flatData);
   console.log('roomName prop:', roomName);
   // Find the room in the Redux store (default data or overridden by server)
  const room = useSelector((state: RootState) =>
    state.house.flatData.find((r) => r.location === roomName||r.name === roomName)
  );

  // State for saved configuration from server

  const [configLoading, setConfigLoading] = useState<boolean>(true);
  const [configError, setConfigError] = useState<string>('');
const handleBoardMaterialChange = (
  boardId: string,
  newMaterial: 'plastic' | 'wood' | 'glass',
  isAttached: boolean = false
) => {
  dispatch(updateBoardMaterial({
    location: roomName,
    switchboardId: boardId,
    material: newMaterial,
    isAttached
  }));
};


    //Fetch saved configuration from server using user's email
    useEffect(() => {
      // if (!user?.email) {
      //   //console.error("User email not available.");
      //   setConfigError("User email not available.");
      //   setConfigLoading(false);
      //   return;
      // }
       const targetEmail = selectedEmailFromState ?? authUserEmail;
  if (!targetEmail) {
    setConfigError("User email not available.");
    setConfigLoading(false);
    return;
  }

  // optional: skip fetch if store already has this room
  if (flatData && flatData.length > 0 && flatData.some(r => r.location === roomName)) {
    setConfigLoading(false);
    return;
  }

  let cancelled = false;
      const fetchData = async () => {
        try {
          console.log("SwitchboardConfig: fetching config for", targetEmail);
          const res =await axios.get(
          `http://52.66.113.96/i-switch/configurator/get_user_data.php?email=${encodeURIComponent(targetEmail)}`
        );
        
          // const fetchedFlatData: FlatData[] = response.data.flat_configs[0];
          // dispatch(setFlatData(fetchedFlatData));
          console.log("API Response:",res.data);
       

        // Try several ways to locate the correct user data object
        let userData: any = res.data?.[targetEmail];

        // If backend returned a single user object
        if (!userData && res.data?.Reg) {
          if (!res.data.Reg.email || res.data.Reg.email.toLowerCase() === targetEmail.toLowerCase()) {
            userData = res.data;
          }
        }

        // Scan keys and match by inner Reg.email
        if (!userData && typeof res.data === 'object') {
          for (const k of Object.keys(res.data)) {
            const candidate = res.data[k];
            if (candidate?.Reg?.email && candidate.Reg.email.toLowerCase() === targetEmail.toLowerCase()) {
              userData = candidate;
              break;
            }
          }
        }

        // Fallback to first entry if nothing matched
        if (!userData && typeof res.data === 'object') {
          const firstKey = Object.keys(res.data)[0];
          userData = res.data[firstKey];
          console.warn('SwitchboardConfig: fallback to first entry:', firstKey);
        }

        if (!userData) {
          console.error('SwitchboardConfig: no userData found for', targetEmail, res.data);
          if (!cancelled) setConfigError('No server data for ' + targetEmail);
          return;
        }

        console.log('SwitchboardConfig: selected userData (email):', userData?.Reg?.email ?? '(no Reg.email)');

           //Check if flat_configs exist and has valid data
           // If server data exists, override default Redux data
           const flatConfigs = userData.data.flat_configs;    //?.[0]?.FlatData;
          //  if (response.data.flat_configs?.length > 0 && response.data.flat_configs[0].FlatData) {
          //   setSavedConfig({ flats: response.data.flat_configs[0].FlatData });
          if (flatConfigs && flatConfigs.length > 0) {
            // Transform each flat to include a 'location' property with the value from 'name'
    // const serverFlatData = serverFlatData1.map((flat: any) => ({
    //   ...flat,
    //   location: flat.location ||flat.name, // New property 'location' with the value of 'name'
    //    }));
    const serverFlatData = flatConfigs[0].FlatData; 
    // const serverFlatDataString = JSON.stringify(flatConfigs[0].FlatData, null, 2);
    //    //console.log('Transformed Data:',serverFlatData );
    //    console.log("Final data from server:",serverFlatDataString);
    //      console.log('Dispatching House Data...');


        const normalized = normalizeFromBackend(serverFlatData);

        console.log("Final normalized data for UI:", normalized);
       dispatch(loadHouseDataFromServer(normalized));
       // Normalize IDs so UI always starts at 1
            serverFlatData.forEach((room: any) => {
              if (room.switchboards) {
                room.switchboards.forEach((sb: any, index: number) => {
                  sb.id = String(index + 1); 
                });
              }
              if (room.subLocation) {
                room.subLocation.forEach((sub: any) => {
                  if (sub.switchboards) {
                    sub.switchboards.forEach((sb: any, index: number) => {
                      sb.id = String(index + 1);
                    });
                  }
                });
              }
            });

            console.log("Final normalized data for UI:", serverFlatData);
            dispatch(loadHouseDataFromServer(serverFlatData));
          } else {
            console.log("No existing configuration found, user will input data.");
          }
        
      } catch (err){
          console.error("Error fetching configuration:",err);
          setConfigError("Error fetching saved configuration.");
        }
       finally {
          setConfigLoading(false);
      }
      };

      fetchData();
    }, [user?.email, dispatch]);
  const [selectedMaterial, setSelectedMaterial] = useState<
    'glass' | 'wood' | 'plastic'
  >('plastic');
  const [showMainBoardOptions, setShowMainBoardOptions] = useState(false);
  const [showAttachedBoardOptions, setShowAttachedBoardOptions] =
    useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeBoardIndex, setActiveBoardIndex] = useState<number | null>(null);
  const open = Boolean(anchorEl);
  const ITEM_HEIGHT = 48;

  const handleAddSwitchboards = (
    count: number,
    isAttached: boolean = false
  ) => {
    Array.from({ length: count }).forEach((_, idx) => {
      const newSwitchboard: Switchboard = {
        //Reducers usually need a unique ID. If your reducer doesn't generate it, use a function like Date.now().toString()
        // id: '',//id: '', // Will be assigned by the reducer


          //  backend IDs start from 3
        id: String(idx + 1),
        switchboardName: `${isAttached ? "Attached Board" : "Main Board"} ${idx + 1}`,
        material: selectedMaterial,
        isDecorative: false,
        switches: [],
      };
      dispatch(
        addSwitchboard({
          location: roomName,
          switchboard: newSwitchboard,
          isAttached,
        })
      );
    });
    if (isAttached) {
      setShowAttachedBoardOptions(false);
    } else {
      setShowMainBoardOptions(false);
    }
  };

  const handleRemoveSwitchboard = (
    switchboardId: string,
    isAttached: boolean = false
  ) => {
    console.log("Dispatching removeSwitchboard with payload:", {
    location: roomName,
    switchboardId,
    isAttached,
  });
    dispatch(
      removeSwitchboard({ location: roomName, switchboardId, isAttached })
    );
  };

  const handleAddSwitch = (
    switchboardId: string,
    type: string,
    isAttached: boolean = false
  ) => {
    const newSwitch: Switch = {
      id: '',//id: '', // Will be assigned by the reducer
      type,
      features: {
        rocker: false,
      },
      isManual: true, // Add this line to flag it as manually added//added
    };
    const switchBoard = room?.switchboards.find((sb) => sb.id === switchboardId);
    if (!switchBoard) return;

    const numFans = switchBoard.switches.filter((sw) => sw.type === 'Fan').length;
    const numSockets = switchBoard.switches.filter((sw) => sw.type === 'Socket').length;
    const numNormalSwitches = switchBoard.switches.length - numFans - numSockets;

    // let maxFans = 2;
    // let maxSockets = 4;
    // let maxNormalSwitches = 8;

    // if (numFans === 1) {
    //   maxSockets = 2;
    //   maxNormalSwitches = 5;
    // } else if (numFans === 2) {
    //   maxNormalSwitches = 2;
    // }

    // if (numSockets === 1) {
    //   maxNormalSwitches = 6;
    // }

    // if (
    //   (type === 'Fan' && numFans >= maxFans && numNormalSwitches >= maxNormalSwitches) ||
    //   (type === 'Socket' && numSockets >= maxSockets) ||
    //   (type !== 'Fan' && type !== 'Socket' && numNormalSwitches >= maxNormalSwitches)
    // ) {
    //   alert('Cannot add more switches of this type to this switchboard.');
    //   return;
    // }

    // const fanSlots = type === 'Fan' ? 3 : 1;
    // const socketSlots = type === 'Socket' ? 3 : 1;

    // if (
    //   numNormalSwitches + numFans * 3 + numSockets * 3 + fanSlots > 8 ||
    //   numNormalSwitches + numFans * 3 + numSockets * 3 + socketSlots > 8
    // ) {
    //   alert('Not enough space to add this switch. Please add in a different switchboard.');
    //   return;
    // }
    


    dispatch(
      addSwitch({
        location: roomName,
        switchboardId,
        switch: newSwitch,
        isAttached,
      })
    );
  };

  const handleRemoveSwitch = (
    switchboardId: string,
    switchId: string,
    isAttached: boolean = false
  ) => {
    dispatch(
      removeSwitch({ location: roomName, switchboardId, switchId, isAttached })
    );
  };

  const handleToggleRocker = (
    switchboardId: string,
    switchId: string,
    currentValue: boolean,
    isAttached: boolean = false
  ) => {
    dispatch(
      updateSwitchFeatures({
        location: roomName,
        switchboardId,
        switchId,
        features: { rocker: !currentValue },
        isAttached,
      })
    );
  };

  const handleBoardTypeChange = (
    boardId: string,
    type: BoardType,
    isAttached: boolean = false
  ) => {
    dispatch(
      updateBoardType({
        location: roomName,
        boardId,
        boardType: type,
        isAttached,
      })
    );
  };

  //if (configLoading) return <p>Loading configuration...</p>;
  if (configError) return <p style={{ color: 'red' }}>{configError}</p>;
  if (!room) return null;

  const mainSwitchboards = room.switchboards;
  const attachedSwitchboards = room.subLocation?.[0]?.switchboards || [];

  return (
    
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">
          {room.location} Configuration
        </h2>
        <div className="flex items-center gap-4">
          {/* <select
            value={selectedMaterial}
            onChange={(e) => setSelectedMaterial(e.target.value as 'glass' | 'wood' | 'plastic')}//onChange={(e) => setSelectedMaterial(e.target.value as any)}
            className="bg-gray-700 text-white rounded-lg px-4 py-2"
          >
            <option value="plastic">Plastic</option>
            <option value="wood">Wood</option>
            <option value="glass">Glass</option>
          </select> */}

          <div className="relative">
            <button
              onClick={() => setShowMainBoardOptions((prev) => !prev)}
              onBlur={() =>
                setTimeout(() => setShowMainBoardOptions(false), 200)
              }
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
            >
              <Plus size={20} />
              Add Main Switchboard
            </button>

            {showMainBoardOptions && (
              <div className="absolute right-0 mt-2 py-2 w-48 bg-gray-800 rounded-lg shadow-xl z-50">
                {[1, 2, 3, 4, 5].map((num) => (
                  <button
                    key={num}
                    onClick={() => handleAddSwitchboards(num)}
                    className="w-full px-4 py-2 text-left text-white hover:bg-gray-700 transition-colors"
                  >
                    Add {num} Switchboard{num > 1 ? 's' : ''}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="space-y-8">
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">
            Main Switchboards
          </h3>
          <SwitchboardList
            switchboards={mainSwitchboards}
            material={selectedMaterial}
            onAddSwitch={(id, type) => handleAddSwitch(id, type)}
            onRemoveSwitch={(boardId, switchId) =>
              handleRemoveSwitch(boardId, switchId)
            }
            onRemoveSwitchboard={(id) => handleRemoveSwitchboard(id)}
            onToggleRocker={(boardId, switchId, value) =>
              handleToggleRocker(boardId, switchId, value)
            }
            onBoardTypeChange={(boardId, type) =>
              handleBoardTypeChange(boardId, type)
            }
            onBoardMaterialChange={(boardId, mat) => handleBoardMaterialChange(boardId, mat)}
            startIndex={0}
            roomName={roomName}
          />
        </div>

        {!isAttached && (
          <div className="border-l-2 border-blue-500 pl-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-white">
                Attached Switchboards
              </h3>
              <div className="relative">
                <button
                  onClick={() => setShowAttachedBoardOptions((prev) => !prev)}
                  // onBlur={() =>
                  //   setTimeout(() => setShowAttachedBoardOptions(false), 200)
                  // }
                  // onMouseDown={() => setShowMainBoardOptions((prev) => !prev)}//Replaced for above onBlur
                  //onMouseDown={() => setShowAttachedBoardOptions((prev) => !prev)} 
                  className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
                >
                  <Plus size={20} />
                  Add Attached Switchboard
                </button>

                {showAttachedBoardOptions && (
                  <div className="absolute right-0 mt-2 py-2 w-48 bg-gray-800 rounded-lg shadow-xl z-50">
                    {[1, 2, 3, 4, 5].map((num) => (
                      <button
                        key={num}
                        onClick={() => handleAddSwitchboards(num, true)}
                        className="w-full px-4 py-2 text-left text-white hover:bg-gray-700 transition-colors"
                      >
                        Add {num} Switchboard{num > 1 ? 's' : ''}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {attachedSwitchboards.length > 0 && (
              <SwitchboardList
                switchboards={attachedSwitchboards}
                material={selectedMaterial}
                onAddSwitch={(id, type) => handleAddSwitch(id, type, true)}
                onRemoveSwitch={(boardId, switchId) =>
                  handleRemoveSwitch(boardId, switchId, true)
                }
                onRemoveSwitchboard={(id) => handleRemoveSwitchboard(id, true)}
                onToggleRocker={(boardId, switchId, value) =>
                  handleToggleRocker(boardId, switchId, value, true)
                }
                onBoardTypeChange={(boardId, type) =>
                  handleBoardTypeChange(boardId, type, true)
                }
                onBoardMaterialChange={(boardId, mat) => handleBoardMaterialChange(boardId, mat, true)}
                startIndex={mainSwitchboards.length}
                roomName={roomName}
                isAttached
              />  
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default SwitchboardConfig;
