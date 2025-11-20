import axios from 'axios';
// import { Room } from '../store/types';

const API_URL = `${import.meta.env.VITE_APP_API_URL}/configurator/configurator.php`;

const saveHouseConfig = async (userId, rooms) => {

  console.log("room" , rooms)
  try {
    const response = await axios.post(`${API_URL}/house-config`, {
      userId,
      rooms
    });
    return response.data;
  } catch (error) {
    console.error('Error saving house configuration:', error);
    throw error;
  }
};
export { saveHouseConfig };