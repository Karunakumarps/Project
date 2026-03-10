
// // import React, { useEffect } from "react";
// // import { motion } from "framer-motion";
// // import { useDispatch, useSelector } from "react-redux";
// // import { useNavigate, useLocation } from "react-router-dom";

// // import { logout } from "../../store/authSlice";
// // import { resetHouseState } from "../../store/houseSlice";
// // // import { RootState } from "../store/store";

// // import AuthModal from "./AuthModal";
// // import AnimatedLogo from "../ui/AnimatedLogo";
// // import { ChevronLeft } from "lucide-react";

// // import { authApi } from "../../api/auth";


// // const Navbar = ({
// //   isAuthOpen,
// //   setIsAuthOpen,
// //   authMode,
// //   setAuthMode,
// //   user,
// //   // destructure the new props here so they exist below
// //   forceShowEmployeeBack,
// //   forceShowLogout,
// //   incomingEmail,
// // }) => {
// //   const dispatch = useDispatch();
// //   const navigate = useNavigate();
// //   const location = useLocation(); 
// //   const roleFromStore = useSelector((state) => state.auth.role);

// //   const [isRoleSelectorOpen, setIsRoleSelectorOpen] = React.useState(false);
// //   const [selectedRole, setSelectedRole] = React.useState(null);
// // // Parent info (fetched when navigating from Add Home)
// //   const [parentInfo, setParentInfo] = React.useState(null);
// //   const [parentLoading, setParentLoading] = React.useState(false);
// //   const [parentError, setParentError] = React.useState(null);


// //     useEffect(() => {
// //     try {
// //       const storedRole = localStorage.getItem("selectedRole");
// //       if (storedRole === "user" || storedRole === "employee") {
// //         setSelectedRole(storedRole);
// //       }
// //     } catch {}
// //   }, []);


// //   // If Redux auth.role changes, sync it
// //   useEffect(() => {
// //     if (
// //       roleFromStore &&
// //       (roleFromStore === "user" || roleFromStore === "employee")
// //     ) {
// //       setSelectedRole(roleFromStore);
// //       localStorage.setItem("selectedRole", roleFromStore);
// //     }
// //   }, [roleFromStore]);

// //   // When arriving from Add Home (navigate("/landing", { state: { signupAsUser: true, email } }))
// //   // open signup-as-user modal and fetch parent info by email (if provided)
// //   useEffect(() => {
// //     const s = (location.state ) ?? {};
// //     const signupAsUser = !!s.signupAsUser;
// //     const emailFromState = s.email ?? undefined;
// //     const emailToUse = emailFromState ?? incomingEmail ?? undefined;

// //     // if (signupAsUser || incomingEmail) {
// //      if (signupAsUser) {
// //       // set role=user and open signup modal
// //       setSelectedRole("user");
// //       try {
// //         localStorage.setItem("selectedRole", "user");
// //       } catch {}
// //       setAuthMode("signup");
// //       setIsAuthOpen(true);

// //       // fetch parent info if we have an email
// //       if (emailToUse) {
// //         setParentLoading(true);
// //         setParentError(null);
// //         setParentInfo(null);

// //         authApi
// //           .getParentid(emailToUse)
// //           .then((res) => {
// //             // authApi returns { parentId, parentName, raw } (see your API). Normalize here:
// //             setParentInfo({
// //               parentId: res?.parentId ?? res?.parent_id ?? null,
// //               parentName: res?.parentName ?? res?.parent_name ?? null,
// //             });
// //           })
// //           .catch((err) => {
// //             console.error("Failed to fetch parent info:", err);
// //             setParentError("Failed to fetch parent information.");
// //             setParentInfo(null);
// //           })
// //           .finally(() => setParentLoading(false));
// //       }
// //     }

// //     // optionally: clear the navigation state to avoid re-running this effect on remount
// //     // navigate(location.pathname, { replace: true, state: {} });

// //     // we intentionally depend on location.state and incomingEmail
// //     // eslint-disable-next-line react-hooks/exhaustive-deps
// //   }, [location.state, incomingEmail]);
// //   const handleAuthClick = (mode) => {
// //     setAuthMode(mode);
// //     if (selectedRole) {
// //       setIsAuthOpen(true);
// //     } else {
// //       setIsRoleSelectorOpen(true);
// //     }
// //   };

