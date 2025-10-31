// // // import React, { useEffect } from 'react';
// // // import { useDispatch, useSelector } from 'react-redux';
// // // import { useLocation, useNavigate } from 'react-router-dom';
// // // import { logout } from '../store/authSlice';
// // // import { RootState, persistor } from '../store/store';

// // // const HeaderControls: React.FC = () => {
// // //   const dispatch = useDispatch();
// // //   const navigate = useNavigate();
// // //   const location = useLocation();

// // //   const { user } = useSelector((state: RootState) => state.auth);
// // //   const { data: profile } = useSelector((state: RootState) => state.profile);
// // //   const selectedType = useSelector((state: RootState) => state.house.selectedType)


// // // //   const handleBack = () => {
// // // //     if (location.pathname === '/landing') return; //  Stop back on landing

// // // //     if (!user) {
// // // //       navigate('/landing');
// // // //     } else {
// // // //       switch (location.pathname) {
// // // //         case '/profile-setup':
// // // //           navigate('/landing');
// // // //           break;
// // // //         case '/select-house-type':
// // // //           navigate('/profile-setup');
// // // //           break;
// // // //         case '/house-configuration':
// // // //           navigate('/select-house-type');
// // // //           break;
// // // //         default:
// // // //           navigate(-1);
// // // //       }
// // // //     }
// // // //   };

// // // //   const handleNext = () => {
// // // //     if (!user) return;

// // // //     switch (location.pathname) {
// // // //       case '/landing':
// // // //         navigate('/profile-setup');
// // // //         break;
// // // //       case '/profile-setup':
// // // //         if (profile?.isProfileComplete) navigate('/select-house-type');
// // // //         break;
// // // //       case '/select-house-type':
// // // //         if (selectedType) navigate('/house-configuration');
// // // //         break;
// // // //       default:
// // // //         break;
// // // //     }
// // // //   };
// // // const handleBack = () => {
// // //   if (!user) return navigate('/landing');

// // //   switch (location.pathname) {
// // //     case '/profile-setup':
// // //       navigate('/landing', { replace: true });
// // //       break;
// // //     case '/select-house-type':
// // //       navigate('/landing', { replace: true }); //  updated
// // //       break;
// // //     case '/house-configuration':
// // //       navigate('/select-house-type', { replace: true });
// // //       break;
// // //     default:
// // //       navigate('/landing', { replace: true }); // force all unknown to landing
// // //   }
// // // };

// // // // const handleBack = () => {
// // // //   if (!user) return navigate('/landing');

// // // //   switch (location.pathname) {
// // // //     case '/profile-setup':
// // // //     case '/select-house-type':
// // // //       navigate('/landing', { replace: true });
// // // //       break;
// // // //     case '/house-configuration':
// // // //       navigate('/select-house-type', { replace: true });
// // // //       break;
// // // //     default:
// // // //       navigate(-1);
// // // //   }
// // // // };

// // // const handleNext = () => {
// // //   if (!user) return;

// // //   switch (location.pathname) {
// // //     case '/landing':
// // //       navigate('/profile-setup');
// // //       break;
// // //     case '/profile-setup':
// // //       if (profile?.isProfileComplete) navigate('/select-house-type');
// // //       break;
// // //     case '/select-house-type':
// // //       if (selectedType) navigate('/house-configuration');
// // //       break;
// // //     case '/house-configuration':
// // //       // No next step — stay here
// // //       break;
// // //     default:
// // //       break;
// // //   }
// // // };


// // //   const handleLogout = () => {
// // //     dispatch(logout());
// // //     //navigate('/landing');
// // //     persistor.purge(); // Clear persisted state if using redux-persist
// // //     navigate('/landing', { replace: true });
// // //   };
// // //     //useEffect(() => {
// // // //   const handleKey = (e: KeyboardEvent) => {
// // // //     if (e.key === 'ArrowLeft') handleBack();
// // // //     if (e.key === 'ArrowRight') handleNext();
// // // //   };

