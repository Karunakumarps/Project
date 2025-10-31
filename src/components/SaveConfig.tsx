import React, { useState, useEffect } from 'react';
import { useDispatch,useSelector } from 'react-redux';
import { Save } from 'lucide-react';
import { RootState } from '../store/store';
import { saveHouseConfig } from '../api/houseConfig';
import { setFormData } from '../store/profileSlice';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { setBOQData } from '../store/boqSlice';

const SaveConfig: React.FC = () => { 

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { flatData, selectedType } = useSelector((state: RootState) => state.house);
  const formData = useSelector((state: RootState) => state.profile.formData);
  const user = useSelector((state: RootState) => state.auth.user);
  

  const [email, setEmail] = useState("");
   useEffect(() => {
      if (user?.email) {
        setEmail(user.email);
      }
    }, [user?.email]);
    //console.log("Email being sent:", email);

    
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const { name, value } = e.target; 
      dispatch(setFormData({ [name]: value }));
    };

    const handleSave =async () => {
      if (!flatData || !user) {
        console.error("Missing data: flatData or user is undefined");
        return;
      }
  
  


    // const FlatData = flatData.map(room => ({

    //   location: room.location,
    //   type: selectedType === 'Custom' ? 'custom' : 'default',
    //   switchboards: room.switchboards.map(board => ({
    //     id: board.id,
    //     material: board.material,
    //     boardType: board.boardType || 'none',
    //     isDecorative: board.isDecorative,
    //     sensorPosition: board.sensorPosition?{
    //      //sensorPosition: {
    //       // left: board.sensorPosition?.left ?? null,
    //       // right: board.sensorPosition?.right ?? null,
    //        left: board.sensorPosition?.left  ? {
    //           open: board.sensorPosition.left.open,
    //           ah: board.sensorPosition.left.ah,
    //           checkbox: board.sensorPosition.left.checkbox ?? 0,
    //         }
    //       : null,
    //       right: board.sensorPosition?.right ? {
    //           open: board.sensorPosition.right.open,
    //           ah: board.sensorPosition.right.ah,
    //           checkbox: board.sensorPosition.right.checkbox ?? 0,
    //         }
    //       : null,
    //   }
    // : { left: null, right: null},
    //     switches: board.switches.map(switch_ => ({
    //       id: switch_.id,//before1 id: switch_.swid,
    //       //type: switch_.type && switch_.type !== 'N/A' ? switch_.type : null, // Prevent defaulting// before type: switch_.type,
    //       type: switch_.type,
    //       position: switch_.position ?? null,
    //       location:  switch_.location ?? null,
    //       features: { ...switch_.features }
    //     }))
    //   })),
    //   subLocation:room.subLocation.map(attached => ({
    //     location: attached.location,
    //     type: 'attached',
    //     switchboards: attached.switchboards.map(board => ({
    //       id: board.id,
    //       material: board.material,
    //       boardType: board.boardType || 'none',
    //       isDecorative: board.isDecorative,
    //       switches: board.switches.map(switch_ => ({
    //         id: switch_.id,//before id: switch_.swid,
    //         type: switch_.type,
    //         features: { ...switch_.features }
    //       }))
    //     }))
    //   }))
    // }));

       // Build FlatData for backend with IDs starting from 3
    const FlatData = flatData.map((room) => ({
      location: room.location,
      type: selectedType === 'Custom' ? 'custom' : 'default',
      switchboards: room.switchboards.map((board, idx) => ({
        id: String(idx + 3), // backend IDs start from 3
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
          id: String(idx + 3), // shift attached IDs too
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
  //   const requestBody = {
  //     userId: user.id,
  //     Email: user.email,  // Ensure Email is sent
  //     houseType: selectedType,
  //     FlatData,  // Matching PHP expected key
  //   //   flat_unique_id: "sath1", 
  //   // customer_id:  "1", 
  //   // site_name:  "Bangalore"
  //   flat_unique_id: "12345",
  // customer_id: "67890",
  // site_name: "MySite",
  // location: "Some Location",
  // selectedMaterial: "Concrete", 
  //   };

    // console.log('Configuration to send:', JSON.stringify(
    //   {...FlatData,email},null,2)); 
      
      const requestBody = {
        //formData,
        email, // Ensure the backend gets the correct key
        FlatData
      };
      console.log("Sending data:", JSON.stringify({requestBody}, null, 2));

    //Call the API to save the configuration
    try {
      const response = await axios.post(`${process.env.REACT_APP_API_URL}/configurator.php`, 
        requestBody,
        { headers: { 'Content-Type': 'application/json' } } 
        
    );
      console.log('Server response:', response.data);
      alert('Data saved Succesfully');
       // Save to your local DB or state
      saveHouseConfig(user.id, FlatData);
       //Redirect to BOQ page
       dispatch(setBOQData(FlatData)); // Set in Redux
      navigate('/boq');
  } catch (error) {
      console.error('Error sending data:', error);
  }
    saveHouseConfig(user.id,FlatData);
   };

  return (
    <button
      onClick={handleSave}
      className="fixed bottom-6 right-6 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg shadow-lg transition-colors flex items-center gap-2"
    >
      <Save size={20} />
      Save Configuration
    </button>
  );
};

export default SaveConfig;