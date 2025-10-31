// import React from 'react';
// import { motion } from 'framer-motion';
// import AuthModal from './AuthModal';
// import AnimatedLogo from '../ui/AnimatedLogo';

// interface NavbarProps {
//   isAuthOpen: boolean;
//   setIsAuthOpen: (open: boolean) => void;
//   authMode: 'signin' | 'signup';
//   setAuthMode: (mode: 'signin' | 'signup') => void;
// }

// const Navbar: React.FC<NavbarProps> = ({
//   isAuthOpen,
//   setIsAuthOpen,
//   authMode,
//   setAuthMode
// }) => {
//   const handleAuthClick = (mode: 'signin' | 'signup') => {
//     setAuthMode(mode);
//     setIsAuthOpen(true);
//   };

//   return (
//     <>
//       <motion.nav
//         initial={{ opacity: 0, y: -20 }}
//         animate={{ opacity: 1, y: 0 }}
//         className="fixed top-0 left-0 right-0 z-50 bg-gray-900/50 backdrop-blur-md"
//       >
//         <div className="container mx-auto px-6">
//           <div className="flex items-center justify-between h-20">
//             <AnimatedLogo />

//             <div className="flex items-center gap-4">
//               <motion.button
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//                 onClick={() => handleAuthClick('signin')}
//                 className="text-white hover:text-blue-400 transition-colors px-4 py-2"
//               >
//                 Sign In
//               </motion.button>
//               <motion.button
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//                 onClick={() => handleAuthClick('signup')}
//                 className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg transition-colors"
//               >
//                 Sign Up
//               </motion.button>
//             </div>
//           </div>
//         </div>
//       </motion.nav>

//       <AuthModal
//         isOpen={isAuthOpen}
//         onClose={() => setIsAuthOpen(false)}
//         mode={authMode}
//         onSwitchMode={() => setAuthMode(mode => mode === 'signin' ? 'signup' : 'signin')}
//       />
//     </>
//   );
// };

// export default Navbar;

import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useLocation } from "react-router-dom";

import { logout } from "../../store/authSlice";
import { resetHouseState } from "../../store/houseSlice";
import { RootState } from "../store/store";

import AuthModal from "./AuthModal";
import AnimatedLogo from "../ui/AnimatedLogo";
import { ChevronLeft } from "lucide-react";

import { authApi } from "../../api/auth";

interface NavbarProps {
  isAuthOpen: boolean;
  setIsAuthOpen: (open: boolean) => void;
  authMode: "signin" | "signup";
  setAuthMode: (mode: "signin" | "signup") => void;
  user: any;
    // NEW optional props coming from Landing
  forceShowEmployeeBack?: boolean;
  forceShowLogout?: boolean;
  incomingEmail?: string;
}

const Navbar: React.FC<NavbarProps> = ({
  isAuthOpen,
  setIsAuthOpen,
  authMode,
  setAuthMode,
  user,
  // destructure the new props here so they exist below
  forceShowEmployeeBack,
  forceShowLogout,
  incomingEmail,
}) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation(); 
  const roleFromStore = useSelector((state: RootState) => state.auth.role);

  const [isRoleSelectorOpen, setIsRoleSelectorOpen] = React.useState(false);
  const [selectedRole, setSelectedRole] = React.useState<
    "user" | "employee" | null
  >(null);
