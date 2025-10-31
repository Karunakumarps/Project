// // import React, { useState } from 'react';
// // import Navbar from '../components/Landing/Navbar';
// // import Hero from '../components/Landing/Hero';
// // import Features from '../components/Landing/Features';
// // import Benefits from '../components/Landing/Benefits';
// // import MobileControlled from '../components/Landing/MobileControlled';
// // import RoomSensor from '../components/Landing/RoomSensor';
// // import Testimonials from '../components/Landing/Testimonials';

// //  const Landing = () => {
// //   const [isAuthOpen, setIsAuthOpen] = useState(false);
// //   const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signup');

// //   const handleGetStarted = () => {
// //     setAuthMode('signup');
// //     setIsAuthOpen(true);
// //   };

// //   return (
// //     <div className="min-h-screen bg-gray-900">
// //       <Navbar 
// //         isAuthOpen={isAuthOpen}
// //         setIsAuthOpen={setIsAuthOpen}
// //         authMode={authMode}
// //         setAuthMode={setAuthMode}
// //       />
// //       <Hero onGetStarted={handleGetStarted} />
// //       <Features />
// //       <MobileControlled />
// //       <RoomSensor />
// //       <Benefits />
// //       <Testimonials />
// //     </div>
// //   );
// // };


// // export default Landing;


import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../components/Landing/Navbar";
import Hero from "../components/Landing/Hero";
import Features from "../components/Landing/Features";
import Benefits from "../components/Landing/Benefits";
import MobileControlled from "../components/Landing/MobileControlled";
import RoomSensor from "../components/Landing/RoomSensor";
import Testimonials from "../components/Landing/Testimonials";
import { useSelector } from "react-redux";
import { RootState } from "../store/store";
import {  useNavigate } from "react-router-dom";
import { authApi } from "../api/auth";

type RoleType = "user" | "employee";

