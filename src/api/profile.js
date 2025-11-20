import axios from 'axios';
// import { UserProfile } from '../types/profile';

 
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
  updateProfile: async (profile) => {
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

