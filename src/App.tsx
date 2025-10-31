
// import React, { useEffect } from 'react';
// import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
// import { useSelector } from 'react-redux';

// import { RootState } from './store/store';
// import Landing from './pages/Landing';
// import ProfileForm from './components/Profile/ProfileForm';
// import HouseConfiguration from './pages/HouseConfiguration';
// import HouseTypeSelector from './components/HouseTypeSelector';
// import HeaderControls from './components/HeaderControls';
// import { useViewportHeight } from './hooks/useViewportHeight';

// function App() {
//   useViewportHeight();
//   const navigate = useNavigate();
//   const location = useLocation();

//   const { user } = useSelector((state: RootState) => state.auth);
//   const { data: profile } = useSelector((state: RootState) => state.profile);
//   const selectedType = useSelector((state: RootState) => state.house.selectedType);

//   useEffect(() => {
//     if (user && location.pathname === '/landing') {
//       navigate('/profile-setup', { replace: true });
//     }
//   }, [user, location.pathname, navigate]);

//   return (
//     <div className="flex flex-col h-dvh">
//       <HeaderControls />
//       <main className="flex-1">
//         <Routes>
//           <Route path="/landing" element={<Landing user={user} />} />
//           <Route path="/profile-setup" element={<ProfileForm />} />
//           <Route path="/select-house-type" element={<HouseTypeSelector />} />
//           <Route path="/house-configuration" element={<HouseConfiguration />} />
//           <Route path="/" element={<Landing user={user} />} />
//           <Route path="*" element={<Landing user={user} />} />
//         </Routes>
//       </main>
//     </div>
//   );
// }

// export default App;


import React, { useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';

import { RootState } from './store/store';
import Landing from './pages/Landing';
import ProfileForm from './components/Profile/ProfileForm';
import HouseConfiguration from './pages/HouseConfiguration';
import HouseTypeSelector from './components/HouseTypeSelector';
import HeaderControls from './components/HeaderControls';
import BOQPage from './pages/BOQPage';
import EmployeeDetails from './pages/EmployeeDetails';
import { useViewportHeight } from './hooks/useViewportHeight';
import Navbar from './components/Landing/Navbar';

function App() {
  useViewportHeight();
  const navigate = useNavigate();
  const location = useLocation();

  const { user } = useSelector((state: RootState) => state.auth);
  const { data: profile } = useSelector((state: RootState) => state.profile);
  const selectedType = useSelector((state: RootState) => state.house.selectedType);

  // Redirect to profile setup only when appropriate
  // useEffect(() => {
  //   if (user && location.pathname === '/landing') {
  //     navigate('/profile-setup', { replace: true });
  //   }

  //   // Optional: guard against reaching deeper pages directly
  //   if (!user && location.pathname !== '/landing') {
  //     navigate('/landing', { replace: true });
  //   }

  //   if (user && !profile?.isProfileComplete && location.pathname === '/select-house-type') {
  //     navigate('/profile-setup', { replace: true });
  //   }

  //   if (user && profile?.isProfileComplete && !selectedType && location.pathname === '/house-configuration') {
  //     navigate('/select-house-type', { replace: true });
  //   }
  // }, [user, profile, selectedType, location.pathname, navigate]);



//   useEffect(() => {
//   // Redirect unauthenticated users away from protected routes
//   if (!user && location.pathname !== '/landing') {
//     navigate('/landing', { replace: true });
//     return;
//   }

//   // Redirect authenticated users away from /landing only if they're not returning via back
//   if (user && location.pathname === '/landing' && !document.referrer.includes('/')) {
//     navigate('/profile-setup');
//     return;
//   }

//   // If trying to access house type without completing profile
//   if (user && location.pathname === '/select-house-type' && !profile?.isProfileComplete) {
//     navigate('/profile-setup');
//     return;
//   }

//   // If trying to access config without selecting type
//   if (user && location.pathname === '/house-configuration') {
//     if (!profile?.isProfileComplete) {
//       navigate('/profile-setup');
//       return;
//     }
//     if (!selectedType) {
//       navigate('/select-house-type');
//       return;
//     }
//   }
// }, [user, profile?.isProfileComplete, selectedType, location.pathname, navigate]);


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



// import React from 'react';
// import { Routes, Route } from 'react-router-dom';
// import { useSelector } from 'react-redux';

// import Landing from './pages/Landing';
// import ProfileForm from './components/Profile/ProfileForm';
// import HouseConfiguration from './pages/HouseConfiguration';
// import RoomConfiguration from './components/RoomConfiguration';
// import HouseTypeSelector from './components/HouseTypeSelector';
// import HeaderControls from './components/HeaderControls';
// import ProtectedRoute from './components/ProtectedRoute';

// import { RootState } from './store/store';
// import { useViewportHeight } from './hooks/useViewportHeight';

// function App() {
//   useViewportHeight();

//   const { user } = useSelector((state: RootState) => state.auth);
//   const { data: profile } = useSelector((state: RootState) => state.profile);
//   const selectedType = useSelector((state: RootState) => state.house.selectedType);

//   return (
//     <div className="flex flex-col h-dvh">
//       <HeaderControls /> {/* ✅ Back + Logout or Sign In/Sign Up */}
//       <main className="flex-1 pt-12">
//         <Routes>
//           <Route path="/landing" element={<Landing />} />

//           <Route
//             path="/profile-setup"
//             element={
//               <ProtectedRoute condition={!!user} redirectTo="/landing">
//                 <ProfileForm />
//               </ProtectedRoute>
//             }
//           />

//           <Route
//             path="/select-house-type"
//             element={
//               <ProtectedRoute condition={!!(user && profile?.isProfileComplete)} redirectTo="/profile-setup">
//                 <HouseTypeSelector />
//               </ProtectedRoute>
//             }
//           />

//           <Route
//             path="/house-configuration"
//             element={
//               <ProtectedRoute
//                 condition={!!(user && profile?.isProfileComplete && selectedType)}
//                 redirectTo="/select-house-type"
//               >
//                 <HouseConfiguration />
//               </ProtectedRoute>
//             }
//           />

//           {/* Optional route for testing */}
//           <Route path="/room-config" element={<RoomConfiguration houseType="2BHK" onBack={() => window.history.back()} />} />

//           {/* Catch-all route */}
//           <Route path="*" element={<Landing />} />
//         </Routes>
//       </main>
//     </div>
//   );
// }

// export default App;

