// import React, { useState, useEffect } from 'react';
// import { useDispatch,useSelector } from 'react-redux';
// import { Save } from 'lucide-react';
// // import { RootState } from '../store/store';
// import { saveHouseConfig } from '../api/houseConfig';
// import { setFormData } from '../store/profileSlice';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';
// import { setBOQData } from '../store/boqSlice';

// const SaveConfig = () => { 

//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const { flatData, selectedType } = useSelector((state) => state.house);
//   const formData = useSelector((state) => state.profile.formData);
//   const user = useSelector((state) => state.auth.user);
  

//   const [email, setEmail] = useState("");
//    useEffect(() => {
//       if (user?.email) {
//         setEmail(user.email);
//       }
//     }, [user?.email]);
//     //console.log("Email being sent:", email);

    
//     const handleChange = (e) => {
//       const { name, value } = e.target; 
//       dispatch(setFormData({ [name]: value }));
//     };

//     const handleSave =async () => {
//       if (!flatData || !user) {
//         console.error("Missing data: flatData or user is undefined");
//         return;
//       }
  
  



//        // Build FlatData for backend with IDs starting from 3
//     const FlatData = flatData.map((room) => ({
//       location: room.location,
//       type: selectedType === 'Custom' ? 'custom' : 'default',
//       switchboards: room.switchboards.map((board, idx) => ({
//         id: String(idx + 3), // backend IDs start from 3
//         switchboardName: board.switchboardName ?? `Switchboard ${idx + 1}`, 
//         material: board.material,
//         boardType: board.boardType || 'none',
//         isDecorative: board.isDecorative,
//         sensorPosition: board.sensorPosition
//           ? {
//               left: board.sensorPosition?.left
//                 ? {
//                     open: board.sensorPosition.left.open,
//                     ah: board.sensorPosition.left.ah,
//                     checkbox: board.sensorPosition.left.checkbox ?? 0,
//                   }
//                 : null,
//               right: board.sensorPosition?.right
//                 ? {
//                     open: board.sensorPosition.right.open,
//                     ah: board.sensorPosition.right.ah,
//                     checkbox: board.sensorPosition.right.checkbox ?? 0,
//                   }    
//                 : null,
//             }
//           : { left: null, right: null },
//         switches: board.switches.map((switch_) => ({
//           id: switch_.id,
//           type: switch_.type,
//           position: switch_.position ?? null,
//           location: switch_.location ?? null,
//           features: { ...switch_.features },
//         })),
//       })),
//       subLocation: room.subLocation.map((attached) => ({
//         location: attached.location,
//         type: 'attached',
//         switchboards: attached.switchboards.map((board, idx) => ({
//           id: String(idx + 3), // shift attached IDs too
//           switchboardName: board.switchboardName ?? `Switchboard ${idx + 1}`,
//           material: board.material,
//           boardType: board.boardType || 'none',
//           isDecorative: board.isDecorative,
//           switches: board.switches.map((switch_) => ({
//             id: switch_.id,
//             type: switch_.type,
//             features: { ...switch_.features },
//           })),
//         })),
//       })),
//     }));
  
      
//       const requestBody = {
//         //formData,
//         email, // Ensure the backend gets the correct key
//         FlatData
//       };
//       console.log("Sending data:", JSON.stringify({requestBody}, null, 2));

//     //Call the API to save the configuration
//     try {
//       const response = await axios.post(`${import.meta.env.VITE_APP_API_URL}/configurator/configurator.php`, 
//         requestBody,
//         { headers: { 'Content-Type': 'application/json' } } 
        
//     );
//       console.log('Server response:', response.data);
//       alert('Data saved Succesfully');
//        // Save to your local DB or state
//       saveHouseConfig(user.id, FlatData);
//        //Redirect to BOQ page
//        dispatch(setBOQData(FlatData)); // Set in Redux
//       navigate('/boq');
//   } catch (error) {
//       console.error('Error sending data:', error);
//   }
//     saveHouseConfig(user.id,FlatData);
//    };

//   return (
//     <button
//       onClick={handleSave}
//       className="fixed bottom-6 right-6 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg shadow-lg transition-colors flex items-center gap-2"
//     >
//       <Save size={20} />
//       Save Configuration
//     </button>
//   );
// };

// export default SaveConfig;

