

import { createSlice} from '@reduxjs/toolkit';
import { DEFAULT_ROOMS } from '../components/constants/defaultRooms';
// import {
//   HouseState,
//   FlatData,
//   Switchboard,
//   Switch,
//   SwitchType,
//   HouseType,
//   BoardType,
// } from './types';





const initialState = {
  selectedType: null,
  flatData: [],
  currentRoom: null,
  userId: null,
  rooms: [...DEFAULT_ROOMS]
};

const houseSlice = createSlice({
  name: 'house',
  initialState,
  reducers: {
    // This action is used to override default data with data from the server
    loadHouseDataFromServer(state, action) {
      
      const incomingRooms = action.payload.map((room) => {
        const mainBoards= Array.isArray(room.switchboards)
          ? room.switchboards
          : [];
        const subs = Array.isArray(room.subLocation) ? room.subLocation : [];

         return {
        ...room,
  
  switchboards: mainBoards.map(
    (board, boardIndex) => ({
      ...board,
      id: board.id ?? `${boardIndex + 1}`,
      isDecorative: board.isDecorative ?? false,
      switches: Array.isArray(board.switches)
        ? board.switches.map(
            (sw, switchIndex) => ({
              ...sw,
              id: sw.id ?? `${switchIndex + 1}`,
              features: sw.features ?? { rocker: false },
              isManual:false // treat all server-loaded switches as non-manual
            })
          )
        : [],
    })
  ),
  // rebuild your sub‑location boards
  subLocation: subs.map(sub => ({
    ...sub,
    switchboards: Array.isArray(sub.switchboards)
      ? sub.switchboards.map(
          (board, boardIndex) => ({
            ...board,
            id: board.id ?? `${boardIndex + 1}`,
            isDecorative: board.isDecorative ?? false,
            switches: Array.isArray(board.switches)
              ? board.switches.map(
                  (sw, switchIndex) => ({
                    ...sw,
                    id: sw.id ?? `${switchIndex + 1}`,
                    features: sw.features ?? { rocker: false },
                    isManual: false // treat all server-loaded switches as non-manual
                  })
                )
              : [],
          })
        )
      : [],
  })),
}
});
  const existingLocations = new Set(state.flatData.map((r) => r.location));
      const mergedRooms = [
        ...state.flatData,
        ...incomingRooms.filter((r) => !existingLocations.has(r.location)),
      ];
      state.flatData = mergedRooms;
    },

    setHouseType: (state, action) => {//before setHouseType: (state, action: PayloadAction<HouseType>) => {
      state.selectedType = action.payload;
      state.flatData = [];
      state.currentRoom = null;
    },
    

  setFlatData: (state, action) => {
  state.flatData = action.payload.map((room) => ({
    ...room,  // keep everything backend sends
    name: room.name ?? room.location, // fallback if backend doesn’t send name
    switchboards: Array.isArray(room.switchboards) ? room.switchboards : [],
    subLocation: Array.isArray(room.subLocation) ? room.subLocation : []
  }));
},

     addRoom: (state, action) => {
      const exists = state.flatData.some(
        room => room.location.toLowerCase() === action.payload.location.toLowerCase()
      );
      // if (!exists) {
      //   state.flatData.push({
      //     ...action.payload,
      //     switchboards: [],
      //     subLocation: [],
      //   });
      // }
      if (!exists) {
  state.flatData.push({
    ...action.payload,
    switchboards: action.payload.switchboards ?? [],
    subLocation: action.payload.subLocation ?? [],
  });
}

    },

deleteRoom: (state, action) => {
      const roomToDelete = action.payload;
      if (!DEFAULT_ROOMS.includes(roomToDelete)) {
        state.flatData = state.flatData.filter(
          room => room.location !== roomToDelete
        );
        if (state.currentRoom === roomToDelete) {
          state.currentRoom = null;
        }
      }
    },
  


    setCurrentRoom: (state, action) => {
      state.currentRoom = action.payload;
    },
    // addSwitchboard: (
    //   state,
    //   action
    // ) => {
    //   const room = state.flatData.find(
    //     (r) => r.location === action.payload.location
    //   );
    //   if (room) {
    //     const newSwitchboard = {
    //       ...action.payload.switchboard,
    //       isDecorative: false,
    //       //id: `${room.switchboards.length + 1}`,
    //        id: action.payload.isAttached
    //         ? `${room.subLocation[0]?.switchboards.length + 1 || 1}`
    //         : `${room.switchboards.length + 1}`,
    //     };

    //     if (action.payload.isAttached) {
    //       if (!room.subLocation.length) {
    //         room.subLocation.push({
    //           location: 'sub_Location',
    //           switchboards: [newSwitchboard],
    //         });
    //       } else {
    //         room.subLocation[0].switchboards.push(newSwitchboard);
    //       }
    //     } else {
    //       room.switchboards.push(newSwitchboard);
    //     }
    //   }
    // },
    // --- Redux Reducer (e.g., in houseSlice.js) ---

addSwitchboard: (state, action) => {
    const { location, isAttached, switchboard } = action.payload;

    const room = state.flatData.find(
      (r) => r.location === location
    );

    if (room) {
      // New switchboard object is taken directly from the payload.
      // It already has the unique ID and correct name generated in the component.
      const newSwitchboard = {
        ...switchboard,
        isDecorative: switchboard.isDecorative || false,
        // The ID should already be set in the payload from the component
      };

      if (isAttached) {
        // Ensure subLocation[0] exists before pushing.
        // We ensure room.subLocation exists AND the first element (index 0) is available.
        if (!room.subLocation || room.subLocation.length === 0) {
          room.subLocation = [{
            subLocationName: 'Attached', // Default name
            switchboards: [],
          }];
        }
        
        // Push to the switchboards array of the first subLocation element
        room.subLocation[0].switchboards.push(newSwitchboard);
        
      } else {
        // Push to the main switchboards array
        room.switchboards.push(newSwitchboard);
      }
    }
},
    toggleDecorativeMode: (
      state,
      action
    ) => {
      const room = state.flatData.find(
        (r) => r.location === action.payload.location
      );
      if (room) {
        const getBoard = () => {
          if (action.payload.isAttached && room.subLocation.length) {
            return room.subLocation[0].switchboards.find(
              (b) => b.id === action.payload.switchboardId
            );
          }
          return room.switchboards.find(
            (b) => b.id === action.payload.switchboardId
          );
        };

        const board = getBoard();
        if (board) {
          board.isDecorative = !board.isDecorative;
        }
      }
    },
    removeSwitchboard: (
      state,
      action
    ) => {
      const room = state.flatData.find(
        (r) => r.location === action.payload.location
      );
      if (room) {
        if (action.payload.isAttached && room.subLocation.length) {
          const attachedRoom = room.subLocation[0];
          attachedRoom.switchboards = attachedRoom.switchboards.filter(
            (b) => b.id !== action.payload.switchboardId
          );
          // Reassign IDs to maintain sequence
          attachedRoom.switchboards = attachedRoom.switchboards.map(
            (board, index) => ({
              ...board,
              id: `${index + 1}`,
            })
          );
        } else {
          room.switchboards = room.switchboards.filter(
            (b) => b.id !== action.payload.switchboardId
          );
          // Reassign IDs to maintain sequence
          room.switchboards = room.switchboards.map((board, index) => ({
            ...board,
            id: `${index + 1}`,
          }));
        }
      }
    },
    updateBoardType: (
      state,
      action
    ) => {
      const room = state.flatData.find(
        (r) => r.location === action.payload.location
      );
      if (room) {
        if (action.payload.isAttached && room.subLocation.length) {
          const attachedRoom = room.subLocation[0];
          const board = attachedRoom.switchboards.find(
            (b) => b.id === action.payload.boardId
          );
          if (board) {
            board.boardType = action.payload.boardType;
          }
        } else {
          const board = room.switchboards.find(
            (b) => b.id === action.payload.boardId
          );
          if (board) {
            board.boardType = action.payload.boardType;
          }
        }
      }
    },
//     updateSwitchboardName: (
//   state,
//   action
// ) => {
//   const { location, switchboardId, name, isAttached } = action.payload;

//   const room = state.flatData.find(r => r.location === location);
//   if (!room) return;

//   const boards = isAttached
//     ? room.subLocation.flatMap(sub => sub.switchboards)
//     : room.switchboards;

//   const board = boards.find(b => b.id === switchboardId);
//   if (board) {
//     board.switchboardName = name;
//   }
// },
// --- In houseSlice.js (REPLACE existing updateSwitchboardName reducer) ---

updateSwitchboardName: (
  state,
  action
) => {
  const { location, switchboardId, name, isAttached } = action.payload;

  const room = state.flatData.find(r => r.location === location);
  if (!room) return;

  let board = null;

  if (isAttached) {
    // 1. Efficiently target the attached switchboards (assuming index 0)
    const attachedBoards = room.subLocation?.[0]?.switchboards;
    if (attachedBoards) {
      board = attachedBoards.find(b => b.id === switchboardId);
    }
  } else {
    // 2. Target the main switchboards
    board = room.switchboards.find(b => b.id === switchboardId);
  }

  // 3. Mutate directly (Immer-safe)
  if (board) {
    board.switchboardName = name;
  }
},


    addSwitch: (
      state,
      action
    ) => {
      const room = state.flatData.find(
        (r) => r.location === action.payload.location
      );
      if (room) {
        const getBoard = () => {
          if (action.payload.isAttached && room.subLocation.length) {
            return room.subLocation[0].switchboards.find(
              (s) => s.id === action.payload.switchboardId
            );
          }
          return room.switchboards.find(
            (s) => s.id === action.payload.switchboardId
          );
        };

        const switchboard = getBoard();
        const manualSwitchCount = switchboard?.switches.filter(sw => sw.isManual).length || 0;
        if (switchboard && manualSwitchCount < 8) {
          const nextId = `${switchboard.switches.length + 1}`;
          switchboard.switches.push({
            ...action.payload.switch,
            id: nextId,//before swid: nextId,
            isManual: true,
          });
        }
      }
    },
    removeSwitch: (
      state,
      action
    ) => {
      const room = state.flatData.find(
        (r) => r.location === action.payload.location
      );
      if (room) {
        const getBoard = () => {
          if (action.payload.isAttached && room.subLocation.length) {
            return room.subLocation[0].switchboards.find(
              (s) => s.id === action.payload.switchboardId
            );
          }
          return room.switchboards.find(
            (s) => s.id === action.payload.switchboardId
          );
        };

        const switchboard = getBoard();
        if (switchboard) {
          switchboard.switches = switchboard.switches.filter(
            (s) => s.id !== action.payload.switchId//before  (s) => s.swid !== action.payload.switchId
          );
          // Reassign IDs to maintain sequence
          switchboard.switches = switchboard.switches.map((switch_, index) => ({
            ...switch_,
            id: `${index + 1}`,//before swid: `${index + 1}`,
          }));
        }
      }
    },
    updateSwitchFeatures: (
      state,
      action
    ) => {
      const { location, switchboardId, switchId, features, isAttached } =
        action.payload;
      const room = state.flatData.find((r) => r.location === location);
      if (room) {
        const getBoard = () => {
          if (isAttached && room.subLocation.length) {
            return room.subLocation[0].switchboards.find(
              (s) => s.id === switchboardId
            );
          }
          return room.switchboards.find((s) => s.id === switchboardId);
        };

        const switchboard = getBoard();
        if (switchboard) {
          const switch_ = switchboard.switches.find((s) => s.id === switchId);//before const switch_ = switchboard.switches.find((s) => s.swid === switchId);
          if (switch_) {
            const currentRocker = switch_.features?.rocker ?? false;
          const newRocker = features.rocker !== undefined ? features.rocker : currentRocker;
          switch_.features = { rocker: newRocker };//before switch_.features = { ...switch_.features, ...features };
          }
        }
      }
    },

// updateSwitchPosition: (
//   state,
//   action
// ) => {
//   const { location, switchboardId, switchId, position, isAttached = false } = action.payload;
//   const room = state.flatData.find(r => r.location === location);
//   if (!room) return;

//   const boards = isAttached
//     ? room.subLocation.flatMap(sub => sub.switchboards)
//     : room.switchboards;

//   const switchboard = boards.find(sb => sb.id === switchboardId);
//   if (!switchboard) return;

//   const sw = switchboard.switches.find(s => s.id === switchId);
//   if (!sw) return;

//   sw.position = position;
// },
// --- In houseSlice.js (REPLACE existing updateSwitchPosition reducer) ---

updateSwitchPosition: (
  state,
  action
) => {
  const { location, switchboardId, switchId, position, isAttached = false } = action.payload;
  const room = state.flatData.find(r => r.location === location);
  if (!room) return;
  
  let switchboard = null;

  if (isAttached) {
      const attachedBoards = room.subLocation?.[0]?.switchboards;
      if (attachedBoards) {
          switchboard = attachedBoards.find(sb => sb.id === switchboardId);
      }
  } else {
      switchboard = room.switchboards.find(sb => sb.id === switchboardId);
  }

  if (!switchboard) return;

  const sw = switchboard.switches.find(s => s.id === switchId);
  if (sw) {
      sw.position = position;
  }
},


   updateBoardMaterial: (
  state,
  action
) => {
  const { location, switchboardId, material, isAttached } = action.payload;
  const room = state.flatData.find(r => r.location === location);
  if (!room) return;

  const board = isAttached && room.subLocation.length > 0 && room.subLocation[0]?.switchboards
    ? room.subLocation[0].switchboards.find(b => b.id === switchboardId)
    : room.switchboards.find(b => b.id === switchboardId);

  if (board) {
    board.material = material;
  } else {
    console.warn(`Board not found: ${switchboardId} in ${location}`);
  }
},

updateSensorPosition: (
  state,
  action
) => {
  const { location, switchboardId, side, choice, isAttached} = action.payload;
  const room = state.flatData.find(r => r.location === location);
  if (!room) return;

  // const board = room.switchboards.find(b => b.id === switchboardId);
  // if (!board) return;

  // // Ensure sensorPosition is initialized
  // if (!board.sensorPosition) {
  //   board.sensorPosition = {
  //     left: { open: '', ah: '', checkbox: 0  },
  //     right: { open: '', ah: '', checkbox: 0 },
  //   };
  // }
    let board;

  if (isAttached) {
    board = room.attachedSwitchboards?.find(b => b.id === switchboardId);
  } else {
    board = room.switchboards?.find(b => b.id === switchboardId);
  }

  if (!board) return;

  board.sensorPosition ??= {
    left: { open: '', ah: '', checkbox: 0 },
    right: { open: '', ah: '', checkbox: 0 },
  };

  // Store both picks for that side, leave the other side untouched
   //Store open, ah, and checkbox for the selected side
  board.sensorPosition[side] = {
    open: choice.open,
    ah: choice.ah,
    checkbox: choice.checkbox,
  };
},


 clearFlatData(state) {
      state.flatData = [];
      state.currentRoom = null;
    },
  

resetHouseState: (state) => {
  state.selectedType = null;
  state.flatData = [];
  state.currentRoom = null;
  state.userId = null;
}
  },
});


export const {
  loadHouseDataFromServer,
  setHouseType,
  setFlatData,
  addRoom,
  setCurrentRoom,
  addSwitchboard,
  removeSwitchboard,
  updateBoardType,
  updateSwitchboardName,
  addSwitch,
  removeSwitch,
  updateSwitchFeatures,
  //setUserId,
  updateSwitchPosition,
  toggleDecorativeMode,
  updateBoardMaterial,
   deleteRoom,
   resetHouseState,
    updateSensorPosition,
    clearFlatData, 
} = houseSlice.actions;

export default houseSlice.reducer;