// Parent info (fetched when navigating from Add Home)
  const [parentInfo, setParentInfo] = React.useState<
    { parentId?: string | null; parentName?: string | null } | null
  >(null);
  const [parentLoading, setParentLoading] = React.useState(false);
  const [parentError, setParentError] = React.useState<string | null>(null);

  // Restore persisted role if available
  // useEffect(() => {
  //   if(user){
  //   try {
  //     const storedRole = localStorage.getItem("selectedRole");
  //     if (storedRole === "user" || storedRole === "employee") {
  //       setSelectedRole(storedRole);
  //     }
  //   } catch {}
  // }
  // }, []);

    useEffect(() => {
    try {
      const storedRole = localStorage.getItem("selectedRole");
      if (storedRole === "user" || storedRole === "employee") {
        setSelectedRole(storedRole);
      }
    } catch {}
  }, []);


  // If Redux auth.role changes, sync it
  useEffect(() => {
    if (
      roleFromStore &&
      (roleFromStore === "user" || roleFromStore === "employee")
    ) {
      setSelectedRole(roleFromStore);
      localStorage.setItem("selectedRole", roleFromStore);
    }
  }, [roleFromStore]);

  // When arriving from Add Home (navigate("/landing", { state: { signupAsUser: true, email } }))
  // open signup-as-user modal and fetch parent info by email (if provided)
  useEffect(() => {
    const s = (location.state as any) ?? {};
    const signupAsUser = !!s.signupAsUser;
    const emailFromState: string | undefined = s.email ?? undefined;
    const emailToUse = emailFromState ?? incomingEmail ?? undefined;

    // if (signupAsUser || incomingEmail) {
     if (signupAsUser) {
      // set role=user and open signup modal
      setSelectedRole("user");
      try {
        localStorage.setItem("selectedRole", "user");
      } catch {}
      setAuthMode("signup");
      setIsAuthOpen(true);

      // fetch parent info if we have an email
      if (emailToUse) {
        setParentLoading(true);
        setParentError(null);
        setParentInfo(null);

        authApi
          .getParentid(emailToUse)
          .then((res) => {
            // authApi returns { parentId, parentName, raw } (see your API). Normalize here:
            setParentInfo({
              parentId: res?.parentId ?? res?.parent_id ?? null,
              parentName: res?.parentName ?? res?.parent_name ?? null,
            });
          })
          .catch((err) => {
            console.error("Failed to fetch parent info:", err);
            setParentError("Failed to fetch parent information.");
            setParentInfo(null);
          })
          .finally(() => setParentLoading(false));
      }
    }

    // optionally: clear the navigation state to avoid re-running this effect on remount
    // navigate(location.pathname, { replace: true, state: {} });

    // we intentionally depend on location.state and incomingEmail
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.state, incomingEmail]);
  const handleAuthClick = (mode: "signin" | "signup") => {
    setAuthMode(mode);
//  if (location.state?.signupAsUser) {
//     // If signup → force role = "user" → directly go
//     if (mode === "signup") {
//       setSelectedRole("user");
//       localStorage.setItem("selectedRole", "user");
//       return;
//     }
//  }
    // For signin, check if role exists
    if (selectedRole) {
      setIsAuthOpen(true);
    } else {
      setIsRoleSelectorOpen(true);
    }
  };

  const handleRoleSelect = (role: "user" | "employee") => {
    setSelectedRole(role);
    localStorage.setItem("selectedRole", role);
    setIsRoleSelectorOpen(true);
    setIsAuthOpen(true);
    console.log("Navbar: handleRoleSelect:", role);
  };

  const handleLogout = () => {
      try {
    localStorage.removeItem("selectedRole"); // only remove role
  } catch (e) {
    console.warn("Failed to remove role", e);
  }
    dispatch(resetHouseState());
    dispatch(logout());
      // reset role & auth state
  setSelectedRole(null);  // force clear role
  setIsRoleSelectorOpen(false); //next login will ask for role
  setIsAuthOpen(false);
 //  Clear navigation state so cameFromAddHome / showLogout won't persist
    navigate("/landing", { replace: true, state: {}  });
  };

  const handleNext = () => {
    navigate("/profile-setup", { state: { role: selectedRole } });
  };

  const isLanding = location.pathname === "/landing"; 
// Determine if we came from the Add Home -> Landing flow.
  // Either Landing passed the explicit prop, or navigation state contains signupAsUser/email
  const cameFromAddHome =
    !!forceShowEmployeeBack ||
    !!((location.state as any)?.signupAsUser) ||
    !!((location.state as any)?.email);

  // Determine whether to show Logout + SignIn + SignUp block.
  const navigationShowLogout = !!((location.state as any)?.showLogout);
  const shouldShowLogout = !!(user || forceShowLogout || navigationShowLogout);