// // // //   window.addEventListener('keydown', handleKey);
// // // //   return () => window.removeEventListener('keydown', handleKey);
// // // // }, [location.pathname, profile, selectedType, user]);
// // // useEffect(() => {
// // //   if (location.pathname === '/landing') {
// // //     window.history.pushState(null, '', window.location.href);
// // //     const blockBack = () => window.history.pushState(null, '', window.location.href);
// // //     window.addEventListener('popstate', blockBack);

// // //     return () => window.removeEventListener('popstate', blockBack);
// // //   }
// // // }, [location.pathname]);

// // //   return (
// // //     <div className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-4 py-2 bg-gray-800 text-white">
// // //       <div className="flex gap-2">
// // //         <button onClick={handleBack} className="bg-blue-500 px-3 py-1 rounded">Back</button>
// // //         {user && <button onClick={handleNext} className="bg-green-500 px-3 py-1 rounded">Next</button>}
// // //       </div>

// // //       {user ? (
// // //         <button onClick={handleLogout} className="bg-red-500 px-3 py-1 rounded">Logout</button>
// // //       ) : (
// // //         <div className="flex gap-2">
// // //           <button onClick={() => navigate('/signin')} className="bg-green-500 px-3 py-1 rounded">Sign In</button>
// // //           <button onClick={() => navigate('/signup')} className="bg-yellow-500 px-3 py-1 rounded">Sign Up</button>
// // //         </div>
// // //       )}
// // //     </div>
// // //   );
// // // };

// // // export default HeaderControls;



// // import React, { useEffect } from 'react';
// // import { useDispatch, useSelector } from 'react-redux';
// // import { useLocation, useNavigate } from 'react-router-dom';
// // import { logout } from '../store/authSlice';
// // import { RootState, persistor } from '../store/store';

// // const HeaderControls: React.FC = () => {
// //   const dispatch = useDispatch();
// //   const navigate = useNavigate();
// //   const location = useLocation();

// //   const { user } = useSelector((state: RootState) => state.auth);
// //   const { data: profile } = useSelector((state: RootState) => state.profile);
// //   const selectedType = useSelector((state: RootState) => state.house.selectedType);

// //   const handleBack = () => {
// //     if (!user) return navigate('/landing');

// //     switch (location.pathname) {
// //       case '/house-configuration':
// //         navigate('/select-house-type', { replace: true });
// //         break;
// //       case '/select-house-type':
// //       case '/profile-setup':
// //         navigate('/landing', { replace: true });
// //         break;
// //       case '/landing':
// //       default:
// //         // Stay on landing, prevent further back
// //         break;
// //     }
// //   };

// //   const handleNext = () => {
// //     if (!user) return;

// //     switch (location.pathname) {
// //       case '/landing':
// //         navigate('/profile-setup');
// //         break;
// //       case '/profile-setup':
// //         if (profile?.isProfileComplete) navigate('/select-house-type');
// //         break;
// //       case '/select-house-type':
// //         if (selectedType) navigate('/house-configuration');
// //         break;
// //       case '/house-configuration':
// //         // Stop here, don't move forward
// //         break;
// //       default:
// //         break;
// //     }
// //   };

// //   const handleLogout = () => {
// //     dispatch(logout());
// //     persistor.purge();
// //     navigate('/landing', { replace: true });
// //   };

// //   // Enable keyboard navigation
// //   useEffect(() => {
// //     const handleKey = (e: KeyboardEvent) => {
// //       if (e.key === 'ArrowLeft') handleBack();
// //       if (e.key === 'ArrowRight') handleNext();
// //     };
// //     window.addEventListener('keydown', handleKey);
// //     return () => window.removeEventListener('keydown', handleKey);
// //   }, [location.pathname, profile, selectedType, user]);

// //   // Prevent user from pressing back beyond /landing
// //   useEffect(() => {
// //     if (location.pathname === '/landing') {
// //       window.history.pushState(null, '', window.location.href);
// //       const blockBack = () => window.history.pushState(null, '', window.location.href);
// //       window.addEventListener('popstate', blockBack);
// //       return () => window.removeEventListener('popstate', blockBack);
// //     }
// //   }, [location.pathname]);

