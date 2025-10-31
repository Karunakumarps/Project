import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Icons } from '../ui/icons';
import { useAuth } from '../../hooks/useAuth';
import { useLocation } from 'react-router-dom';
interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  mode: 'signin' | 'signup';
  onSwitchMode: () => void;
  role: 'user' | 'employee' | null;
  defaultEmail?: string; 
  parentInfo?: {
    parentId?: string | null;
    parentName?: string | null;
  } | null;
  parentLoading?: boolean;
  parentError?: string | null;
}

// inside AuthModal component

const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, mode, onSwitchMode,role,
   defaultEmail,
  parentInfo,
  parentLoading,
  parentError  }) => {
  // console.log('AuthModal: received role prop =', role);
 const parentId = parentInfo?.parentId || '';
  const { signIn, signUp, error, loading } = useAuth();
   const location = useLocation();
    // check navigation state
  const navState = location.state as any;
  // read landing state.signupAsUser (true when coming from Add Home)
  const signupAsUser = (location.state as any)?.signupAsUser === true;

  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    fullName: '',
     // Employee-specific fields
    employeeId: '',
    department: '',
    position: '',
    phoneNumber: '',
    // New reference id (populated only when coming from add-home)
    refId: parentId || ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
if (!role) {
  console.error("No role selected – cannot continue");
  return;
}
    //force lowercase here before calling your auth functions
  const email = formData.email.toLowerCase();
  const { password, fullName, employeeId, department, position, phoneNumber, refId } = formData;

    // const success = mode === 'signin'
    //   ? await signIn(formData.email, formData.password)
    //   : await signUp(formData.email, formData.password, formData.fullName);
 const profile =
      role === 'employee'
        ? { employeeId, department, position, phoneNumber }
         : { employeeId: '', department: '', position: '', phoneNumber: '' };

     let success = false;

    try {
      if (mode === 'signin') {
        // signIn(email, password, role) — keep your existing signature
        success = await signIn(email, password, role);
      } else {
        // signup mode
        if (role === 'employee') {
          // signUp(email, password, fullName, role, profile)
          success = await signUp(email, password, fullName, 'employee', profile);
        } else {
          // role === 'user'
          // If came from Add Home (signupAsUser), pass refId as meta (optional)
          if (signupAsUser && refId) {
            // signUp(email, password, fullName, 'user', { refId })
            // If your signUp signature differs, adapt accordingly.
            success = await signUp(email, password, fullName, 'user', { refId });
          } else {
            success = await signUp(email, password, fullName);
          }
        }
      }
   
    // const success =
    // mode === 'signin'
    //   ? await signIn(email, password, role)
    //   : role === 'employee'
    //     ? await signUp(email, password, fullName, role, profile)
    //   : await signUp(email, password, fullName);

    if (success) {
      onClose();
       // Reset form
      setFormData({
        email: '',
        password: '',
        fullName: '',
        employeeId: '',
        department: '',
        position: '',
        phoneNumber: '',
        refId:  parentId ||''
      });
    }
     } catch (err) {
      // If useAuth already sets 'error' you're fine — otherwise you'll see console errors here
      console.error('Auth submit error', err);
    }
  };

  const handleChange = (e: React.ChangeEvent<any>) => {
    const { name, value } = e.target;//added
    setFormData(prev => ({
      ...prev,
      [name]: name === 'email' ? value.toLowerCase() : value// before [e.target.name]: e.target.value
    }));
  };

  //  Don't render if no role is selected
  if (!isOpen || !role) return null;