// //   const handleRoleSelect = (role) => {
// //     setSelectedRole(role);
// //     localStorage.setItem("selectedRole", role);
// //     setIsRoleSelectorOpen(true);
// //     setIsAuthOpen(true);
// //     console.log("Navbar: handleRoleSelect:", role);
// //   };

// //   const handleLogout = () => {
// //       try {
// //     localStorage.removeItem("selectedRole"); // only remove role
// //   } catch (e) {
// //     console.warn("Failed to remove role", e);
// //   }
// //     dispatch(resetHouseState());
// //     dispatch(logout());
// //       // reset role & auth state
// //   setSelectedRole(null);  // force clear role
// //   setIsRoleSelectorOpen(false); //next login will ask for role
// //   setIsAuthOpen(false);
// //  //  Clear navigation state so cameFromAddHome / showLogout won't persist
// //     navigate("/landing", { replace: true, state: {}  });
// //   };
// // const handleRoleReset = () => {
// //     // Reset the selected role state
// //     localStorage.removeItem("selectedRole");
// // };

// //   const isLanding = location.pathname === "/landing"; 
// // // Determine if we came from the Add Home -> Landing flow.
// //   // Either Landing passed the explicit prop, or navigation state contains signupAsUser/email
// //   const cameFromAddHome =
// //     !!forceShowEmployeeBack ||
// //     !!((location.state )?.signupAsUser) ||
// //     !!((location.state )?.email);

// //   // Determine whether to show Logout + SignIn + SignUp block.
// //   const navigationShowLogout = !!((location.state )?.showLogout);
// //   const shouldShowLogout = !!(user || forceShowLogout || navigationShowLogout);


// //   return (
// //     <> 
// //       <motion.nav
// //         initial={{ opacity: 0, y: -20 }}
// //         animate={{ opacity: 1, y: 0 }}
// //         className="fixed top-0 left-0 right-0 z-50 bg-gray-900/50  backdrop-blur-md border-gray-700/50"
// //       >
// //         <div className="container mx-auto px-10 py-4">
// //           <div className="flex items-center justify-between">
// //             <AnimatedLogo />
// //             <div className="flex items-center gap-6">  


// //               {user? (
// //                 <>
// //                   {/* <motion.button
// //                     whileHover={{ scale: 1.05 }}
// //                     whileTap={{ scale: 0.95 }}
// //                     onClick={handleNext}
// //                     className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded transition-colors"
// //                   >
// //                     Next
// //                   </motion.button> */}
// //                   <motion.button
// //                     whileHover={{ scale: 1.05 }}
// //                     whileTap={{ scale: 0.95 }}
// //                     onClick={handleLogout}
// //                     className="bg-red-500 hover:bg-red-600 text-white px-2 py-2 rounded transition-colors"
// //                   >
// //                     Logout
// //                   </motion.button>
// //                 </>
// //               ) : (
// //                 <>
// //                   {/* Back to Overview (shown when arriving from Add Home flow) */}
// //                   {cameFromAddHome  && ( 
                    
// //                     <button
// //                       onClick={() => navigate("/employee")}
// //                       className="flex items-center justify-center bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-3 py-2 rounded-lg shadow-md transition-colors"
// //                     >
// //                       <ChevronLeft className="mr-2" size={18} />
// //                       Back to Overview
// //                     </button>
                    
// //                   )}

// //                   {/* If forced to show the logout block, show Logout + SignIn + SignUp */}
// //                   {shouldShowLogout ? (
// //                     <>
// //                       {/* <motion.button
// //                         whileHover={{ scale: 1.05 }}
// //                         whileTap={{ scale: 0.95 }}
// //                         onClick={handleLogout}
// //                         className="bg-red-500 hover:bg-red-600 text-white px-2 py-2 rounded transition-colors"
// //                       >
// //                         Logout
// //                       </motion.button> */}

// //                       <motion.button
// //                         whileHover={{ scale: 1.05 }}
// //                         whileTap={{ scale: 0.95 }}
// //                         onClick={() => handleAuthClick("signin")}
// //                         className="text-white hover:text-blue-400 transition-colors px-4 py-2"
// //                       >
// //                         Sign In
// //                       </motion.button>