// //   return (
// //     <div className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-4 py-2 bg-gray-800 text-white">
// //       <div className="flex gap-2">
// //         <button onClick={handleBack} className="bg-blue-500 px-3 py-1 rounded">Back</button>
// //         {user && <button onClick={handleNext} className="bg-green-500 px-3 py-1 rounded">Next</button>}
// //       </div>

// //       {user ? (
// //         <button onClick={handleLogout} className="bg-red-500 px-3 py-1 rounded">Logout</button>
// //       ) : (
// //         <div className="flex gap-2">
// //           <button onClick={() => navigate('/signin')} className="bg-green-500 px-3 py-1 rounded">Sign In</button>
// //           <button onClick={() => navigate('/signup')} className="bg-yellow-500 px-3 py-1 rounded">Sign Up</button>
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // export default HeaderControls;

// import React, { useEffect } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { useLocation, useNavigate } from 'react-router-dom';
// import { logout } from '../store/authSlice';
// import { RootState, persistor } from '../store/store';

// const HeaderControls: React.FC = () => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const location = useLocation();

//   const { user } = useSelector((state: RootState) => state.auth);
//   const { data: profile } = useSelector((state: RootState) => state.profile);
//   const selectedType = useSelector((state: RootState) => state.house.selectedType);

//   const handleBack = () => {
//     console.log("Back button clicked. Current path:", location.pathname);

//     if (!user) return navigate('/landing');

//     if (location.pathname.startsWith('/house-configuration')) {
//       navigate('/select-house-type');
//     } else if (location.pathname.startsWith('/select-house-type')) {
//       navigate('/profile-setup');
//     } else if (location.pathname.startsWith('/profile-setup')) {
//       navigate('/landing');
//     } else if (location.pathname === '/landing') {
//       // Do nothing or optionally show a message
//       console.log("Already at landing. Cannot go back further.");
//     } else {
//       navigate('/landing');
//     }
//   };

//   const handleNext = () => {
//     if (!user) return;

//     if (location.pathname === '/landing') {
//       navigate('/profile-setup');
//     } else if (location.pathname === '/profile-setup' && profile?.isProfileComplete) {
//       navigate('/select-house-type');
//     } else if (location.pathname === '/select-house-type' && selectedType) {
//       navigate('/house-configuration');
//     }
//   };

//   const handleLogout = () => {
//     dispatch(logout());
//     persistor.purge();
//     navigate('/landing');
//   };

//   // Handle keyboard arrow navigation
//   useEffect(() => {
//     const handleKey = (e: KeyboardEvent) => {
//       if (e.key === 'ArrowLeft') {
//         console.log("ArrowLeft pressed");
//         handleBack();
//       }
//       if (e.key === 'ArrowRight') {
//         console.log("ArrowRight pressed");
//         handleNext();
//       }
//     };

//     window.addEventListener('keydown', handleKey);
//     return () => window.removeEventListener('keydown', handleKey);
//   }, [location.pathname, profile, selectedType, user]);

//   // Prevent going back from /landing
//   useEffect(() => {
//     if (location.pathname === '/landing') {
//       window.history.pushState(null, '', window.location.href);
//       const blockBack = () => {
//         console.log("Blocked back navigation at landing.");
//         window.history.pushState(null, '', window.location.href);
//       };
//       window.addEventListener('popstate', blockBack);
//       return () => window.removeEventListener('popstate', blockBack);
//     }
//   }, [location.pathname]);

//   return (
//     <div className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-4 py-2 bg-gray-800 text-white">
//       <div className="flex gap-2">
//         <button onClick={handleBack} className="bg-blue-500 px-3 py-1 rounded">Back</button>
//         {user && (
//           <button onClick={handleNext} className="bg-green-500 px-3 py-1 rounded">Next</button>
//         )}
//       </div>

//       {user ? (
//         <button onClick={handleLogout} className="bg-red-500 px-3 py-1 rounded">Logout</button>
//       ) : (
//         <div className="flex gap-2">
//           <button onClick={() => navigate('/signin')} className="bg-green-500 px-3 py-1 rounded">Sign In</button>
//           <button onClick={() => navigate('/signup')} className="bg-yellow-500 px-3 py-1 rounded">Sign Up</button>
//         </div>
//       )}
//     </div>
//   );
// };