//   return (
//     <>
//       <motion.nav
//         initial={{ opacity: 0, y: -20 }}
//         animate={{ opacity: 1, y: 0 }}
//         className="fixed top-0 left-0 right-0 z-50 bg-gray-900/50 backdrop-blur-md"
//       >
//         <div className="container mx-auto px-6">
//           <div className="flex items-center justify-between h-10">
//             <AnimatedLogo />
//             <div className="flex items-center gap-4">
//               {user && !isLanding ? (
//                 <>
//                   <motion.button
//                     whileHover={{ scale: 1.05 }}
//                     whileTap={{ scale: 0.95 }}
//                     onClick={handleNext}
//                     className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded transition-colors"
//                   >
//                     Next
//                   </motion.button>
//                   <motion.button
//                     whileHover={{ scale: 1.05 }}
//                     whileTap={{ scale: 0.95 }}
//                     onClick={handleLogout}
//                     className="bg-red-500 hover:bg-red-600 text-white px-2 py-2 rounded transition-colors"
//                   >
//                     Logout
//                   </motion.button>
//                 </>
//               ) : (
//                 <>
//                   <motion.button
//                     whileHover={{ scale: 1.05 }}
//                     whileTap={{ scale: 0.95 }}
//                     onClick={() => handleAuthClick("signin")}
//                     className="text-white hover:text-blue-400 transition-colors px-4 py-2"
//                   >
//                     Sign In
//                   </motion.button>
//                   <motion.button
//                     whileHover={{ scale: 1.05 }}
//                     whileTap={{ scale: 0.95 }}
//                     onClick={() => handleAuthClick("signup")}
//                     className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg transition-colors"
//                   >
//                     Sign Up
//                   </motion.button>
//                 </>
//               )}
//             </div>
//           </div>
//         </div>
//       </motion.nav>

//       {/* Role Selection Modal */}
//       {isRoleSelectorOpen && (
//         <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
//           <div className="bg-white rounded-lg shadow-lg p-8 min-w-[300px]">
//             <div className="text-lg font-bold mb-4">
//               {authMode === "signin" ? "Sign In As" : "Sign Up As"}
//             </div>
//             <div className="flex gap-4">
//               <button
//                 className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
//                 onClick={() => handleRoleSelect("user")}
//               >
//                 User
//               </button>
//               <button
//                 className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded"
//                 onClick={() => handleRoleSelect("employee")}
//               >
//                 Sales Person
//               </button>
//             </div>
//             <button
//               className="mt-4 text-red-500"
//               onClick={() => setIsRoleSelectorOpen(false)}
//             >
//               Cancel
//             </button>
//           </div>
//         </div>
//       )}