const Landing: React.FC<{ user?: any }> = ({ user }) => {
  const location = useLocation();
  const locationState = (location.state || {}) as { signupAsUser?: boolean };
  const navigate = useNavigate();

  // single, consistent name for the incoming email from navigation state
  const emailFromState = (location.state as any)?.email ?? "";
// read navigate state (e.g. navigate("/landing", { state: { signupAsUser: true } }))
  const signupAsUser = (location.state as any)?.signupAsUser === true;

  const incomingEmail = (location.state as any)?.email ?? "";
  // Auth / role modal state
  const [isAuthOpen, setIsAuthOpen] = useState<boolean>(false);
  const [authMode, setAuthMode] = useState<"signin" | "signup">("signup");
  const [isRoleSelectorOpen, setIsRoleSelectorOpen] = useState<boolean>(false);
  const [selectedRole, setSelectedRole] = useState<RoleType | null>(null);

  const [shouldShowLogout, setShouldShowLogout] = useState(false);

  // NEW: flags to tell Navbar what to render for this visit
  const [forceShowEmployeeBack, setForceShowEmployeeBack] = useState(false);
  const [forceShowLogout, setForceShowLogout] = useState(false);

  // Optional: get redux user if needed
  const reduxUser = useSelector((state: RootState) => state.auth.user);

  // When landing is visited with { signupAsUser: true } open signup modal and set role = 'user'
  
  // useEffect(() => {
  //   if (locationState.signupAsUser) {
  //     setAuthMode("signup");
  //     setSelectedRole("user");
  //     setIsRoleSelectorOpen(false);
  //     setIsAuthOpen(true);

  //     try {
  //       localStorage.setItem("selectedRole", "user");
  //     } catch (e) {
  //       // ignore storage errors
  //       console.warn("Could not persist selectedRole", e);
  //     }
  //   }
  //   // run this effect only once (on mount)
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, []);

    // If the page was navigated with { signupAsUser: true } open signup-as-user once,
  // then clear the navigation state (so reload doesn't reopen it).
  // parent info fetched by employee email (Add Home -> Landing flow)
  const [parentInfo, setParentInfo] = useState<{ parentId?: string | null; parentName?: string | null } | null>(null);
  const [parentLoading, setParentLoading] = useState(false);
  const [parentError, setParentError] = useState<string | null>(null);

  useEffect(() => {
    if (signupAsUser) {
      // open signup modal as user
      setAuthMode("signup");
      setSelectedRole("user");
      setIsRoleSelectorOpen(false);
      setIsAuthOpen(true);

       // INFORM NAVBAR: show employee back button & show logout/login/signup block for this visit
      setForceShowEmployeeBack(true);
      setForceShowLogout(true);
       try {
        localStorage.setItem("selectedRole", "user");
      } catch (e) {
        /* ignore */
      }

      // fetch parent id if email present
      const emailToUse = emailFromState || (user?.email ?? "");
      if (emailToUse) {
        setParentLoading(true);
        setParentError(null);
        setParentInfo(null);

        authApi
          .getParentid(emailToUse)
          .then((res) => {
            // normalize shape: your API might return parentId or parent_id etc.
            const parentId = res?.parentId ?? res?.parent_id ?? null;
            const parentName = res?.parentName ?? res?.parent_name ?? null;
            setParentInfo({ parentId, parentName });
          })
          .catch((err) => {
            console.error("Failed to fetch parent info:", err);
            setParentError("Failed to fetch parent information.");
            setParentInfo(null);
          })
          .finally(() => setParentLoading(false));
      }

      // clear flag from history so refresh won't re-open the modal
      // use replace to avoid adding another entry to history
      navigate(location.pathname, { replace: true, state: {} });
    }
    // run once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  // Open auth flow helper (used by Navbar)
  const openAuthFlow = (mode: "signin" | "signup") => {
    setAuthMode(mode);

    // For signups we want role = 'user' automatically and open the modal
    if (location.state?.signupAsUser) {
    if (mode === "signup") {
      setSelectedRole("user");
      setIsRoleSelectorOpen(false);
      setIsAuthOpen(true);
      try {
        localStorage.setItem("selectedRole", "user");
      } catch (e) {}
      return;
    }
  }

    // signin: if role already selected, open auth; otherwise show role selector
    if (selectedRole) {
      setIsAuthOpen(true);
    } else {
      setIsRoleSelectorOpen(true);
    }
  };

  // Choose role from role selector
  const handleRoleSelect = (role: RoleType) => {
    setSelectedRole(role);
    try {
      localStorage.setItem("selectedRole", role);
    } catch (e) {}
    setIsRoleSelectorOpen(false);
    setIsAuthOpen(true); 
  };

  // Hero's get started -> signup as user
  const handleHeroGetStarted = () => {
    setAuthMode("signup");
    setSelectedRole("user");
    setIsRoleSelectorOpen(false);
    setIsAuthOpen(true);
    try {
      localStorage.setItem("selectedRole", "user");
    } catch (e) {}
  };

  return (
    <div className="min-h-screen bg-white-900">
      <Navbar
        isAuthOpen={isAuthOpen}
        setIsAuthOpen={setIsAuthOpen}
        authMode={authMode}
        setAuthMode={setAuthMode}
        user={user ?? reduxUser}
        openAuthFlow={openAuthFlow}
        selectedRole={selectedRole}
        setSelectedRole={setSelectedRole}
        isRoleSelectorOpen={isRoleSelectorOpen}
        setIsRoleSelectorOpen={setIsRoleSelectorOpen}
         // NEW props (minimal): tell Navbar to show Back button and the Logout block for this visit
        forceShowEmployeeBack={forceShowEmployeeBack}
        forceShowLogout={forceShowLogout}
        // pass incoming email so Navbar/AuthModal can prefill if you wire it there
        incomingEmail={emailFromState || (user?.email ?? "")}
        // pass parent info so Navbar/AuthModal can display parentId
        // make sure your Navbar & AuthModal accept and use these props
        parentInfo={parentInfo}
        parentLoading={parentLoading}
        parentError={parentError}
      />

      <Hero onGetStarted={handleHeroGetStarted} />

      <Features />
      <MobileControlled />
      <RoomSensor />
      <Benefits />
      <Testimonials />
    </div>
  );
};
 
export default Landing;

// import React, { useState,useEffect } from 'react';
// import Navbar from '../components/Landing/Navbar';
// import Hero from '../components/Landing/Hero';
// import Features from '../components/Landing/Features';
// import Benefits from '../components/Landing/Benefits';
// import MobileControlled from '../components/Landing/MobileControlled';
// import RoomSensor from '../components/Landing/RoomSensor';
// import Testimonials from '../components/Landing/Testimonials';
// import { useDispatch } from 'react-redux';
// import { useNavigate } from 'react-router-dom';
// import { useSelector } from "react-redux";
// import { RootState } from "../store/store";
// import { useLocation } from 'react-router-dom';
// const Landing = ({ user }: { user: any }) => {

//     const location = useLocation();
//   const locationState = (location.state || {}) as { signupAsUser?: boolean };
//   const [isAuthOpen, setIsAuthOpen] = useState(false);
//   const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signup');
// const dispatch = useDispatch();
//   const navigate = useNavigate();
// const reduxUser = useSelector((state: RootState) => state.auth.user);
//   const role = user?.role ?? null;
//   // State for role modal
//   const [isRoleSelectorOpen, setIsRoleSelectorOpen] = React.useState(false);
//   const [selectedRole, setSelectedRole] = React.useState<'user' | 'employee' | null>(null);
//   const handleGetStarted = () => {
//     setAuthMode('signup');
//     setIsAuthOpen(true);
//   };
//   const openAuthFlow = (mode: 'signin' | 'signup') => {
//   setAuthMode(mode);
//   if (selectedRole) {
//     setIsAuthOpen(true);
//   } else {
//     setIsRoleSelectorOpen(true);
//   }
// };

// const handleRoleSelect = (role: 'user' | 'employee') => {
//      console.log('Navbar: handleRoleSelect:', role);
//     setSelectedRole(role);
//     setIsRoleSelectorOpen(true);
//     setIsAuthOpen(true);
//     // persist immediately so other routes/components can read it
//     try {
//     localStorage.setItem('selectedRole', role);
//   } catch (e) {
//     console.warn('Failed to persist selectedRole', e);
//   }

//   setIsRoleSelectorOpen(false); // close selector
//   setIsAuthOpen(true); 
//   };
//     useEffect(() => {
//       if (role === "employee") {
//         handleRoleSelect("user");
//       }
//     }, [role, handleRoleSelect]);
//   return (
//     <div className="min-h-screen bg-white-900">
//       <Navbar 
//         isAuthOpen={isAuthOpen}  
//         setIsAuthOpen={setIsAuthOpen}
//         authMode={authMode}
//         setAuthMode={setAuthMode}
//         user={user} 
//         openAuthFlow={openAuthFlow}          
//         selectedRole={selectedRole}           
//         setSelectedRole={setSelectedRole}     
//         isRoleSelectorOpen={isRoleSelectorOpen}
//         setIsRoleSelectorOpen={setIsRoleSelectorOpen} 
//       />
//       <Hero onGetStarted={handleGetStarted} />
//       <Features />
//       <MobileControlled />
//       <RoomSensor />
//       <Benefits />
//       <Testimonials />
//     </div>
//   );
// };

// export default Landing;