// //                       <motion.button
// //                         whileHover={{ scale: 1.05 }}
// //                         whileTap={{ scale: 0.95 }}
// //                         onClick={() => handleAuthClick("signup")}
// //                         className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg transition-colors"
// //                       >
// //                         Sign Up
// //                       </motion.button> 
// //                     </>
// //                   ) : (
// //                     // Default: show Sign In / Sign Up
// //                     <>
// //                       <motion.button
// //                         whileHover={{ scale: 1.05 }}
// //                         whileTap={{ scale: 0.95 }}
// //                         onClick={() => handleAuthClick("signin")}
// //                         className="text-white hover:text-blue-400 transition-colors px-4 py-2"
// //                       >
// //                         Sign In
// //                       </motion.button>
// //                       <motion.button
// //                         whileHover={{ scale: 1.05 }}
// //                         whileTap={{ scale: 0.95 }}
// //                         onClick={() => handleAuthClick("signup")}
// //                         className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg transition-colors"
// //                       >
// //                         Sign Up
// //                       </motion.button>
// //                     </>
// //                   )}
// //                 </>
// //               )}
// //             </div>
// //           </div>
// //         </div>
// //       </motion.nav>

// //       {/* Role Selection Modal */}
// //       {/* {isRoleSelectorOpen && (
// //         <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
// //           <div className="bg-white rounded-lg shadow-lg p-8 min-w-[300px]">
// //             <div className="text-lg font-bold mb-4">
// //               {authMode === "signin" ? "Sign In As" : "Sign Up As"}
// //             </div>
// //             <div className="flex gap-4">
// //               <button
// //                 className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
// //                 onClick={() => handleRoleSelect("user")}
// //               >
// //                 Channel Partner
// //               </button>
// //               <button
// //                 className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded"
// //                 onClick={() => handleRoleSelect("employee")}
// //               >
// //                 AIOM BDTeam
// //               </button>
// //             </div>
// //             <button
// //               className="mt-4 text-red-500"
// //               onClick={() => setIsRoleSelectorOpen(false)}
// //             >
// //               Cancel
// //             </button>
// //           </div>
// //         </div>
// //       )} */}
// //       {isRoleSelectorOpen && (
// //     <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
// //         <div className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-sm transform transition-all duration-300 scale-100">
            
// //             {/* Modal Header */}
// //             <div className="flex items-center justify-between mb-6 border-b pb-3">
// //                 <div className="text-xl font-extrabold text-gray-800">
// //                     {authMode === "signin" ? "Sign In As" : "Sign Up As"}
// //                 </div>
// //                 {/* Optional: Add a close X button here if preferred */}
// //             </div>

// //             {/* Role Selection Buttons */}
// //             <div className="grid grid-cols-1 gap-4">
                
// //                 {/* Channel Partner Card/Button */}
// //                 <button
// //                     className="flex items-center justify-start p-4 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg transition duration-200 shadow-md"
// //                     onClick={() => handleRoleSelect("user")}
// //                 >
// //                     {/* <span className="text-blue-600 text-2xl mr-4">🤝</span> */}
// //                      {/* <span className="text-blue-600 text-2xl mr-4">🤝</span> */}
// //                     <span className="text-blue-600 text-2xl mr-4"></span> 
// //                     <div className="text-left">
// //                         <div className="font-semibold text-gray-700">Channel Partner</div>
// //                         <div className="text-xs text-gray-500">For external business partners</div>
// //                     </div>
// //                 </button>

// //                 {/* AIOM BDTeam Card/Button */}
// //                 <button
// //                     className="flex items-center justify-start p-4 bg-green-50 hover:bg-green-100 border border-green-200 rounded-lg transition duration-200 shadow-md"
// //                     onClick={() => handleRoleSelect("employee")}
// //                 >
// //                            {/* Team/Business Icon */}
// //                     {/* <span className="text-green-600 text-2xl mr-4">💼</span> */}
// //                        <span className="text-green-600 text-2xl mr-4"></span>
// //                                         <div className="text-left">
// //                         <div className="font-semibold text-gray-700">AIOM DBTeam</div>
// //                         <div className="text-xs text-gray-500">For internal business development</div>
// //                     </div>
// //                 </button>
// //             </div>

