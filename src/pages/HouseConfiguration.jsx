
import React from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import RoomConfiguration from '../components/RoomConfiguration';

// import SaveConfig from '../components/SaveConfig';
// import { RootState } from '../store/store';
// import { HouseType } from '../store/types';
import { useEffect } from 'react';

const HouseConfiguration = () => {
  const selectedType = useSelector((state) => state.house.selectedType);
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
        <RoomConfiguration houseType={selectedType } onBack={handleBack} />
        {/* <SaveConfig /> */}
      </div>
    </div>
  );
};

export default HouseConfiguration;
