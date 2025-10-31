import axios from 'axios';
import { UserProfile } from '../types/profile';

 
//const API_URL='http://localhost/Credentials/Allapis/profilesetup.php';
// Demo profile data
// const DEMO_PROFILE = {
//   //userId: 'demo-123',
//   location: 'Silicon Valley',
//   towerName: 'Tech Tower',
//   flatNumber: '42',
//   floor: '4',
//   isProfileComplete: true
// };

export const profileApi = {
  updateProfile: async (profile: UserProfile): Promise<UserProfile> => {
    // For demo, simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Return mock successful response
    return {
      //...DEMO_PROFILE,
      ...profile,
      isProfileComplete: true
    };
  },

//   getProfile: async (userId: string): Promise<UserProfile> => {
//     // For demo, simulate API delay
//     await new Promise(resolve => setTimeout(resolve, 500));
    
//     // Return demo profile if it matches demo user
//     // if (userId === 'demo-123') {
//     //   return DEMO_PROFILE;
//     // }
    
//     // Return empty profile for new users
//     return {
//       //customer_id,
//       email:'',
//       location: '',
//       siteName: '',
//       towerName: '',
//       flatNumber: '',
//       floor: '',
//       isProfileComplete: false
//     };
//   }
 };

// const API_URL = 'http://localhost/Credentials/Allapis/profilesetup.php'; // Replace with your actual API endpoint

// export const profileApi = {
//   updateProfile: async (profile: UserProfile): Promise<UserProfile> => {
//     try {
//       const response = await axios.post(`${API_URL}/update`, profile, {
//         headers: { 'Content-Type': 'application/json' }
//       });
//       return response.data; // Return updated profile
//     } catch (error) {
//       console.error('Error updating profile:', error);
//       throw error;
//     }
//   },
//   getProfile: async (email: string): Promise<UserProfile> => {
//     try {
//       const response = await axios.get(`${API_URL}/getProfile`, {
//         params: { email },
//       });
  
//       // Ensure data exists and return it; otherwise, return a default profile
//       return response.data ?? {
//         userId: '',
//         location: '',
//         towerName: '',
//         flatNumber: '',
//         floor: '',
//         isProfileComplete: false,
//       };
//     } catch (error) {
//       console.error("Error fetching profile:", error);
//       throw new Error("Failed to fetch profile"); // Handle error properly
//     }
//   }
  
  
// };


// Demo profile data
// const DEMO_PROFILE = {
//   userId: 'demo-123',
//   location: 'Silicon Valley',
//   towerName: 'Tech Tower',
//   flatNumber: '42',
//   floor: '4',
//   isProfileComplete: true
// };

// export const profileApi = {
//   updateProfile: async (profile: UserProfile): Promise<UserProfile> => {
//     // For demo, simulate API delay
//     await new Promise(resolve => setTimeout(resolve, 500));
    
//     // Return mock successful response
//     return {
//       ...DEMO_PROFILE,
//       ...profile,
//       isProfileComplete: true
//     };
//   },

//   getProfile: async (userId: string): Promise<UserProfile> => {
//     // For demo, simulate API delay
//     await new Promise(resolve => setTimeout(resolve, 500));
    
//     // Return demo profile if it matches demo user
//     if (userId === 'demo-123') {
//       return DEMO_PROFILE;
//     }
    
//     // Return empty profile for new users
//     return {
//       userId,
//       location: '',
//       towerName: '',
//       flatNumber: '',
//       floor: '',
//       isProfileComplete: false
//     };
//   }
// };