// export default HeaderControls;
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { logout } from '../store/authSlice';
import { RootState, persistor } from '../store/store';
import { resetHouseState } from "../store/houseSlice";


const HeaderControls: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const { user } = useSelector((state: RootState) => state.auth);
  const { data: profile } = useSelector((state: RootState) => state.profile);
  const selectedType = useSelector((state: RootState) => state.house.selectedType);

  const handleBack = () => {
    console.log("Back button clicked. Current path:", location.pathname);

    if (!user) {
      console.log("No user logged in. Redirecting to /landing");
      navigate('/landing');
      return;
    }
  if(location.pathname==='/boq'){
    console.log("Going back to /house-configuration");
    navigate('/house-configuration');
   }else if (location.pathname==='/house-configuration') {
      console.log("Going back to /select-house-type");
      navigate('/select-house-type');
    } else if (location.pathname==='/select-house-type') {
      console.log("Going back to /landing");
      navigate('/profile-setup');
    } else if (location.pathname==='/profile-setup') {
      console.log("Going back to /landing");
      navigate('/landing');
    } else if (location.pathname === '/landing') {
      console.log("Already at /landing. No further back.");
      // Do nothing or optionally show toast
    } else {
      console.log("Unknown path, sending to /landing");
      navigate('/landing');
    }
  };

  const handleNext = () => {
    if (!user) return;

    console.log("Next button clicked. Current path:", location.pathname);

    if (location.pathname === '/landing') {
      navigate('/profile-setup');
    } else if (location.pathname === '/profile-setup') {
      if (profile?.isProfileComplete) {
        navigate('/select-house-type');
      } else {
        console.log("Profile is incomplete. Cannot proceed.");
      }
    } else if (location.pathname === '/select-house-type') {
      if (selectedType) {
        navigate('/house-configuration');
      } else {
        console.log("House type not selected. Cannot proceed.");
      }
    }
  };

  const handleLogout = () => {
      try {
    localStorage.removeItem("selectedRole"); // only remove role
  } catch (e) {
    console.warn("Failed to remove role", e);
  }

  // Reset Redux state
  dispatch(resetHouseState());
    dispatch(logout());
    persistor.purge();
    // Reset role & auth state
  // setSelectedRole(null);        // force clear role
  // setIsRoleSelectorOpen(false); // next login will ask for role
  // setIsAuthOpen(false);

  // Clear persisted Redux state
  persistor.purge();

  // Clear navigation state so cameFromAddHome / showLogout won't persist
    navigate('/landing', { replace: true, state: {} });
  };

  // Enable keyboard navigation
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault(); // Prevent default back nav
        console.log("ArrowLeft key pressed");
        handleBack();
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        console.log("ArrowRight key pressed");
        handleNext();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [location.pathname, profile, selectedType, user]);

  // Prevent going back from landing
  useEffect(() => {
    if (location.pathname === '/landing') {
      window.history.pushState(null, '', window.location.href);
      const blockBack = () => {
        console.log("Blocked back navigation at /landing");
        window.history.pushState(null, '', window.location.href);
      };
      window.addEventListener('popstate', blockBack);
      return () => window.removeEventListener('popstate', blockBack);
    }
  }, [location.pathname]);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-4 py-2 bg-gray-800 text-white">
      <div className="flex gap-2">
        <button onClick={handleBack} className="bg-blue-500 px-3 py-1 rounded">Back</button>
        {user && (
          <button onClick={handleNext} className="bg-green-500 px-3 py-1 rounded">Next</button>
        )}
      </div>

      {user ? (
        <button onClick={handleLogout} className="bg-red-500 px-3 py-1 rounded">Logout</button>
      ) : (
        <div className="flex gap-2">
          {/* <button onClick={() => navigate('/signin')} className="bg-green-500 px-3 py-1 rounded">Sign In</button>
          <button onClick={() => navigate('/signup')} className="bg-yellow-500 px-3 py-1 rounded">Sign Up</button> */}
        </div>
      )}
    </div>
  );
};

export default HeaderControls;