// //             {/* Cancel Button */}
// //             <div className="mt-6 text-center">
// //                 <button
// //                     className="text-gray-500 hover:text-red-600 font-medium py-2 px-4 rounded transition duration-200"
// //                     onClick={() => {setIsRoleSelectorOpen(false);
// //                                    handleRoleReset();
// //                     }}
// //                 >
// //                     Cancel
// //                 </button>
// //             </div>
            
// //         </div>
// //     </div>
// // )}

// //       {/* Auth Modal */}
// //       <AuthModal
// //         isOpen={isAuthOpen}
// //         onClose={() => setIsAuthOpen(false)}
// //         mode={authMode}
// //         onSwitchMode={() =>
// //           setAuthMode(authMode === "signin" ? "signup" : "signin")
// //         }
// //         role={selectedRole}
// //         // pass incoming email so AuthModal can prefill (ensure AuthModal accepts defaultEmail)
// //         // defaultEmail={incomingEmail}
// //         // pass incoming email so AuthModal can prefill (ensure AuthModal accepts defaultEmail)
// //         defaultEmail={
// //           (location.state )?.email ?? incomingEmail ?? undefined
// //         }
// //         // parent info props (AuthModal must accept these props)
// //         parentInfo={parentInfo}
// //         parentLoading={parentLoading}
// //         parentError={parentError}
// //       />
// //     </>
// //   );
// // };
// // export default Navbar;





// import React, { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { useNavigate, useLocation } from "react-router-dom";
// // Added Icons for the Role Selector Modal
// import { Handshake, Briefcase } from "lucide-react"; 

// import { logout } from "../../store/authSlice";
// import { resetHouseState } from "../../store/houseSlice";
// import AuthModal from "./AuthModal";
// import AnimatedLogo from "../ui/AnimatedLogo";

// const Navbar = ({
//   isAuthOpen,
//   setIsAuthOpen,
//   authMode,
//   setAuthMode,
//   user,
//   forceShowEmployeeBack,
//   forceShowLogout,
//   incomingEmail,
// }) => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const location = useLocation();
//   const roleFromStore = useSelector((state) => state.auth.role);

//   const [isRoleSelectorOpen, setIsRoleSelectorOpen] = useState(false);
//   const [selectedRole, setSelectedRole] = useState(null);

//   // Parent info states
//   const [parentInfo, setParentInfo] = useState(null);
//   const [parentLoading, setParentLoading] = useState(false);
//   const [parentError, setParentError] = useState(null);

//   // --- Auth & Role Logic ---
//   useEffect(() => {
//     const storedRole = localStorage.getItem("selectedRole");
//     if (storedRole === "user" || storedRole === "employee") {
//       setSelectedRole(storedRole);
//     }
//   }, []);

//   useEffect(() => {
//     if (roleFromStore && (roleFromStore === "user" || roleFromStore === "employee")) {
//       setSelectedRole(roleFromStore);
//       localStorage.setItem("selectedRole", roleFromStore);
//     }
//   }, [roleFromStore]);

//   useEffect(() => {
//     const s = location.state ?? {};
//     if (s.signupAsUser) {
//       setSelectedRole("user");
//       setAuthMode("signup");
//       setIsAuthOpen(true);
//     }
//   }, [location.state, incomingEmail]);

//   const handleAuthClick = (mode) => {
//     setAuthMode(mode);
//     if (selectedRole) {
//       setIsAuthOpen(true);
//     } else {
//       setIsRoleSelectorOpen(true);
//     }
//   };

//   const handleRoleSelect = (role) => {
//     setSelectedRole(role);
//     localStorage.setItem("selectedRole", role);
//     setIsRoleSelectorOpen(true);
//     setIsAuthOpen(true);
//   };

//   const handleRoleReset = () => {
//     localStorage.removeItem("selectedRole");
//   };

