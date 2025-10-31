// import React, { useEffect, useRef } from 'react';
// import { useSelector, useDispatch } from 'react-redux';
// import { RootState } from '../store/store';
// import { setHouseType } from '../store/houseSlice';
// import HouseTypeSelector from '../components/HouseTypeSelector';
// import RoomConfiguration from '../components/RoomConfiguration';
// import SaveConfig from '../components/SaveConfig';
// import { HouseType } from '../store/types';
// import { useNavigate } from 'react-router-dom';

// export const HouseConfiguration = () => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const containerRef = useRef<HTMLDivElement>(null);

//   const selectedType = useSelector((state: RootState) => state.house.selectedType);
//   const user = useSelector((state: RootState) => state.auth.user);
//   //const userEmail = useSelector((state: RootState) => state.auth.user?.email);
//   const profile = useSelector((state: RootState) => state.profile);

//   //auto-select default house type
//    useEffect(() => {
//     console.log('User:', user);
//   console.log('Profile:', profile); 
//   console.log('SelectedType:', selectedType);
//     if (user?.email && profile?.data?.isProfileComplete && !selectedType) {
//        // Delay helps prevent flicker or render-before-update issue
//     //    setTimeout(() => {
//     //   dispatch(setHouseType('1BHK' as HouseType)); // or dynamically fetch the type
//     // }, 50);
//   }
//   }, [user?.email, profile?.data?.isProfileComplete, selectedType, dispatch]);
//   // Prevent rendering anything while setting default house type
//   if (user?.email && profile?.isProfileComplete && !selectedType) {
//     return null;
//   }

//   const handleBack = () => {
//     dispatch(setHouseType(null));//before dispatch(setHouseType(null));
//   };

//   return (
//     <div className="flex flex-col h-screen bg-gradient-to-br from-gray-900 to-gray-800">
//       <div className="flex-1">
//       {!selectedType ? (
//         <HouseTypeSelector />
//         //before <HouseTypeSelector onSelect={(type) => dispatch(setHouseType(type))} />
//         //before <HouseTypeSelector onSelect={() => {}} />
//       ) : (
//         <>  
//           <RoomConfiguration 
//             houseType={selectedType as HouseType} 
//             onBack={handleBack}
//           />
//           <SaveConfig />
//         </>
//       )}
//     </div>
//     </div>
//   );
// };

// export default HouseConfiguration;
import React from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import RoomConfiguration from '../components/RoomConfiguration';
import SaveConfig from '../components/SaveConfig';
import { RootState } from '../store/store';
import { HouseType } from '../store/types';
import { useEffect } from 'react';

const HouseConfiguration = () => {
  const selectedType = useSelector((state: RootState) => state.house.selectedType);
  const navigate = useNavigate();

   useEffect(() => {
  if (!selectedType) {
    navigate('/select-house-type', { replace: true });
    //return null;
  }
  }, [selectedType, navigate]);

  const handleBack = () => {
    navigate('/select-house-type', { replace: true });
  };

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-gray-900 to-gray-800">
      <div className="flex-1">
        <RoomConfiguration houseType={selectedType as HouseType} onBack={handleBack} />
        <SaveConfig />
      </div>
    </div>
  );
};

export default HouseConfiguration;
