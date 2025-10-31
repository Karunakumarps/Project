import { LoginCredentials, SignupCredentials, AuthResponse, ProfileResponse } from '../types/auth';
// import { DEMO_USER, DEMO_PROFILE, validateDemoCredentials } from '../utils/authUtils';
import axios from 'axios';
import { UserProfile } from '../types/profile';
import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { resetHouseState } from '../store/houseSlice';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { logout } from '../store/authSlice';

// const [email, setEmail] = useState<any>(null);
// const user=useSelector((state:any)=>state.auth.user);
// useEffect(() => {
//       if (user?.email) {
//         setEmail(user.email);
//       }
//     }, [user?.email]);
    //console.log("Email being sent:", email);
   
    
const ProfileComponent = () => {
 
  const [email, setEmail] = useState<string | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const user = useSelector((state: any) => state.auth.user);

  // Fetch email when the user state changes
  useEffect(() => {
    if (user?.email) {
      setEmail(user.email);
    }
  }, [user?.email]);

}
const API_URL = 'http://52.66.113.96/i-switch/automation/Customer_Login.php';
export const authApi = {
  
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    try {
      const response = await axios.post(API_URL, 
       [{
        email: credentials.email,
        password: credentials.password,
      }],
      {
        headers: {
          'Content-Type': 'application/json'
        }
      });
        console.log("Email being sent from authApi:", credentials.email);
  console.log("Password being sent:", credentials.password);
      console.log("data from server" , response.data);
      console.log('Response from API:',response.data.message);
    // if (validateDemoCredentials(credentials.email, credentials.password)) {
    //   return { user: response.data.user };
    // }
    if (response.data.success) {
        return { user: response.data.user };
      } else {
        console.log("dsf" , response.data.message);
        
        throw new Error(response.data.message || 'Login failed');
      }
  } catch (error: any) {
    console.error('Error during login:', error.response?.data || error.message);
    throw new Error(error.response?.data?.message || 'Login failed. Please check your credentials.');
  }
  },


  signup: async (credentials: SignupCredentials): Promise<AuthResponse> => {
    // Simulate API delay
    //console.log("it is executing");
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const API_URL = 'http://52.66.113.96/i-switch/configurator/Customer_Registration1.php';
    try {
      //console.log("inside try block");
      const response = await axios.post(API_URL,
        [{
        username: credentials.fullName, // Adjust based on your backend structure
        email: credentials.email,
        password: credentials.password,
        // only for user role we attach refId
          refId:
            credentials.role === "user" && credentials.profile
              ? (credentials.profile as any).refId
              : undefined,
          // if employee → spread extra profile fields
          ...(credentials.role === "employee" && credentials.profile
            ? credentials.profile
            : {}),
      }],
      {
        headers: {
          'Content-Type': 'application/json'
        }
      });
      console.log("outside response variable");
      console.log("dsf" , response.data);
    if (response.data.success) {  
    return {
      user: response.data.user
      }
      console.log("dsf" , response.data.message);
    }else {
      throw new Error(response.data.message || 'Signup failed');
    }
  } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Network error. Please try again.');
  }
  },

  
  logout: async ( dispatch: any,
  navigate: (path: string) => void): Promise<void> => {
      
    localStorage.removeItem('token');
    localStorage.clear(); // Optional — clears everything

  // Reset Redux state
  dispatch(resetHouseState());
    dispatch(logout());

  // Dispatch your auth logout action if it does something like user = null
  //dispatch(logout());

  // Redirect to landing/login page
  navigate('/landing');
  },

  // getProfile: async (userId: string): Promise<ProfileResponse> => {
  //   // Simulate API delay
  //   await new Promise(resolve => setTimeout(resolve, 500));

  //   if (userId === DEMO_USER.id) {
  //     return DEMO_PROFILE;
  //   }

  //   return {
  //     userId,
  //     isProfileComplete: false
  //   };
  // }
    // fetch parent info by email (for Add Home Landing flow)
  getParentid: async (email: string) => {
      try {
    const url = 'http://52.66.113.96/i-switch/configurator/get_parentid.php'; 
    const res = await axios.post(
      url,
      { email },
      { headers: { "Content-Type": "application/json" } }
    );

    if (res.data && res.data.parentId) {
      // return res.data.parentId;
        return res.data;
    }
    return null;
  } catch (error) {
    console.error("Error fetching parentId:", error);
    throw new Error("Failed to fetch parentId");
  }
  },
  getProfile: async (email: string): Promise<UserProfile> => {

    try {
      const response = await axios.post('http://52.66.113.96/i-switch/automation/Customer_Login.php', {
        email,
        
          headers: {
            'Content-Type': 'application/json'
          }
      });
  
      if (response.data) {
        return response.data; // Return the profile if found
      }
  
      return{
        //customer_id,
        email:'',
        location: '',
        siteName:'',
        towerName: '',
        flatNumber: '',
        floor: '',
        isProfileComplete: false,
      }; // Return default profile for new users
    } catch (error) {
      console.error("Error fetching profile:", error);
      throw new Error("Failed to fetch profile");
    }
  }
  
 };