//   const handleLogout = () => {
//     localStorage.removeItem("selectedRole");
//     dispatch(resetHouseState());
//     dispatch(logout());
//     setSelectedRole(null);
//     setIsRoleSelectorOpen(false);
//     setIsAuthOpen(false);
//     navigate("/landing", { replace: true });
//   };

//   return (
//     <>
//       <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-900/90 backdrop-blur-md border-b border-gray-700/50 h-16 sm:h-20 transition-all">
//         {/* Responsive Padding: Mobile px-5, Desktop px-12 (Keeps Alignment) */}
//         <div className="w-full max-w-7xl mx-auto px-5 md:px-12 h-full">
//           <div className="flex items-center justify-between h-full">
            
//             {/* LEFT: Logo */}
//             <div className="flex items-center shrink-0">
//               <AnimatedLogo />
//             </div>

//             {/* RIGHT: Actions */}
//             <div className="flex items-center gap-2 md:gap-4 shrink-0">
//               {user ? (
//                  <button 
//                    onClick={handleLogout} 
//                    className="bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 md:px-5 md:py-2 text-xs md:text-sm rounded-lg font-medium transition shadow-lg shadow-red-600/20"
//                  >
//                    Logout
//                  </button>
//               ) : (
//                 <>
//                   {/* Sign In */}
//                   <button 
//                     onClick={() => handleAuthClick("signin")} 
//                     className="text-gray-300 hover:text-white font-medium text-[11px] md:text-sm px-1.5 md:px-4"
//                   >
//                     Sign In
//                   </button>

//                   {/* Sign Up */}
//                   <button 
//                     onClick={() => handleAuthClick("signup")} 
//                     className="bg-blue-600 hover:bg-blue-700 text-white text-[11px] md:text-sm px-3 py-1.5 md:px-6 md:py-2 rounded-lg font-medium shadow-lg shadow-blue-600/20 whitespace-nowrap"
//                   >
//                     Sign Up
//                   </button>
//                 </>
//               )}
//             </div>
//           </div>
//         </div>
//       </nav>

//       {/* --- RESTORED DETAILED ROLE SELECTOR MODAL --- */}
//       {isRoleSelectorOpen && (
//         <div className="fixed inset-0 bg-black/60 z-[60] flex items-center justify-center p-4 backdrop-blur-sm">
//           <div className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-sm transform transition-all duration-300 scale-100">
            
//             {/* Modal Header */}
//             <div className="flex items-center justify-between mb-6 border-b pb-3">
//               <div className="text-xl font-extrabold text-gray-800">
//                 {authMode === "signin" ? "Sign In As" : "Join As"}
//               </div>
//             </div>

//             {/* Role Selection Buttons */}
//             <div className="grid grid-cols-1 gap-4">
              
//               {/* Option 1: Channel Partner */}
//               <button
//                 className="flex items-center justify-start p-4 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg transition duration-200 shadow-md group"
//                 onClick={() => handleRoleSelect("user")}
//               >
//                 {/* Icon */}
//                 <Handshake className="text-blue-600 w-8 h-8 mr-4 group-hover:scale-110 transition-transform" />
                
//                 <div className="text-left">
//                   <div className="font-semibold text-gray-800 text-lg">Channel Partner</div>
//                   <div className="text-xs text-gray-500">For external business partners</div>
//                 </div>
//               </button>

//               {/* Option 2: AIOM BDTeam */}
//               <button
//                 className="flex items-center justify-start p-4 bg-green-50 hover:bg-green-100 border border-green-200 rounded-lg transition duration-200 shadow-md group"
//                 onClick={() => handleRoleSelect("employee")}
//               >
//                 {/* Icon */}
//                 <Briefcase className="text-green-600 w-8 h-8 mr-4 group-hover:scale-110 transition-transform" />

//                 <div className="text-left">
//                   <div className="font-semibold text-gray-800 text-lg">AIOM DBTeam</div>
//                   <div className="text-xs text-gray-500">For internal business development</div>
//                 </div>
//               </button>
//             </div>

//             {/* Cancel Button */}
//             <div className="mt-6 text-center">
//               <button
//                 className="text-gray-500 hover:text-red-600 font-medium py-2 px-4 rounded transition duration-200 text-sm"
//                 onClick={() => {
//                   setIsRoleSelectorOpen(false);
//                   handleRoleReset();
//                 }}
//               >
//                 Cancel
//               </button>
//             </div>
            
