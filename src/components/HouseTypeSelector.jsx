// import React, { useState,useEffect, useRef } from 'react';
// // import { RootState } from '../store/store';
// import {useSelector, useDispatch } from 'react-redux';
// import { useNavigate } from 'react-router-dom';
// import { Building, Building2, HomeIcon, Warehouse, Plus } from 'lucide-react';
// import { setHouseType } from '../store/houseSlice';
// // import { HouseType } from '../store/types';
// import axios from 'axios';



// const HouseTypeSelector = () => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate(); 
//   const selectedType = useSelector((state) => state.house.selectedType);
//   // Assuming you store user and profile information in your Redux store
//   const user = useSelector((state) => state.auth.user);
//   const profile = useSelector((state) => state.profile);
//   // useEffect(() => {
//   //   if (user && profile?.data?.isProfileComplete && selectedType) {
//   //     navigate('/room-selection'); // change to your desired route
//   //   }
//   // }, [user, profile, selectedType, navigate]);
//   // Local state
//    const [email, setEmail] = useState("");
//    const [checking, setChecking] = useState(true); 
//    const [existingType, setExistingType] = useState(null); // ADDED
//     //const [serverHouseType, setServerHouseType] = useState<HouseType | null>(null); //Added
//   const [message, setMessage] = useState(''); // ADDED
// const userClicked = useRef(false); // Flag to track user selection
//   //const isFromServer = useRef(true); // flag to control auto-navigation
// // Reset userClicked when component mounts (helps with browser back)
//   useEffect(() => {
//     userClicked.current = false;
//   }, []);
//    // Grab email when user loads
//      useEffect(() => {
//         if (user?.email) {
//           setEmail(user.email);
//         }
//       }, [user?.email]);

//       //check if they've already chosen a houseType
//       useEffect(() => {
//         const checkExistingHouseType = async () => {
//           if (!email) return;
    
//           try {
//             const { data } = await axios.post(
//               `${import.meta.env.VITE_APP_API_URL}/configurator/check_housetype.php`,
//               { email }
//             );
    
//             if (data.houseType) {
//               setExistingType(data.houseType); // ADDED
//               //  isFromServer.current = true; // prevent immediate redirect
//               // setServerHouseType(data.houseType); // Store server house type
//               // setMessage(`You have already selected ${data.houseType}.`); // ← ADDED
//               // If server tells us they already have one, set it in Redux and skip this screen
//               // dispatch(setHouseType(data.houseType));//Sync Redux
//               //navigate('/house-configuration');   // ← wherever comes after houseType
//                if (!selectedType) {
//             dispatch(setHouseType(data.houseType)); // Only set if not set in Redux
//           }
//             }
//             //  else {
//             //   // Show selector UI
//             //   setChecking(false);
//             // }
//           } catch (err) {
//             console.error('Error checking existing house type:', err);
//              //isFromServer.current = false;
//             //setChecking(false);
//           }
//         };
    
//         checkExistingHouseType();
//       }, [email, dispatch, selectedType]); //before , [email, dispatch, navigate]);
    
//  // Only navigate when user manually selects
//   useEffect(() => {
//     if (userClicked.current && selectedType) {
//       navigate('/house-configuration');
//     }
//   }, [selectedType, navigate]);

//   //  Handle house type click(user click)
//   const handleSelect = async(type) => {
//      if (existingType && existingType !== type) {
//       setMessage(`You have already selected ${existingType}. Cannot change to ${type}.`); // ADDED
//       return;
//     }
//      //isFromServer.current = false; // () now user clicked
//     if (existingType && existingType === type) {
//       userClicked.current = true;
//       dispatch(setHouseType(type)); // Set again if needed
//       navigate('/house-configuration'); // Navigate only for matching selection
//       return;
//     }
    
//      userClicked.current = true; //  Mark as user-triggered
//     dispatch(setHouseType(type));
//     try {
//       const response = await axios.post(`${import.meta.env.VITE_APP_API_URL}/configurator/housetype_details.php`, {
//         houseType: type,
//         email:email, // optional, if your server needs to know who sent it
//       });
//        //navigate('/house-configuration'); //  Proceed only on allowed type
//       console.log('House type posted successfully:', response.data);
//     } catch (error) {
//       console.error('Error posting house type:', error);
//     }
//   };
// // before const HouseTypeSelector: React.FC<HouseTypeSelectorProps> = ({ onSelect }) => {
// //   const dispatch = useDispatch();

