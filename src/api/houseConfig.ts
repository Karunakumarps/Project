import axios from 'axios';
import { Room } from '../store/types';

const API_URL = 'http://52.66.113.96/i-switch/configurator/configurator.php';

export const saveHouseConfig = async (userId: string, rooms: Room[]) => {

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