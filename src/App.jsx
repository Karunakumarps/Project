
import React, { useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Landing from './pages/Landing';
import ProfileForm from './components/Profile/ProfileForm';
import HouseConfiguration from './pages/HouseConfiguration';

import HouseTypeSelector from './components/HouseTypeSelector';
import HeaderControls from './components/HeaderControls';
import BOQPage from './pages/BOQPage';
import EmployeeDetails from './pages/EmployeeDetails';
import { useViewportHeight } from './hooks/useViewportHeight';
import Navbar from './components/Landing/Navbar';
// import { resolveModuleNameFromCache } from 'typescript';

function App() {
  useViewportHeight();
  
  const navigate = useNavigate();
  const location = useLocation(); 

  const { user } = useSelector((state) => state.auth);
  const { data: profile } = useSelector((state) => state.profile);
  const selectedType = useSelector((state) => state.house.selectedType);

  return (
    <div className="flex flex-col h-dvh"> 
      <HeaderControls />  
      <main className="flex-1">
        <Routes> 
          <Route path="/landing" element={<Landing user={user} />} /> 
          <Route path="/Navbar" element={<Navbar />} />
          <Route path="/profile-setup" element={<ProfileForm />} />
          <Route path="/select-house-type" element={<HouseTypeSelector />} />      
          <Route path="/house-configuration" element={<HouseConfiguration />} /> 
          <Route path="/boq" element={<BOQPage />} />
          <Route path="/employee" element={<EmployeeDetails />} />
          <Route path="/" element={<Landing user={user} />} />
          <Route path="*" element={<Landing user={user} />} />
        </Routes>
      </main>
    </div> 
  ); 
}

export default App;