// //   const handleSelect = (type: HouseType) => {
// //     dispatch(setHouseType(type));
// //     onSelect(type);
// //   };
// //const user = { id: 1 }; // e.g. null if not logged in
//   //const profile = { isProfileComplete: true }; // change to true to test skipping
  

  
// //   return (
// //     // <div className="min-h-screen flex flex-col items-center justify-start pt-24 pb-10 px-4">
// //     <div className="flex flex-col items-center justify-center min-h-screen w-full p-4">
// //       <div 
// //         className="w-full max-w-4xl bg-white rounded-2xl shadow-xl p-8"
// //         style={{
// //           backgroundImage: 'url("https://images.unsplash.com/photo-1558211583-d26f610c1eb1?auto=format&fit=crop&q=80&w=1920")',
// //           backgroundSize: 'cover',
// //           backgroundPosition: 'center'
// //         }}
// //       >
// //         {/* <div className="bg-black/30 backdrop-blur-sm rounded-xl p-8"> */}
// //         <div className="bg-black/40 backdrop-blur-sm rounded-xl p-6 sm:p-8">
// //           <h1 className="text-4xl font-bold text-white text-center mb-8">
// //             Smart Home Configuration
// //           </h1>

// //           {/* Show selected house type */}
// //           { existingType&& (
// //             <p className="text-center text-green-200 font-medium mb-4">
// //               You have already selected: <strong>{existingType}</strong>
// //             </p>
// //           )}


// //            {/*Error Message */}
// //           {message && ( // ADDED: show warning message
// //             <div className="text-center text-yellow-300 font-medium mb-4">{message}</div>
// //           )}
// //           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
// //             {[
// //               { type: '1BHK', icon: Building, color: 'from-green-400 to-emerald-600' },
// //               { type: '2BHK', icon: Building2, color: 'from-blue-400 to-indigo-600' },
// //               { type: '3BHK', icon: HomeIcon, color: 'from-purple-400 to-pink-600' },
// //               { type: '4BHK', icon: Warehouse, color: 'from-orange-400 to-red-600' },
// //               { type: 'Custom', icon: Plus, color: 'from-gray-400 to-gray-600' },
// //             ].map(({ type, icon: Icon, color }) => {
// //                const isDisabled = !!existingType && existingType !== type;//ADDED
// // return (//ADDED
// //               <button
// //                 key={type}
// //                 onClick={() => handleSelect(type)}
// //                 disabled={isDisabled}
// //                 className={`bg-gradient-to-br ${color} hover:scale-105 transform transition-all duration-200 
// //                   text-white rounded-xl p-6 flex flex-col items-center justify-center gap-4 shadow-lg group`}
               
// //               >
// //                 <Icon className="group-hover:rotate-12 transition-transform" size={48} />
// //                 <span className="text-xl font-semibold">{type}</span>
// //               </button>
// //                             );
// //             }
// //             )}
// //           </div>
// //         </div>
// //       </div>
// //     </div>

// //   );
// return (
//     // 1. OUTER CONTAINER
//     // Mobile: 'h-dvh p-0' (Removes ALL outer dark gaps. The card now fits the screen edge-to-edge).
//     // Desktop: 'lg:min-h-screen lg:p-4' (Restores the centered box look with dark background for PC).
//     <div className="flex flex-col items-center justify-center w-full bg-gray-900 h-dvh p-0 lg:min-h-screen lg:p-4">
      
//       <div 
//         // 2. CARD CONTAINER (The Wallpaper Background)
//         // Mobile: 'h-full w-full rounded-none' (Fills the phone screen completely like a wallpaper).
//         // Desktop: 'h-auto max-w-4xl rounded-2xl' (Restores the rounded box for PC).
//         className="w-full bg-white shadow-xl overflow-hidden flex flex-col h-full rounded-none lg:h-auto lg:max-w-4xl lg:rounded-2xl"
//         style={{
//           backgroundImage: 'url("https://images.unsplash.com/photo-1558211583-d26f610c1eb1?auto=format&fit=crop&q=80&w=1920")',
//           backgroundSize: 'cover',
//           backgroundPosition: 'center'
//         }}
//       >
//         {/* 3. INNER ALIGNMENT LAYER (Creates the "Border" & Centers Content) */}
//         {/* Mobile: 'p-4 justify-center'. 
//             - 'p-4': This pushes the Gray Box inside, revealing the Image Border you wanted.
//             - 'justify-center': This centers the gray box vertically on the phone screen. 
//         */}
//         {/* Desktop: 'lg:p-8 lg:block' (Restores original desktop padding). */}
//         <div className="h-full w-full flex flex-col p-4 justify-center lg:h-auto lg:p-10 lg:block">
          