// show reference input only when coming from Add Home -> landing with signupAsUser true
  const showRefInput = signupAsUser && mode === 'signup' && role === 'user';
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            onClick={onClose}
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="
            fixed inset-0               /* UPDATED: cover full screen */
            flex items-start sm:items-center justify-center
            p-4                         /* UPDATED: padding so it never touches edges */
            z-50
            overflow-y-auto            /*UPDATED: allow page to scroll if tall */
          "
            onClick={e => e.stopPropagation()}
          >
           {/* the actual card */}
           <div
              className="
                w-full
                max-w-md
                bg-gray-900
                rounded-2xl
                shadow-xl
                border border-gray-800
                p-6 sm:p-8              /*  UPDATED: slightly smaller padding mobile */
                max-h-[90vh]           /*  UPDATED: cap height to 90% of viewport */
                overflow-y-auto        /*  UPDATED: scroll internally if needed */
              "
            >
              <div className="flex justify-between items-center mb-6">
                <div>
                <h2 className="text-2xl font-bold text-white">
                  {mode === 'signin' ? 'Welcome Back' : 'Create Account'}
                </h2>
                 {/*Show role indicator */}
                  <p className="text-sm text-gray-400 mt-1">
                    {role === 'employee' ? 'Internal Team Access' : 'Channel Partner Access'}
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <Icons.X size={24} />
                </button>
              </div>

              {error && (
                <div className="mb-6 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-500 text-sm">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                {mode === 'signup' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">
                      Full Name
                    </label>
                    <div className="relative">
                      <Icons.User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />

                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        className="w-full bg-gray-800 text-white rounded-lg pl-10 pr-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        placeholder="John Doe"
                        required
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <Icons.Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}    
                      className="w-full bg-gray-800 text-white rounded-lg pl-10 pr-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                      placeholder={mode === 'signin' ? 'demo@example.com' : 'you@example.com'}
                      required
                    />
                  </div>
                </div>

                {/* <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <Icons.Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input
                      type="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      className="w-full bg-gray-800 text-white rounded-lg pl-10 pr-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                      placeholder={mode === 'signin' ? 'password123' : '••••••••'}
                      required
                    />
                  </div>
                </div> */}
                <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  Password
                </label>
                <div className="relative">
                <Icons.Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                 value={formData.password}
                 onChange={handleChange}
                  className="w-full bg-gray-800 text-white rounded-lg pl-10 pr-10 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  placeholder={mode === 'signin' ? 'password123' : '••••••••'}
                 required
                  />

                  <button
                   type="button"
                    onClick={() => setShowPassword(!showPassword)}
                     className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                     tabIndex={-1}
                     >
                    {showPassword ? <Icons.EyeOff size={20} /> : <Icons.Eye size={20} />}
                   </button>
                    </div>
                    </div>
                       {/* NEW: Reference ID only when Add Home route opened signup */}
                {showRefInput && (
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Reference ID</label>
                    <input
                      name="refId"
                      value={formData.refId}
                      onChange={handleChange}
                      className="w-full bg-gray-800 text-white rounded-lg px-4 py-3"
                      placeholder="Optional — reference/home id"
                      readOnly={!!parentId}  //lock if parentId is passed
                    />
                    <p className="text-xs text-gray-500 mt-1">Will be passed with signup to link Add Home action.</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-blue-500 hover:bg-blue-600 disabled:bg-blue-500/50 text-white py-3 rounded-lg transition-colors flex items-center justify-center"
                >
                  {loading ? (
                    <span className="inline-block w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                  ) : (
                    mode === 'signin' ? 'Sign In' : 'Create Account'
                  )}
                </button>
              </form>

              <div className="mt-6 text-center">
                <p className="text-gray-400">
                  {mode === 'signin' ? "Don't have an account?" : "Already have an account?"}
                  {' '}
                  <button
                    onClick={onSwitchMode}
                    className="text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    {mode === 'signin' ? 'Sign Up' : 'Sign In'}
                  </button>
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
// return (
//   <AnimatePresence>
//     {isOpen && (
//       <>
//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           exit={{ opacity: 0 }}
//           className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
//           onClick={onClose}
//         />
        
//         <motion.div
//           initial={{ opacity: 0, scale: 0.95, y: 20 }}
//           animate={{ opacity: 1, scale: 1, y: 0 }}
//           exit={{ opacity: 0, scale: 0.95, y: 20 }}
//           className="
//           fixed inset-0               /* UPDATED: cover full screen */
//           flex items-start sm:items-center justify-center
//           p-4                         /* UPDATED: padding so it never touches edges */
//           z-50
//           overflow-y-auto            /*UPDATED: allow page to scroll if tall */
//         "
//           onClick={e => e.stopPropagation()}
//         >
//          {/* the actual card */}
//          <div
//             className="
//               w-full
//               max-w-md
//               bg-gray-900
//               rounded-2xl
//               shadow-xl
//               border border-gray-800
//               p-6 sm:p-8              /*  UPDATED: slightly smaller padding mobile */
//               max-h-[90vh]           /*  UPDATED: cap height to 90% of viewport */
//               overflow-y-auto        /*  UPDATED: scroll internally if needed */
//             "
//           >
//             <div className="flex justify-between items-center mb-6">
//               <div>
//               <h2 className="text-2xl font-bold text-white">
//                 {mode === 'signin' ? 'Welcome Back' : 'Create Account'}
//               </h2>
//                {/* Show role indicator */}
//                 <p className="text-sm text-gray-400 mt-1">
//                   {role === 'employee' ? 'Employee Access' : 'User Access'}
//                 </p>
//               </div>
//               <button
//                 onClick={onClose}
//                 className="text-gray-400 hover:text-white transition-colors"
//               >
//                 <Icons.X size={24} />
//               </button>
//             </div>

//             {error && (
//               <div className="mb-6 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-500 text-sm">
//                 {error}
//               </div>
//             )}

//             <form onSubmit={handleSubmit} className="space-y-6">
//               {/*USER SIGNUP: name, email, password */}
//               {role === 'user' && mode === 'signup' && (
//                 <div>
//                   <label className="block text-sm font-medium text-gray-400 mb-2">
//                     Full Name
//                   </label>
//                   <div className="relative">
//                     <Icons.User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
//                     <input
//                       type="text"
//                       name="fullName"
//                       value={formData.fullName}
//                       onChange={handleChange}
//                       className="w-full bg-gray-800 text-white rounded-lg pl-10 pr-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
//                       placeholder="John Doe"
//                       required
//                     />
//                   </div>
//                 </div>
//               )}

//               {/* EMPLOYEE SIGNUP: employeeId, department, position, phoneNumber */}
//               {role === 'employee' && mode === 'signup' && (
//                 <>
//                   <div>
//                     <label className="block text-sm font-medium text-gray-400 mb-2">
//                       Employee ID
//                     </label>
//                     <div className="relative">
//                       {/* <Icons.Hash className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} /> */}
//                       <input
//                         type="text"
//                         name="employeeId"
//                         value={formData.employeeId}
//                         onChange={handleChange}
//                         className="w-full bg-gray-800 text-white rounded-lg pl-10 pr-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
//                         placeholder="EMP001"
//                         required
//                       />
//                     </div>
//                   </div>

//                   <div>
//                     <label className="block text-sm font-medium text-gray-400 mb-2">
//                       Department
//                     </label>
//                     <div className="relative">
//                       {/* <Icons.Building className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} /> */}
//                       <select
//                         name="department"
//                         value={formData.department}
//                         onChange={handleChange}
//                         className="w-full bg-gray-800 text-white rounded-lg pl-10 pr-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none appearance-none"
//                         required
//                       >
//                         <option value="">Select Department</option>
//                         <option value="HR">Human Resources</option>
//                         <option value="IT">Information Technology</option>
//                         <option value="Finance">Finance</option>
//                         <option value="Marketing">Marketing</option>
//                         <option value="Operations">Operations</option>
//                         <option value="Sales">Sales</option>
//                       </select>
//                     </div>
//                   </div>

//                   <div>
//                     <label className="block text-sm font-medium text-gray-400 mb-2">
//                       Position
//                     </label>
//                     <div className="relative">
//                       {/* <Icons.Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} /> */}
//                       <input
//                         type="text"
//                         name="position"
//                         value={formData.position}
//                         onChange={handleChange}
//                         className="w-full bg-gray-800 text-white rounded-lg pl-10 pr-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
//                         placeholder="Software Engineer"
//                         required
//                       />
//                     </div>
//                   </div>

//                   <div>
//                     <label className="block text-sm font-medium text-gray-400 mb-2">
//                       Phone Number
//                     </label>
//                     <div className="relative">
//                       <Icons.Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
//                       <input
//                         type="tel"
//                         name="phoneNumber"
//                         value={formData.phoneNumber}
//                         onChange={handleChange}
//                         className="w-full bg-gray-800 text-white rounded-lg pl-10 pr-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
//                         placeholder="+1 (555) 123-4567"
//                         required
//                       />
//                     </div>
//                   </div>
//                 </>
//               )}

//               {/* USER SIGNIN/SIGNUP: email field */}
//               {role === 'user' && (
//                 <div>
//                   <label className="block text-sm font-medium text-gray-400 mb-2">
//                     Email Address
//                   </label>
//                   <div className="relative">
//                     <Icons.Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
//                     <input
//                       type="email"
//                       name="email"
//                       value={formData.email}
//                       onChange={handleChange}
//                       className="w-full bg-gray-800 text-white rounded-lg pl-10 pr-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
//                       placeholder={mode === 'signin' ? 'demo@example.com' : 'you@example.com'}
//                       required
//                     />
//                   </div>
//                 </div>
//               )}

//               {/* EMPLOYEE SIGNIN: employeeId field */}
//               {role === 'employee' && mode === 'signin' && (
//                 <div>
//                   <label className="block text-sm font-medium text-gray-400 mb-2">
//                     Employee ID
//                   </label>
//                   <div className="relative">
//                     {/* <Icons.Hash className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} /> */}
//                     <input
//                       type="text"
//                       name="employeeId"
//                       value={formData.employeeId}
//                       onChange={handleChange}
//                       className="w-full bg-gray-800 text-white rounded-lg pl-10 pr-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
//                       placeholder="Enter your Employee ID"
//                       required
//                     />
//                   </div>
//                 </div>
//               )}

//               {/* PASSWORD field for all scenarios */}
//               <div>
//                 <label className="block text-sm font-medium text-gray-400 mb-2">
//                   Password
//                 </label>
//                 <div className="relative">
//                   <Icons.Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
//                   <input
//                     type={showPassword ? 'text' : 'password'}
//                     name="password"
//                     value={formData.password}
//                     onChange={handleChange}
//                     className="w-full bg-gray-800 text-white rounded-lg pl-10 pr-10 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
//                     placeholder={mode === 'signin' ? 'Enter your password' : 'Create a password'}
//                     required
//                   />

//                   <button
//                     type="button"
//                     onClick={() => setShowPassword(!showPassword)}
//                     className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
//                     tabIndex={-1}
//                   >
//                     {showPassword ? <Icons.EyeOff size={20} /> : <Icons.Eye size={20} />}
//                   </button>
//                 </div>
//               </div>

//               <button
//                 type="submit"
//                 disabled={loading}
//                 className="w-full bg-blue-500 hover:bg-blue-600 disabled:bg-blue-500/50 text-white py-3 rounded-lg transition-colors flex items-center justify-center"
//               >
//                 {loading ? (
//                   <span className="inline-block w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
//                 ) : (
//                   mode === 'signin' ? 'Sign In' : 'Create Account'
//                 )}
//               </button>
//             </form>

//             <div className="mt-6 text-center">
//               <p className="text-gray-400">
//                 {mode === 'signin' ? "Don't have an account?" : "Already have an account?"}
//                 {' '}
//                 <button
//                   onClick={onSwitchMode}
//                   className="text-blue-400 hover:text-blue-300 transition-colors"
//                 >
//                   {mode === 'signin' ? 'Sign Up' : 'Sign In'}
//                 </button>
//               </p>
//             </div>
//           </div>
//         </motion.div>
//       </>
//     )}
//   </AnimatePresence>
// );

};

export default AuthModal;