import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Save } from 'lucide-react';
import { saveHouseConfig } from '../api/houseConfig';
import { setFormData } from '../store/profileSlice';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { setBOQData } from '../store/boqSlice';

const SaveConfig = ({ className , selectedRooms = []}) => { 
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { flatData, selectedType } = useSelector((state) => state.house);
  const formData = useSelector((state) => state.profile.formData);
  const user = useSelector((state) => state.auth.user);
  
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (user?.email) {      
      setEmail(user.email); 
    }
  }, [user?.email]); 

  const handleChange = (e) => { 
    const { name, value } = e.target; 
    dispatch(setFormData({ [name]: value }));
  };

  const handleSave = async () => {
    if (!flatData || !user) {
      console.error("Missing data: flatData or user is undefined");
      return;
    }
   /* ---------- ORDER ROOMS BASED ON SIDEBAR ---------- */
    const orderedFlatData = selectedRooms.length > 0
      ? [
          ...selectedRooms
            .map(loc => flatData.find(r => r.location === loc))
            .filter(Boolean),
          ...flatData.filter(r => !selectedRooms.includes(r.location))
        ]
      : flatData;
    /* -------------------------------------------------- */
    // Build FlatData for backend with IDs starting from 3
    const FlatData = flatData.map((room) => ({
      location: room.location,
      type: selectedType === 'Custom' ? 'custom' : 'default',
      switchboards: room.switchboards.map((board, idx) => ({
        id: String(idx + 3), 
        switchboardName: board.switchboardName ?? `Switchboard ${idx + 1}`, 
        material: board.material,
        boardType: board.boardType || 'none',
        isDecorative: board.isDecorative,
        sensorPosition: board.sensorPosition
          ? {
              left: board.sensorPosition?.left
                ? {  
                    open: board.sensorPosition.left.open,
                    ah: board.sensorPosition.left.ah,
                    checkbox: board.sensorPosition.left.checkbox ?? 0,
                  }
                : null,
              right: board.sensorPosition?.right
                ? {
                    open: board.sensorPosition.right.open,
                    ah: board.sensorPosition.right.ah,
                    checkbox: board.sensorPosition.right.checkbox ?? 0,
                  }    
                : null,
            }
          : { left: null, right: null },
        switches: board.switches.map((switch_) => ({
          id: switch_.id,
          type: switch_.type,
          position: switch_.position ?? null,
          location: switch_.location ?? null,
          features: { ...switch_.features },
        })),
      })),
      subLocation: room.subLocation.map((attached) => ({
        location: attached.location,
        type: 'attached',
        switchboards: attached.switchboards.map((board, idx) => ({
          id: String(idx + 3), 
          switchboardName: board.switchboardName ?? `Switchboard ${idx + 1}`,
          material: board.material,
          boardType: board.boardType || 'none',
          isDecorative: board.isDecorative,
          switches: board.switches.map((switch_) => ({
            id: switch_.id,
            type: switch_.type,
            features: { ...switch_.features },
          })),
        })),
      })),
    }));
  
    const requestBody = {
      email, 
      FlatData
    };

    console.log("Sending data:", JSON.stringify({requestBody}, null, 2));
    
    try {
      const response = await axios.post(`${import.meta.env.VITE_APP_API_URL}/configurator/configurator.php`, 
        requestBody,
        { headers: { 'Content-Type': 'application/json' } } 
      );
      alert('Data saved Successfully');
      console.log('Server response:', response.data);
      saveHouseConfig(user.id, FlatData);
      dispatch(setBOQData(FlatData)); 
      navigate('/boq');
    } catch (error) {
      console.error('Error sending data:', error);
    }
    saveHouseConfig(user.id, FlatData);
  };

  return (
    <button
      onClick={handleSave}
      // UPDATE: Added 'hidden md:flex' to the default class string.
      // This forces the button to be hidden on mobile by default (floating usage),
      // but still allows it to be visible if a custom className (like w-full) is passed.
      // className={className ? className : "hidden md:flex fixed bottom-25 right-2 bg-green-600 hover:bg-green-700 text-white px-2 py-4 rounded-lg shadow-lg transition-colors items-center gap-2 z-50"}
      className={className ? className : "hidden md:flex fixed bottom-8 right-8 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg shadow-lg transition-transform hover:scale-105 items-center gap-2 z-50"}
    >
      <Save size={20} />
      Save Configuration
    </button>
  );
};

export default SaveConfig;