//           {/* 4. GRAY GLASS BOX (The Content) */}
//           {/* Mobile: 'rounded-xl', 'bg-black/40'. This is the box floating inside the wallpaper. */}
//           <div className="bg-black/40 backdrop-blur-sm rounded-xl flex flex-col p-4 lg:bg-black/40 lg:p-8">
            
//             {/* HEADER SECTION */}
//             <div className="shrink-0 mb-3 text-center lg:mb-8">
//               <h1 className="text-xl font-bold text-white mb-2 lg:text-4xl lg:mb-8">
//                 Smart Home Configuration
//               </h1>

//               {existingType && (
//                 <p className="text-green-200 font-medium text-sm mb-2 lg:text-base lg:mb-4">
//                   You have already selected: <strong>{existingType}</strong>
//                 </p>
//               )}

//               {message && (
//                 <div className="text-yellow-300 font-medium text-sm mb-2 lg:text-base lg:mb-4">{message}</div>
//               )}
//             </div>

//             {/* BUTTONS CONTAINER */}
//             {/* Mobile: Flex Vertical Stack. Desktop: Grid Horizontal Row. */}
//             <div className="flex flex-col gap-3 lg:grid lg:grid-cols-5 lg:gap-6">
//               {[
//                 { type: '1BHK', icon: Building, color: 'from-green-400 to-emerald-600' },
//                 { type: '2BHK', icon: Building2, color: 'from-blue-400 to-indigo-600' },
//                 { type: '3BHK', icon: HomeIcon, color: 'from-purple-400 to-pink-600' },
//                 { type: '4BHK', icon: Warehouse, color: 'from-orange-400 to-red-600' },
//                 { type: 'Custom', icon: Plus, color: 'from-gray-400 to-gray-600' },
//               ].map(({ type, icon: Icon, color }) => {
//                 const isDisabled = !!existingType && existingType !== type;
//                 return (
//                   <button
//                     key={type}
//                     onClick={() => handleSelect(type)}
//                     disabled={isDisabled}
//                     className={`bg-gradient-to-br ${color} hover:scale-105 transform transition-all duration-200 
//                       text-white rounded-xl shadow-lg group
//                       flex-1 flex flex-row items-center justify-start px-6 gap-4 py-4
//                       lg:flex-col lg:justify-center lg:p-6 lg:gap-4 lg:aspect-square lg:py-6`}
//                   >
//                     <Icon className="group-hover:rotate-12 transition-transform w-6 h-6 lg:w-[48px] lg:h-[48px]" />
//                     <span className="text-sm font-bold lg:text-xl lg:font-semibold">{type}</span>
//                   </button>
//                 );
//               })}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default HouseTypeSelector;

import React, { useState, useEffect, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Building, Building2, HomeIcon, Warehouse, Plus } from 'lucide-react';
import { setHouseType } from '../store/houseSlice';
import axios from 'axios';

