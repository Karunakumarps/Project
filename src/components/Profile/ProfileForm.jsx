import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Icons } from '../ui/icons';
import { useLocation } from "react-router-dom";

import { profileApi } from '../../api/profile';
import { setProfile, setError, setLoading } from '../../store/profileSlice';
// import { RootState } from '../../store/store';
//import { setFormData } from '../../store/profileSlice';
import axios from 'axios';

const ProfileForm = () => {
  const location = useLocation();
  const role = location.state?.selectedRole || localStorage.getItem("selectedRole");
  console.log("role from location.state or localStorage:", role);
  // console.log("ProfileForm received role:", role);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const { loading, error } = useSelector((state) => state.profile);
  const { data: profile } = useSelector((state) => state.profile);


  const [isEditingLocation, setIsEditingLocation] = useState(false);
  const [isEditingSiteName, setIsEditingSiteName] = useState(false);
  const [isEditingTowerName, setIsEditingTowerName] = useState(false);
  const [isEditingFlateNumber, setIsEditingFlateNumber] = useState(false);
  const [isEditingFloor, setIsEditingFloor] = useState(false);


  const [email, setEmail] = useState(user?.email || "");//const [email, setEmail] = useState("");
  const [formData, setFormData] = useState(
    role === "user"
      ? {
        location: '',
        siteName: '',
        towerName: '',
        flatNumber: '',
        floor: ''
      }
      : {
        email: user?.email || "",
        fullName: '',
        employeeId: '',
        department: '',
        position: '',
        phoneNumber: ''
      }
  );
  

  useEffect(() => {
    if (user?.email) {
      setEmail(user.email);
      if (profile?.isProfileComplete) {
        // navigate('/house-configuration', { replace: true });
        navigate('/profile-setup', { replace: true });
      }
    }
  }, [user?.email]);
  //console.log("Email being sent:", email);


  useEffect(() => {

    let mounted = true;

    const loadProfile = async () => {
      if (!user?.email) return;

      try {
          dispatch(setLoading(true));
      if (role === "user") {
        
          //const profile = formData; 
          // Fetch saved profile data from the backend API
          const response = await axios.get(
            `${import.meta.env.VITE_APP_API_URL}/configurator/get_user_data.php?email=${user.email}`
          );
       
          const profile = response.data.profileData?.[0] ?? {};
          // use formData as fallback if nothing is fetched

          if (mounted) {
            setFormData((prev) => ({
              location: profile?.location || prev.location,
              siteName: profile?.siteName || prev.siteName,
              towerName: profile?.towerName || prev.towerName,
              flatNumber: profile?.flatNumber || prev.flatNumber,
              floor: profile?.floor || prev.floor
            }));
          }
        }else if (role === "employee") {
        // Fetch employee data
        const response = await axios.get(
          `${import.meta.env.VITE_APP_API_URL}/configurator/employee_data.php?email=${encodeURIComponent(user.email)}`
        );
        const emp = response.data ?? {};
        if (mounted) {
          setFormData((prev) => ({
            email: emp.email || prev.email,
            fullName: emp.fullName || prev.fullName,
            employeeId: emp.employeeId || prev.employeeId,
            department: emp.department || prev.department,
            position: emp.position || prev.position,
            phoneNumber: emp.phone || prev.phoneNumber,
          }));
        }
      }
      } 
        catch (err) {
          if (mounted) {
            dispatch(setError(err instanceof Error ? err.message : 'Failed to load profile'));
          }
        } finally {
          if (mounted) {
            dispatch(setLoading(false));
          }
        }
      
    };

    loadProfile();

    return () => {
      mounted = false;
    };
  }, [user, dispatch]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    // console.log(`${name}:`, value);
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      console.log("email:", email);
      dispatch(setLoading(true));

       let profileData;
    if (role === "user") {
      profileData = {
        role: "user",
        email: email,
        isProfileComplete: true,
        location: formData.location || "",
        siteName: formData.siteName || "",
        towerName: formData.towerName || "",
        flatNumber: formData.flatNumber || "",
        floor: formData.floor || "",
      };
    } else {
      profileData = {
        role: "employee", // explicitly set,
        email: (formData ).email,
        isProfileComplete: true,
        fullName: (formData ).fullName,
        employeeId: (formData ).employeeId,
        department: (formData ).department,
        position: (formData ).position,
        phoneNumber: (formData).phoneNumber,
      };
    }
    console.log("role:",role);
      console.log("Profile Data being sent:", JSON.stringify(profileData, null, 2));
      console.log("email:", email);
      console.log("Profile Data being sent:", JSON.stringify(profileData, null, 2));

    

      // Replace with endpoint for saving to saved_data.json
      const updatedProfile = await axios.post(
        `${import.meta.env.VITE_APP_API_URL}/configurator/customer_details.php`,
        [profileData],
        { headers: { "Content-Type": "application/json" } }
      );
      
      console.log("Customer Details Response:", updatedProfile.data);

      if (!updatedProfile || !updatedProfile.data) {
        throw new Error("Invalid response from server" + JSON.stringify(updatedProfile.data));
      }
    

      if (updatedProfile.data.success) {
        const updatedProfile = await profileApi.updateProfile(profileData);
        dispatch(setProfile(updatedProfile));
        //dispatch(setProfile({ ...profileData, isProfileComplete: true })); // Update Redux state
        console.log("selectedRole from localStorage:", localStorage.getItem("selectedRole"));
        if (role === "user") {
        console.log("Navigating to /select-house-type...");
        //  navigate('/house-configuration');
        navigate('/select-house-type');
        } else {
        console.log("Navigating to /employee...");
        navigate('/employee');
        }

      } else {
        dispatch(setError(updatedProfile.data.message));
      }
    } catch (err) {
      dispatch(setError(err instanceof Error ? err.message : 'Failed to update profile'));
    } finally {
      dispatch(setLoading(false)); // Stop loading in case of error
    }
  };



  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-gray-800 rounded-2xl shadow-xl p-8"
      >
        <div className="flex items-center gap-3 mb-8">
          <Icons.User className="text-blue-400" size={28} />
          <h1 className="text-2xl font-bold text-white">Complete Your Profile</h1>
        </div>

        {error && (
          <div className="mb-6 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-500 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* {role === "user" ? (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Location
                </label>
                <div className="flex items-center">
                  {isEditingLocation ? (
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      className="flex-1 bg-gray-700 text-white rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                      placeholder="Enter your location"
                      autoFocus
                      onBlur={() => setIsEditingLocation(false)} // hide input on blur (optional)
                    />
                  ) : (
                    <span className="flex-1 text-white">{formData.location || 'No location set'}</span>
                  )}
                  <button type="button" className="ml-2"
                    onClick={() => setIsEditingLocation(true)}
                    aria-label="Edit Location"
                  >
                    <Icons.Pencil className="h-4 w-4 text-gray-400" />
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Site Name
                </label>
                <div className="flex items-center">
                  {isEditingSiteName ? (
                    <input
                      type="text"
                      name="siteName"
                      value={formData.siteName}
                      onChange={handleChange}
                      className="flex-1 bg-gray-700 text-white rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                      placeholder="Enter your site name"
                      autoFocus
                      onBlur={() => setIsEditingSiteName(false)}
                    />
                  ) : (
                    <span className="flex-1 text-white">{formData.siteName || 'No siteName set'}</span>
                  )}

                  <button type="button" className="ml-2"
                    onClick={() => setIsEditingSiteName(true)}
                    aria-label="Edit SiteName"
                  >
                    <Icons.Pencil className="h-4 w-4 text-gray-400" />
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Tower Name
                </label>
                <div className="flex items-center">
                  <input
                    type="text"
                    name="towerName"
                    value={formData.towerName}
                    onChange={handleChange}
                    className="w-full bg-gray-700 text-white rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    placeholder="Enter tower name"
                    autoFocus
                    onBlur={() => setIsEditingSiteName(false)}
                  />
                  <button type="button" className="ml-2">
                    <Icons.Pencil className="h-4 w-4 text-gray-400" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Flat Number
                  </label>
                  <div className="flex items-center">
                    <input
                      type="text"
                      name="flatNumber"
                      value={formData.flatNumber}
                      onChange={handleChange}
                      className="w-full bg-gray-700 text-white rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                      placeholder="Enter flat number"
                    />
                    <button type="button" className="ml-2">
                      <Icons.Pencil className="h-4 w-4 text-gray-400" />
                    </button>
                  </div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Floor
                  </label>
                  <div className="flex items-center">
                    <input
                      type="text"
                      name="floor"
                      value={formData.floor}
                      onChange={handleChange}
                      className="w-full bg-gray-700 text-white rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                      placeholder="Enter floor"
                    />
                    <button type="button" className="ml-2">
                      <Icons.Pencil className="h-4 w-4 text-gray-400" />
                    </button>
                  </div>
                </div>
              </div>

              <div>

              </div>
            </>
          )  */}
          {role === "user" ? (
            <>
              {/* Group 1: Location Details */}
              <div className="space-y-4">
                <div>
                  <label htmlFor="location" className="block text-sm font-medium text-gray-400 mb-2">
                    Location
                  </label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    className="w-full bg-gray-700 text-white rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-colors"
                    placeholder="Enter your location"
                  />
                </div>
                <div>
                  <label htmlFor="siteName" className="block text-sm font-medium text-gray-400 mb-2">
                    Site Name
                  </label>
                  <input
                    type="text"
                    id="siteName"
                    name="siteName"
                    value={formData.siteName}
                    onChange={handleChange}
                    className="w-full bg-gray-700 text-white rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-colors"
                    placeholder="Enter your site name"
                  />
                </div>
              </div>

              {/* Subtle Divider */}
              <hr className="border-gray-700" />

              {/* Group 2: Unit Details */}
              <div className="space-y-4">
                <div>
                  <label htmlFor="towerName" className="block text-sm font-medium text-gray-400 mb-2">
                    Tower Name
                  </label>
                  <input
                    type="text"
                    id="towerName"
                    name="towerName"
                    value={formData.towerName}
                    onChange={handleChange}
                    className="w-full bg-gray-700 text-white rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-colors"
                    placeholder="Enter tower name (e.g., Rainbow)"
                  />
                </div>

                {/* Fixed Grid Layout */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="flatNumber" className="block text-sm font-medium text-gray-400 mb-2">
                      Flat Number
                    </label>
                    <input
                      type="text"
                      id="flatNumber"
                      name="flatNumber"
                      value={formData.flatNumber}
                      onChange={handleChange}
                      className="w-full bg-gray-700 text-white rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-colors"
                      placeholder="e.g., A-101"
                    />
                  </div>
                  <div>
                    <label htmlFor="floor" className="block text-sm font-medium text-gray-400 mb-2">
                      Floor
                    </label>
                    <input
                      type="number"
                      id="floor"
                      name="floor"
                      value={formData.floor}
                      onChange={handleChange}
                      className="w-full bg-gray-700 text-white rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-colors [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                      placeholder="e.g., 10"
                    />
                  </div>
                </div>
              </div>
            </>
          ) 
          : (
            <>
              {/* EMPLOYEE FIELDS */}
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={(formData ).email}
                  onChange={handleChange}
                  className="w-full bg-gray-700 text-white rounded-lg px-4 py-3"
                  placeholder="Enter email"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  value={(formData ).fullName}
                  onChange={handleChange}
                  className="w-full bg-gray-700 text-white rounded-lg px-4 py-3"
                  placeholder="Enter full name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Employee ID</label>
                <input
                  type="text"
                  name="employeeId"
                  value={(formData ).employeeId}
                  onChange={handleChange}
                  className="w-full bg-gray-700 text-white rounded-lg px-4 py-3"
                  placeholder="Enter employee ID"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Department</label>
                <input
                  type="text"
                  name="department"
                  value={(formData ).department}
                  onChange={handleChange}
                  className="w-full bg-gray-700 text-white rounded-lg px-4 py-3"
                  placeholder="Enter department"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Position</label>
                <input
                  type="text"
                  name="position"
                  value={(formData).position}
                  onChange={handleChange}
                  className="w-full bg-gray-700 text-white rounded-lg px-4 py-3"
                  placeholder="Enter position"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Phone Number</label>
                <input
                  type="text"
                  name="phoneNumber"
                  value={(formData ).phoneNumber}
                  onChange={handleChange}
                  className="w-full bg-gray-700 text-white rounded-lg px-4 py-3"
                  placeholder="Enter phone number"
                />
              </div>
            </>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-500 hover:bg-blue-600 disabled:bg-blue-500/50 text-white py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            {loading ? (
              <span className="inline-block w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <Icons.ChevronRight size={20} />
                Continue to Home Configuration
              </>
            )}
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default ProfileForm;