//           </div>
//         </div>
//       )}

//       <AuthModal
//         isOpen={isAuthOpen}
//         onClose={() => setIsAuthOpen(false)}
//         mode={authMode}
//         onSwitchMode={() => setAuthMode(authMode === "signin" ? "signup" : "signin")}
//         role={selectedRole}
//         defaultEmail={location.state?.email ?? incomingEmail}
//         parentInfo={parentInfo}
//         parentLoading={parentLoading}
//         parentError={parentError}
//       />
//     </>
//   );
// };

// export default Navbar;


import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion"; // Ensure you import motion if using it for buttons

// Icons
import { ChevronLeft, Handshake, Briefcase, X } from "lucide-react"; 

import { logout } from "../../store/authSlice";
import { resetHouseState } from "../../store/houseSlice";
import { authApi } from "../../api/auth";

import AuthModal from "./AuthModal";
import AnimatedLogo from "../ui/AnimatedLogo";

const Navbar = ({
  isAuthOpen,
  setIsAuthOpen,
  authMode,
  setAuthMode,
  user,
  forceShowEmployeeBack,
  forceShowLogout,
  incomingEmail,
}) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const roleFromStore = useSelector((state) => state.auth.role);

  const [isRoleSelectorOpen, setIsRoleSelectorOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState(null);
  
  // Parent info states
  const [parentInfo, setParentInfo] = useState(null);
  const [parentLoading, setParentLoading] = useState(false);
  const [parentError, setParentError] = useState(null);

  // --- Auth & Role Logic ---
  useEffect(() => {
    try {
      const storedRole = localStorage.getItem("selectedRole");
      if (storedRole === "user" || storedRole === "employee") {
        setSelectedRole(storedRole);
      }
    } catch {}
  }, []);

  useEffect(() => {
    if (roleFromStore && (roleFromStore === "user" || roleFromStore === "employee")) {
      setSelectedRole(roleFromStore);
      localStorage.setItem("selectedRole", roleFromStore);
    }
  }, [roleFromStore]);

  useEffect(() => {
    const s = location.state ?? {};
    if (s.signupAsUser) {
      setSelectedRole("user");
      try {
        localStorage.setItem("selectedRole", "user");
      } catch {}
      setAuthMode("signup");
      setIsAuthOpen(true);

      // Fetch parent info logic (abbreviated)
      if (s.email || incomingEmail) {
         const email = s.email || incomingEmail;
         setParentLoading(true);
         authApi.getParentid(email).then(res => {
             setParentInfo({ parentId: res?.parentId, parentName: res?.parentName });
         }).catch(() => setParentError("Failed")).finally(() => setParentLoading(false));
      }
    }
  }, [location.state, incomingEmail]);

  const handleAuthClick = (mode) => {
    setAuthMode(mode);
    if (selectedRole) {
      setIsAuthOpen(true);
    } else {
      setIsRoleSelectorOpen(true);
    }
  };

  // --- FIX IS HERE ---
  const handleRoleSelect = (role) => {
    setSelectedRole(role);
    localStorage.setItem("selectedRole", role);
    
    // FIX: Close the selector modal first
    setIsRoleSelectorOpen(false); 
    
    // Then open the Auth modal
    setIsAuthOpen(true);
  };

  const handleRoleReset = () => {
    localStorage.removeItem("selectedRole");
  };

  const handleLogout = () => {
    localStorage.removeItem("selectedRole");
    dispatch(resetHouseState());
    dispatch(logout());
    setSelectedRole(null);
    setIsRoleSelectorOpen(false);
    setIsAuthOpen(false);
    navigate("/landing", { replace: true, state: {} });
  };

  const cameFromAddHome = !!forceShowEmployeeBack || !!location.state?.signupAsUser;
  const shouldShowLogout = !!(user || forceShowLogout || location.state?.showLogout);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-900/90 backdrop-blur-md border-b border-gray-700/50 h-16 sm:h-20 transition-all">
        <div className="w-full max-w-7xl mx-auto px-5 md:px-12 h-full">
          <div className="flex items-center justify-between h-full">
            
            {/* Logo */}
            <div className="flex items-center shrink-0">
              <AnimatedLogo />
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 md:gap-4 shrink-0">
              {user ? (
                <button
                  onClick={handleLogout}
                  className="bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 md:px-5 md:py-2 text-xs md:text-sm rounded-lg font-medium transition shadow-lg shadow-red-600/20"
                >
                  Logout
                </button>
              ) : (
                <>
                  {cameFromAddHome && (
                    <button
                      onClick={() => navigate("/employee")}
                      className="flex items-center justify-center bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-2 py-1.5 md:px-3 md:py-2 rounded-lg shadow-md transition-colors text-xs md:text-sm"
                    >
                      <ChevronLeft className="mr-1 md:mr-2" size={16} />
                      {/* <span className="hidden md:inline">Back to Overview</span> */}
                      <span className="md:hidden">Back</span>
                    </button>
                  )}

                  {shouldShowLogout ? (
                    <>
                      <button onClick={() => handleAuthClick("signin")} className="text-gray-300 hover:text-white font-medium text-[11px] md:text-sm px-1.5 md:px-4">Sign In</button>
                      <button onClick={() => handleAuthClick("signup")} className="bg-blue-600 hover:bg-blue-700 text-white text-[11px] md:text-sm px-3 py-1.5 md:px-6 md:py-2 rounded-lg font-medium shadow-lg shadow-blue-600/20 whitespace-nowrap">Sign Up</button>
                    </>
                  ) : (
                    <>
                      <button onClick={() => handleAuthClick("signin")} className="text-gray-300 hover:text-white font-medium text-[11px] md:text-sm px-1.5 md:px-4">Sign In</button>
                      <button onClick={() => handleAuthClick("signup")} className="bg-blue-600 hover:bg-blue-700 text-white text-[11px] md:text-sm px-3 py-1.5 md:px-6 md:py-2 rounded-lg font-medium shadow-lg shadow-blue-600/20 whitespace-nowrap">Sign Up</button>
                    </>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* --- Role Selector Modal --- */}
      {isRoleSelectorOpen && (
        <div className="fixed inset-0 bg-black/60 z-[60] flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-sm transform transition-all duration-300 scale-100">
            <div className="flex items-center justify-between mb-6 border-b pb-3">
              <div className="text-xl font-extrabold text-gray-800">
                {authMode === "signin" ? "Sign In As" : "Join As"}
              </div>
              <button onClick={() => setIsRoleSelectorOpen(false)} className="text-gray-400 hover:text-gray-600">
                <X size={20} />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4">
              <button
                className="flex items-center justify-start p-4 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg transition duration-200 shadow-md group"
                onClick={() => handleRoleSelect("user")}
              >
                <Handshake className="text-blue-600 w-8 h-8 mr-4 group-hover:scale-110 transition-transform" />
                <div className="text-left">
                  <div className="font-semibold text-gray-800 text-lg">Channel Partner</div>
                  <div className="text-xs text-gray-500">For external business partners</div>
                </div>
              </button>

              <button
                className="flex items-center justify-start p-4 bg-green-50 hover:bg-green-100 border border-green-200 rounded-lg transition duration-200 shadow-md group"
                onClick={() => handleRoleSelect("employee")}
              >
                <Briefcase className="text-green-600 w-8 h-8 mr-4 group-hover:scale-110 transition-transform" />
                <div className="text-left">
                  <div className="font-semibold text-gray-800 text-lg">AIOM BDTeam</div>
                  <div className="text-xs text-gray-500">For internal business development</div>
                </div>
              </button>
            </div>

            <div className="mt-6 text-center">
              <button
                className="text-gray-500 hover:text-red-600 font-medium py-2 px-4 rounded transition duration-200 text-sm"
                onClick={() => { setIsRoleSelectorOpen(false); handleRoleReset(); }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        mode={authMode}
        onSwitchMode={() => setAuthMode(authMode === "signin" ? "signup" : "signin")}
        role={selectedRole}
        defaultEmail={location.state?.email ?? incomingEmail}
        parentInfo={parentInfo}
        parentLoading={parentLoading}
        parentError={parentError}
      />
    </>
  );
};

export default Navbar;