//       {/* Auth Modal */}
//       <AuthModal
//         isOpen={isAuthOpen}
//         onClose={() => setIsAuthOpen(false)}
//         mode={authMode}
//         onSwitchMode={() =>
//           setAuthMode(authMode === "signin" ? "signup" : "signin")
//         }
//         role={selectedRole}
//           // pass incoming email so AuthModal can prefill (ensure AuthModal accepts defaultEmail)
//         defaultEmail={incomingEmail}
//       />
//     </>
//   );
// };
  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="fixed top-0 left-0 right-0 z-50 bg-gray-900/50 backdrop-blur-md"
      >
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between h-10">
            <AnimatedLogo />
            <div className="flex items-center gap-4">
              {user && !isLanding ? (
                <>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleNext}
                    className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded transition-colors"
                  >
                    Next

                  
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleLogout}
                    className="bg-red-500 hover:bg-red-600 text-white px-2 py-2 rounded transition-colors"
                  >
                    Logout
                  </motion.button>
                </>
              ) : (
                <>
                  {/* Back to Overview (shown when arriving from Add Home flow) */}
                  {cameFromAddHome  && (
                    
                    <button
                      onClick={() => navigate("/employee")}
                      className="flex items-center justify-center bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-3 py-2 rounded-lg shadow-md transition-colors"
                    >
                      <ChevronLeft className="mr-2" size={18} />
                      Back to Overview
                    </button>
                    
                  )}

                  {/* If forced to show the logout block, show Logout + SignIn + SignUp */}
                  {shouldShowLogout ? (
                    <>
                      {/* <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleLogout}
                        className="bg-red-500 hover:bg-red-600 text-white px-2 py-2 rounded transition-colors"
                      >
                        Logout
                      </motion.button> */}

                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleAuthClick("signin")}
                        className="text-white hover:text-blue-400 transition-colors px-4 py-2"
                      >
                        Sign In
                      </motion.button>

                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleAuthClick("signup")}
                        className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg transition-colors"
                      >
                        Sign Up
                      </motion.button>
                    </>
                  ) : (
                    // Default: show Sign In / Sign Up
                    <>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleAuthClick("signin")}
                        className="text-white hover:text-blue-400 transition-colors px-4 py-2"
                      >
                        Sign In
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleAuthClick("signup")}
                        className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg transition-colors"
                      >
                        Sign Up
                      </motion.button>
                    </>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Role Selection Modal */}
      {isRoleSelectorOpen && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-8 min-w-[300px]">
            <div className="text-lg font-bold mb-4">
              {authMode === "signin" ? "Sign In As" : "Sign Up As"}
            </div>
            <div className="flex gap-4">
              <button
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
                onClick={() => handleRoleSelect("user")}
              >
                Channel Partner
              </button>
              <button
                className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded"
                onClick={() => handleRoleSelect("employee")}
              >
                AIOM BDTeam
              </button>
            </div>
            <button
              className="mt-4 text-red-500"
              onClick={() => setIsRoleSelectorOpen(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        mode={authMode}
        onSwitchMode={() =>
          setAuthMode(authMode === "signin" ? "signup" : "signin")
        }
        role={selectedRole}
        // pass incoming email so AuthModal can prefill (ensure AuthModal accepts defaultEmail)
        // defaultEmail={incomingEmail}
        // pass incoming email so AuthModal can prefill (ensure AuthModal accepts defaultEmail)
        defaultEmail={
          (location.state as any)?.email ?? incomingEmail ?? undefined
        }
        // parent info props (AuthModal must accept these props)
        parentInfo={parentInfo}
        parentLoading={parentLoading}
        parentError={parentError}
      />
    </>
  );
};
export default Navbar;









// import React, { useEffect } from 'react';
// import { motion } from 'framer-motion';
// import { useDispatch } from 'react-redux';
// import { logout } from '../../store/authSlice';
// import AuthModal from './AuthModal';

// import AnimatedLogo from '../ui/AnimatedLogo';
// import { useNavigate } from 'react-router-dom';
// import { resetHouseState } from '../../store/houseSlice';
// import { useSelector } from "react-redux";
// import { RootState } from "../store/store";

// interface NavbarProps {
// isAuthOpen: boolean;
// setIsAuthOpen: (open: boolean) => void;
// authMode: 'signin' | 'signup';
// setAuthMode: (mode: 'signin' | 'signup') => void;
// user: any;

// openAuthFlow: (mode: 'signin' | 'signup') => void;
//   selectedRole: 'user' | 'employee' | null;
//   setSelectedRole: React.Dispatch<React.SetStateAction<'user' | 'employee' | null>>;
//   isRoleSelectorOpen: boolean;
//   setIsRoleSelectorOpen: React.Dispatch<React.SetStateAction<boolean>>;
// }

// //interface for RoleSelectorModal props
// interface RoleSelectorModalProps {
// isOpen: boolean;
// onSelect: (role: 'user' | 'employee') => void;
// onClose: () => void;
// mode: 'signin' | 'signup';
// }

// const Navbar: React.FC<NavbarProps> = ({
//   isAuthOpen,
//   setIsAuthOpen,
//   authMode,
//   setAuthMode,
//   user,
// }) => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const role = useSelector((state: RootState) => state.auth.role);
//   // State for role modal
//   const [isRoleSelectorOpen, setIsRoleSelectorOpen] = React.useState(false);
//   const [selectedRole, setSelectedRole] = React.useState<'user' | 'employee' | null>(null);

//   const handleAuthClick = (mode: 'signin' | 'signup') => {
//     console.log('Navbar: handleAuthClick', mode);
//     setAuthMode(mode);

//     if (selectedRole) {
//       // role already chosen → directly open auth
//       setIsAuthOpen(true);
//     } else {
//       // open role selector first
//       setIsRoleSelectorOpen(true);
//     }
//   };
// const openAuthFlow = (mode: 'signin' | 'signup') => {
//   setAuthMode(mode);
//   if (selectedRole) {
//     setIsAuthOpen(true);
//   } else {
//     setIsRoleSelectorOpen(true);
//   }
// };

//   // Handle role choice
//   const handleRoleSelect = (role: 'user' | 'employee') => {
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

//   // Ensure AuthModal opens after role is picked
//   useEffect(() => {
//     if (selectedRole) setIsAuthOpen(true);
//      console.log('Navbar: selectedRole changed =', selectedRole);
//   }, [selectedRole]);

//   const handleLogout = () => {
//     localStorage.removeItem('token');
//     localStorage.clear();
//     dispatch(resetHouseState());
//     dispatch(logout());
//     //navigate('/landing');
//   };

//   const handleNext = () => {
//     navigate('/profile-setup', { state: { role: selectedRole }} );
//   };
//   useEffect(() => {
//     if (role === "employee") {
//       handleRoleSelect("user");
//     }
//   }, [role, handleRoleSelect]);
//   return (
    
//     <>
//       <motion.nav
//         initial={{ opacity: 0, y: -20 }}
//         animate={{ opacity: 1, y: 0 }}
//         className="fixed top-0 left-0 right-0 z-50 bg-gray-900/50 backdrop-blur-md"
//       >
//         <div className="container mx-auto px-6">
//           <div className="flex items-center justify-between h-10">
//             <AnimatedLogo />
//             <div className="flex items-center gap-4">
//               {user? (
//                 <>
//                   {/* Next Button */}
//                   <motion.button
//                     whileHover={{ scale: 1.05 }}
//                     whileTap={{ scale: 0.95 }}
//                     onClick={handleNext}
//                     className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded transition-colors"
//                   >
//                     Next
//                   </motion.button>
//                   <motion.button
//                     whileHover={{ scale: 1.05 }}
//                     whileTap={{ scale: 0.95 }}
//                     onClick={handleLogout}
//                     className="bg-red-500 hover:bg-red-600 text-white px-2 py-2 rounded transition-colors"
//                   >
//                     Logout
//                   </motion.button>
//                 </>
//               ) : (
//                 <>
                
//                   <motion.button
//                     whileHover={{ scale: 1.05 }}
//                     whileTap={{ scale: 0.95 }}
//                     onClick={() => handleAuthClick('signin')}
//                     className="text-white hover:text-blue-400 transition-colors px-4 py-2"
//                   >
//                     Sign In
//                   </motion.button>
//                   <motion.button
//                     whileHover={{ scale: 1.05 }}
//                     whileTap={{ scale: 0.95 }}
//                     onClick={() => handleAuthClick('signup')}
//                     className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg transition-colors"
//                   >
//                     Sign Up
//                   </motion.button>
//                 </>
//               )}
//             </div>
//           </div>
//         </div>
//       </motion.nav>

//       {/* Inline Role Selection Modal */}
//       {isRoleSelectorOpen && (
//         <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
//           <div className="bg-white rounded-lg shadow-lg p-8 min-w-[300px]">
//             <div className="text-lg font-bold mb-4">
//               {authMode === 'signin' ? 'Sign In As' : 'Sign Up As'}
//             </div>
//             <div className="flex gap-4">
              
//               <button
//                 className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
//                 onClick={() => handleRoleSelect('user')}
//               > 
//                 User
//               </button>
//               <button
//                 className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded"
//                 onClick={() => handleRoleSelect('employee')}
//               >
//                 Employee
//               </button>
//             </div>
//             <button
//               className="mt-4 text-red-500"
//               onClick={() => setIsRoleSelectorOpen(false)}
//             >
//               Cancel
//             </button>
//           </div>
//         </div>
//       )}

//       {/* Auth Modal with role */}
//       <AuthModal
//         isOpen={isAuthOpen}
//         onClose={() => setIsAuthOpen(false)}
//         mode={authMode}
//         onSwitchMode={() =>
//           setAuthMode(authMode === 'signin' ? 'signup' : 'signin')
//         }
//         role={selectedRole}
//       />
//     </>
//   );
// };

// export default Navbar;