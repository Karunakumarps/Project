import React, { useState,useEffect, useRef } from 'react';
import { RootState } from '../store/store';
import {useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Building, Building2, HomeIcon, Warehouse, Plus } from 'lucide-react';
import { setHouseType } from '../store/houseSlice';
import { HouseType } from '../store/types';
import axios from 'axios';

interface HouseTypeSelectorProps {
  onSelect: (type: HouseType) => void;
} 


const HouseTypeSelector: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate(); 
  const selectedType = useSelector((state: RootState) => state.house.selectedType);
  // Assuming you store user and profile information in your Redux store
  const user = useSelector((state: RootState) => state.auth.user);
  const profile = useSelector((state: RootState) => state.profile);
  // useEffect(() => {
  //   if (user && profile?.data?.isProfileComplete && selectedType) {
  //     navigate('/room-selection'); // change to your desired route
  //   }
  // }, [user, profile, selectedType, navigate]);
  // Local state
   const [email, setEmail] = useState("");
   const [checking, setChecking] = useState<boolean>(true); 
   const [existingType, setExistingType] = useState<HouseType | null>(null); // ADDED
    //const [serverHouseType, setServerHouseType] = useState<HouseType | null>(null); //Added
  const [message, setMessage] = useState<string>(''); // ADDED
const userClicked = useRef(false); // Flag to track user selection
  //const isFromServer = useRef(true); // flag to control auto-navigation
// Reset userClicked when component mounts (helps with browser back)
  useEffect(() => {
    userClicked.current = false;
  }, []);
   // Grab email when user loads
     useEffect(() => {
        if (user?.email) {
          setEmail(user.email);
        }
      }, [user?.email]);

      //check if they've already chosen a houseType
      useEffect(() => {
        const checkExistingHouseType = async () => {
          if (!email) return;
    
          try {
            const { data } = await axios.post<{ houseType: HouseType | null }>(
              'http://52.66.113.96/i-switch/configurator/check_housetype.php',
              { email }
            );
    
            if (data.houseType) {
              setExistingType(data.houseType); // ADDED
              //  isFromServer.current = true; // prevent immediate redirect
              // setServerHouseType(data.houseType); // Store server house type
              // setMessage(`You have already selected ${data.houseType}.`); // ← ADDED
              // If server tells us they already have one, set it in Redux and skip this screen
              // dispatch(setHouseType(data.houseType));//Sync Redux
              //navigate('/house-configuration');   // ← wherever comes after houseType
               if (!selectedType) {
            dispatch(setHouseType(data.houseType)); // Only set if not set in Redux
          }
            }
            //  else {
            //   // Show selector UI
            //   setChecking(false);
            // }
          } catch (err) {
            console.error('Error checking existing house type:', err);
             //isFromServer.current = false;
            //setChecking(false);
          }
        };
    
        checkExistingHouseType();
      }, [email, dispatch, selectedType]); //before , [email, dispatch, navigate]);
    
 // Only navigate when user manually selects
  useEffect(() => {
    if (userClicked.current && selectedType) {
      navigate('/house-configuration');
    }
  }, [selectedType, navigate]);

  //  Handle house type click(user click)
  const handleSelect = async(type: HouseType) => {
     if (existingType && existingType !== type) {
      setMessage(`You have already selected ${existingType}. Cannot change to ${type}.`); // ADDED
      return;
    }
     //isFromServer.current = false; // () now user clicked
    if (existingType && existingType === type) {
      userClicked.current = true;
      dispatch(setHouseType(type)); // Set again if needed
      navigate('/house-configuration'); // Navigate only for matching selection
      return;
    }
    
     userClicked.current = true; //  Mark as user-triggered
    dispatch(setHouseType(type));
    try {
      const response = await axios.post('http://52.66.113.96/i-switch/configurator/housetype_details.php', {
        houseType: type,
        email:email, // optional, if your server needs to know who sent it
      });
       //navigate('/house-configuration'); //  Proceed only on allowed type
      console.log('House type posted successfully:', response.data);
    } catch (error) {
      console.error('Error posting house type:', error);
    }
  };
// before const HouseTypeSelector: React.FC<HouseTypeSelectorProps> = ({ onSelect }) => {
//   const dispatch = useDispatch();

//   const handleSelect = (type: HouseType) => {
//     dispatch(setHouseType(type));
//     onSelect(type);
//   };
//const user = { id: 1 }; // e.g. null if not logged in
  //const profile = { isProfileComplete: true }; // change to true to test skipping
  
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      <div 
        className="w-full max-w-4xl bg-white rounded-2xl shadow-xl p-8"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1558211583-d26f610c1eb1?auto=format&fit=crop&q=80&w=1920")',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="bg-black/30 backdrop-blur-sm rounded-xl p-8">
          <h1 className="text-4xl font-bold text-white text-center mb-8">
            Smart Home Configuration
          </h1>

          {/* Show selected house type */}
          { existingType&& (
            <p className="text-center text-green-200 font-medium mb-4">
              You have already selected: <strong>{existingType}</strong>
            </p>
          )}


           {/*Error Message */}
          {message && ( // ADDED: show warning message
            <div className="text-center text-yellow-300 font-medium mb-4">{message}</div>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              { type: '1BHK', icon: Building, color: 'from-green-400 to-emerald-600' },
              { type: '2BHK', icon: Building2, color: 'from-blue-400 to-indigo-600' },
              { type: '3BHK', icon: HomeIcon, color: 'from-purple-400 to-pink-600' },
              { type: '4BHK', icon: Warehouse, color: 'from-orange-400 to-red-600' },
              { type: 'Custom', icon: Plus, color: 'from-gray-400 to-gray-600' },
            ].map(({ type, icon: Icon, color }) => {
               const isDisabled = !!existingType && existingType !== type;//ADDED
return (//ADDED
              <button
                key={type}
                onClick={() => handleSelect(type as HouseType)}
                disabled={isDisabled}
                className={`bg-gradient-to-br ${color} hover:scale-105 transform transition-all duration-200 
                  text-white rounded-xl p-6 flex flex-col items-center justify-center gap-4 shadow-lg group`}
               
              >
                <Icon className="group-hover:rotate-12 transition-transform" size={48} />
                <span className="text-xl font-semibold">{type}</span>
              </button>
                            );
            }
            )}
          </div>
        </div>
      </div>
    </div>

  );
};

export default HouseTypeSelector;