const HouseTypeSelector = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const selectedType = useSelector((state) => state.house.selectedType);
  const user = useSelector((state) => state.auth.user);
  
  // Local state
  const [email, setEmail] = useState("");
  const [existingType, setExistingType] = useState(null);
  const [message, setMessage] = useState('');
  const userClicked = useRef(false);

  // Reset userClicked on mount
  useEffect(() => {
    userClicked.current = false;
  }, []);

  // Set email from user state
  useEffect(() => {
    if (user?.email) {
      setEmail(user.email);
    }
  }, [user?.email]);

  // Check for existing house type
  useEffect(() => {
    const checkExistingHouseType = async () => {
      if (!email) return;

      try {
        const { data } = await axios.post(
          `${import.meta.env.VITE_APP_API_URL}/configurator/check_housetype.php`,
          { email }
        );

        if (data.houseType) {
          setExistingType(data.houseType);
          if (!selectedType) {
            dispatch(setHouseType(data.houseType));
          }
        }
      } catch (err) {
        console.error('Error checking existing house type:', err);
      }
    };

    checkExistingHouseType();
  }, [email, dispatch, selectedType]);

  // Navigate on user selection
  useEffect(() => {
    if (userClicked.current && selectedType) {
      navigate('/house-configuration');
    }
  }, [selectedType, navigate]);

  const handleSelect = async (type) => {
    if (existingType && existingType !== type) {
      setMessage(`You have already selected ${existingType}. Cannot change to ${type}.`);
      return;
    }

    if (existingType && existingType === type) {
      userClicked.current = true;
      dispatch(setHouseType(type));
      navigate('/house-configuration');
      return;
    }

    userClicked.current = true;
    dispatch(setHouseType(type));
    try {
      const response = await axios.post(`${import.meta.env.VITE_APP_API_URL}/configurator/housetype_details.php`, {
        houseType: type,
        email: email,
      });
      console.log('House type posted successfully:', response.data);
    } catch (error) {
      console.error('Error posting house type:', error);
    }
  };

  return (
    // Outer Container with Background Image
    <div 
      className="min-h-screen w-full flex items-center justify-center p-4 bg-gray-900"
      style={{
        backgroundImage: 'url("https://images.unsplash.com/photo-1558211583-d26f610c1eb1?auto=format&fit=crop&q=80&w=1920")',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Glass Card - Wider max-width (max-w-6xl) to fit 5 items in a row */}
      <div className="relative z-10 w-full max-w-6xl bg-white/10 backdrop-blur-md border border-white/10 rounded-3xl p-8 lg:p-12 shadow-2xl animate-fade-in-up">
        
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 drop-shadow-lg">
            Smart Home Configuration
          </h1>
          
          {existingType ? (
            <p className="inline-block px-4 py-2 text-green-300 font-semibold text-lg drop-shadow-md">
              You have already selected: {existingType}
            </p>
          ) : (
             <p className="text-gray-300 text-lg drop-shadow-md">Select your apartment type to proceed</p>
          )}

          {message && (
            <div className="mt-4 p-3 bg-red-500/20 border border-red-500/50 text-red-200 rounded-lg max-w-md mx-auto">
              {message}
            </div>
          )}
        </div>

        {/* Buttons Grid - 5 Columns on Desktop */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
          {[
            { type: '1BHK', icon: Building, color: 'from-emerald-400 to-green-600', shadow: 'shadow-emerald-900/20' },
            { type: '2BHK', icon: Building2, color: 'from-blue-400 to-indigo-600', shadow: 'shadow-blue-900/20' },
            { type: '3BHK', icon: HomeIcon, color: 'from-blue-400 to-blue-600', shadow: 'shadow-blue-900/20' },
            { type: '4BHK', icon: Warehouse, color: 'from-orange-400 to-red-600', shadow: 'shadow-orange-900/20' },
            { type: 'Custom', icon: Plus, color: 'from-slate-500 to-slate-700', shadow: 'shadow-slate-900/20' },
          ].map(({ type, icon: Icon, color, shadow }) => {
            const isDisabled = !!existingType && existingType !== type;
            
            return (
              <button
                key={type}
                onClick={() => handleSelect(type)}
                disabled={isDisabled}
                className={`
                  group relative overflow-hidden aspect-square rounded-2xl 
                  flex flex-col items-center justify-center gap-4 transition-all duration-300
                  bg-gradient-to-br ${color} shadow-xl ${shadow}
                  ${isDisabled ? 'opacity-50 grayscale cursor-not-allowed' : 'hover:scale-105 hover:-translate-y-2 hover:shadow-2xl'}
                `}
              >
                {/* Shine Effect */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                
                 <Icon 
                  className="text-white drop-shadow-md w-10 h-10 md:w-14 md:h-14 transition-transform duration-300 group-hover:rotate-3 group-hover:scale-110" 
                  strokeWidth={1.5} 
                />
                <span className="text-white font-bold text-lg md:text-xl tracking-wide drop-shadow-md">
                  {type}
                </span>
              </button>
            ); 
          })} 
        </div>
      </div>
    </div>
  );
};

export default HouseTypeSelector;