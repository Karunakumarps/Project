
// // import React from 'react';
// // import { motion } from 'framer-motion';
// // import { Icons } from '../ui/icons';

// // // interface HeroProps {
// // //   onGetStarted: () => void;
// // // }

// // const Hero = ({ onGetStarted }) => {
// //   return (
// //     <div
// //       className="
// //         relative
// //         h-dvh                 /* ← CHANGED: use Tailwind’s 100dvh utility so hero exactly matches visible viewport */
// //         overflow-hidden       /* ← CHANGED: clip any child content extending past the hero height */
// //         flex flex-col justify-start sm:items-center
// //         py-8 sm:py-0
// //       "
// //     >
// //       {/* Background with overlay */}
// //       <div
// //         className="absolute top-16 left-0 right-0 bottom-0 bg-cover bg-center bg-no-repeat"
// //         style={{
// //           backgroundImage:
// //             'url("https://images.unsplash.com/photo-1558211583-d26f610c1eb1?auto=format&fit=crop&q=80&w=1920")',
// //         }}
// //       >
// //         <div className="absolute   bg-black/50 backdrop-blur-sm" />
// //       </div>

// //       {/* Content */}
// //       <div className="relative px-4 sm:px-6 md:px-8 lg:px-12 py-8 sm:py-16 w-full">
// //         <div className="grid lg:grid-cols-2 gap-8 items-center">
// //           <motion.div
// //             initial={{ opacity: 0, y: 20 }}
// //             animate={{ opacity: 1, y: 0 }}
// //             transition={{ duration: 0.6 }}
// //           >
            
// //             <h1 className="text-2xl sm:text-5xl md:text-6xl font-bold text-white mb-4">
// //               Transform Your Home
// //               <br />
// //               <span className="text-blue-400">Into a Heaven of Peace</span>
// //             </h1>
// //             <p className="text-base sm:text-xl text-gray-300 mb-6">
// //               Experience the perfect harmony of technology and tranquility with our smart switchboards.
// //               Create a space where comfort meets innovation.
// //             </p>
// //             <div className="flex flex-wrap gap-4">
// //               {/* <motion.button
// //                 onClick={onGetStarted}
// //                 className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-lg flex items-center gap-2 transition-colors"
// //                 whileHover={{ scale: 1.05 }}
// //                 whileTap={{ scale: 0.95 }}
// //               >
// //                 Begin Your Journey
// //                 <Icons.ChevronRight size={20} />
// //               </motion.button> */}
// //               {/* <motion.button
// //                 className="bg-white/10 hover:bg-white/20 text-white px-8 py-3 rounded-lg flex items-center gap-2 backdrop-blur-sm transition-colors"
// //                 whileHover={{ scale: 1.05 }}
// //                 whileTap={{ scale: 0.95 }}
// //               >
// //                 Watch Demo
// //                 <Icons.Play size={20} />
// //               </motion.button> */}
// //             </div>
// //           </motion.div>

// //           <motion.div
// //             initial={{ opacity: 0, scale: 0.8 }}
// //             animate={{ opacity: 1, scale: 1 }}
// //             transition={{ duration: 0.8, delay: 0.2 }}
// //             className="relative"
// //           >
// //             <SmartHomePreview />
// //           </motion.div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // const SmartHomePreview = () => {
// //   return (
// //     <div className="relative">
// //       <motion.div
// //         className="absolute -top-20 -left-20 w-32 h-32 sm:w-40 sm:h-40 bg-blue-500/30 rounded-full blur-3xl"
// //         animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
// //         transition={{ duration: 4, repeat: Infinity }}
// //       />
// //       <motion.div
// //         className="absolute -bottom-20 -right-20 w-40 h-40 bg-purple-500/30 rounded-full blur-3xl"
// //         animate={{ scale: [1.2, 1, 1.2], opacity: [0.3, 0.5, 0.3] }}
// //         transition={{ duration: 4, repeat: Infinity }}
// //       /> 

// //       <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 sm:p-8 shadow-2xl relative z-10">
// //         <div className="grid grid-cols-2 gap-4 sm:gap-6">
// //           {[1, 2, 3, 4].map((i) => (
// //             <motion.div
// //               key={i}
// //               initial={{ opacity: 0 }}
// //               animate={{ opacity: 1 }}
// //               transition={{ delay: 0.3 + i * 0.1 }}
// //               whileHover={{ scale: 1.05, rotate: 2 }}
// //               className="bg-white/5 backdrop-blur-sm p-3 rounded-xl"
// //             >
// //               <div className="flex items-center justify-between mb-2">
// //                 <Icons.Power className="text-blue-400" size={20} />
// //                 <motion.div
// //                   className="w-2 h-2 rounded-full bg-blue-400"
// //                   animate={{ scale: [1, 1.5, 1] }}
// //                   transition={{ duration: 2, repeat: Infinity }}
// //                 />
// //               </div>
// //               <div className="space-y-2">
// //                 <div className="h-1 bg-white/20 rounded-full" />
// //                 <div className="h-1 bg-white/20 rounded-full" />
// //               </div>
// //             </motion.div>
// //           ))}
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Hero;
  








// import React from 'react';
// import { motion } from 'framer-motion';
// import { Icons } from '../ui/icons'; 

// const Hero = ({ onGetStarted }) => {
//  return (
//  <div
//    //  className="
//    //  relative
//    //  h-dvh /* Use dynamic viewport height */
//    //  overflow-hidden/* Clip content */
//    //   flex items-center justify-center /* ← CHANGED: Center the content grid */
//    //  text-white
//    //   "
//    //   >
//     className="
//     relative
//     min-h-screen /* Fix: Use min-h-screen for height */
//     pt-32 pb-16 /*  pt-24 Fix: Push content below the fixed 64px (approx. h-16) Navbar .Increased top padding (pt-32) to push content down from Navbar*/
//    overflow-hidden
//    //flex items-center justify-center
//     text-white
//    "
//    >
//      {/* Background with overlay */}
//      <div
//    //   className="absolute top-16 left-0 right-0 bottom-0 bg-cover bg-center bg-no-repeat" /*  `inset-0` instead of `top-16` */
//    className="absolute inset-0 bg-cover bg-center bg-no-repeat" /* Fix: inset-0 covers full screen */
//      style={{
//     backgroundImage:
//      'url("https://images.unsplash.com/photo-1558211583-d26f610c1eb1?auto=format&fit=crop&q=80&w=1920")',
//      }}
//      >
//      {/* This overlay is now a gradient for better legibility on the left */ }
//      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/30 backdrop-blur-sm" />
//      </div>

//      {/* Content */}
//         <div className="relative z-10 w-full max-w-7xl px-10"> {/*Added max-width and z-10 */ }
//             <div className="grid lg:grid-cols-2 gap-16 items-center pb-24"> {/*Increased gap */ } {/* Added pb-24 for bottom padding */}
//             <motion.div
//              initial={{ opacity: 0, x: -20 }}
//              animate={{ opacity: 1, x: 0 }}
//              transition={{ duration: 0.6 }}
//              className="max-w-xl xl:max-w-2xl" /* ← CHANGED: Constrained text width */
//          >
//              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
//              Transform Your Home
//              <br />
//                 <span className="text-blue-400">Into a Heaven of Peace</span> {/* Brighter color */ }
//              </h1>
//              <p className="text-lg sm:text-xl text-gray-200 mb-8 max-w-lg"> {/* Brighter text, more margin */ }
//                 Experience the perfect harmony of technology and tranquility with our smart switchboards.
//              Create a space where comfort meets innovation.
//              </p>
//              <div className="flex flex-wrap gap-4">
//                  {/* CTAs are essential! */ }
//                  <motion.button
//                  onClick={onGetStarted}
//                  className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-lg flex items-center gap-2 transition-colors"
//                  whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
// >
//                 Begin Your Journey
//                  <Icons.ChevronRight size={20} />
//                  </motion.button>
//                 {/* <motion.button
//                  className="bg-white/10 hover:bg-white/20 text-white px-8 py-3 rounded-lg flex items-center gap-2 backdrop-blur-sm transition-colors"
//                  whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//                 >
//                  Watch Demo
//                  <Icons.Play size={18} />
//                  </motion.button> */}
//              </div>
//             </motion.div>

//              <motion.div
//             initial={{ opacity: 0, scale: 0.8 }}
//             animate={{ opacity: 1, scale: 1 }}
//             transition={{ duration: 0.8, delay: 0.2 }}
//              className="relative"
//              >
//              <SmartHomePreview />
//         </motion.div>
//      </div>
//     </div>
//     </div>
//     );
// };

// const SmartHomePreview = () => {//Create data for our widgets to make them more realistic
// const widgets = [
//     { id: 1, name: 'Living Room', isOn: true },
//     { id: 2, name: 'Bedroom', isOn: true },
//     { id: 3, name: 'Kitchen', isOn: false },
//     { id: 4, name: 'Office', isOn: true },
//      ];

// return (
//      <div className="relative">
//         <motion.div
//          className="absolute -top-20 -left-20 w-32 h-32 sm:w-40 sm:h-40 bg-blue-500/30 rounded-full blur-3xl"
//          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
//          transition={{ duration: 4, repeat: Infinity }}
//          />
//         <motion.div
//         className="absolute -bottom-20 -right-20 w-40 h-40 bg-purple-500/30 rounded-full blur-3xl"
//         animate={{ scale: [1.2, 1, 1.2], opacity: [0.3, 0.5, 0.3] }}
//          transition={{ duration: 4, repeat: Infinity }}
//         />

//          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 sm:p-8 shadow-2xl relative z-10 border border-white/10"> {/* Added subtle border */ }
//             <div className="grid grid-cols-2 gap-4 sm:gap-6">
//             {/*  Map over our new widget data */ }
//             {widgets.map((widget, i) => (
//                  <motion.div
//                  key={widget.id}
//                  initial={{ opacity: 0, y: 10 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: 0.3 + i * 0.1 }}
//                 whileHover={{ scale: 1.05, rotate: 1 }}
//                  className={`bg-white/10 backdrop-blur-sm p-4 rounded-xl shadow-lg ${
//                  widget.isOn ? 'shadow-blue-500/20' : 'shadow-black/20'
//                  }`} /* righter card, added dynamic shadow */
//                  >
//                     <div className="flex items-center justify-between mb-3"> {/* More margin */ }
//                      <Icons.Power
//                      size={20}
//                     className={widget.isOn ? 'text-blue-400' : 'text-gray-500'} /*Dynamic color */
//                     />
//                      {widget.isOn && ( /*Only show dot if 'on' */
//                         <motion.div
//                         className="w-2 h-2 rounded-full bg-blue-400"
//                      animate={{ scale: [1, 1.5, 1], opacity: [0.7, 1, 0.7] }}
//                      transition={{ duration: 2, repeat: Infinity }}
//                     />
//                      )}
//                     </div>
//                      {/* Added a label for the widget */ }
//                     <p className="text-sm font-medium text-white mb-2">{widget.name}</p>
//                     <div className="space-y-2">
//                     <div
//                     lassName={`h-1 rounded-full ${
//                      widget.isOn ? 'bg-blue-400/50' : 'bg-white/20'
//                  }`} /* ← CHANGED: Dynamic color */
//                  />
//              <div
//              className={`h-1 rounded-full w-2/3 ${
//          widget.isOn ? 'bg-blue-400/30' : 'bg-white/20'
//      }`} /* ← CHANGED: Dynamic color */
//      />
//      </div>
//      </motion.div>
//      ))}
//      </div>
//      </div>
//      </div>
//      );
// };

// export default Hero;

import React from 'react';
import { motion } from 'framer-motion';
import { Icons } from '../ui/icons'; 
import plastic1 from '../../assets/plastic1.png';
import glass3 from '../../assets/glass3.png';
import wood2 from '../../assets/Board2.png';
import glass2 from '../../assets/glass2.png';
const Hero = ({ onGetStarted }) => {
  return (
    <div className="relative min-h-screen pt-28 pb-16 overflow-hidden text-white flex flex-col justify-center">
      
      {/* Background with overlay */} 
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1558211583-d26f610c1eb1?auto=format&fit=crop&q=80&w=1920")',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/30 backdrop-blur-[1px]" />
      </div>

      {/* FIX: ALIGNMENT CONTAINER 
          Must match Navbar exactly: px-5 (mobile) md:px-12 (desktop)
      */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 md:px-12 h-full">
        
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Text */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Transform Your Home
              <br />
              <span className="text-blue-400">Into a Heaven of Peace</span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-300 mb-8 max-w-lg leading-relaxed">
              Experience the perfect harmony of technology and tranquility with our smart switchboards.
              Create a space where comfort meets innovation.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <motion.button
                onClick={onGetStarted}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3.5 rounded-xl flex items-center gap-2 transition-all shadow-lg shadow-blue-600/25 font-semibold"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Begin Your Journey
                <Icons.ChevronRight size={20} />
              </motion.button>
            </div>
          </motion.div>

          {/* Right Column: Preview Widget */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden md:block" 
          >
            <SmartHomePreview />
          </motion.div>

        </div>
      </div>
    </div>
  );
};

const SmartHomePreview = () => {
  const widgets = [
    { id: 1, name: 'Living Room', isOn: true ,image:glass2},
    { id: 2, name: 'Bedroom', isOn: true ,image:plastic1},
    { id: 3, name: 'Kitchen', isOn: false ,image:wood2},
    { id: 4, name: 'Office', isOn: true ,image:glass3},
  ];

  return (
    <div className="relative p-4">
      <motion.div
        className="absolute -top-10 -left-10 w-40 h-40 bg-blue-500/30 rounded-full blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      <motion.div
        className="absolute -bottom-10 -right-10 w-40 h-40 bg-purple-500/30 rounded-full blur-3xl"
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-6 sm:p-8 shadow-2xl relative z-10 border border-white/10">
        <div className="grid grid-cols-2 gap-4">
          {widgets.map((widget, i) => (
            <motion.div
              key={widget.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.1 }}
              whileHover={{ scale: 1.03, rotate: 0 }}
              className={`p-4 rounded-xl border transition-all ${
                widget.isOn 
                  ? 'bg-white/15 border-blue-400/30 shadow-lg shadow-blue-500/10' 
                  : 'bg-white/5 border-white/5'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <Icons.Power
                  size={20}
                  className={widget.isOn ? 'text-blue-400' : 'text-gray-500'}
                />
                {widget.isOn && (
                  <motion.div
                    className="w-1.5 h-1.5 rounded-full bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.8)]"
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                )}
              </div>
              <div className="mb-3 overflow-hidden rounded-lg aspect-video bg-black/20">
          <img 
            src={widget.image} 
            alt={widget.name} 
            className={`w-full h-full object-cover transition-all duration-500 ${
              widget.isOn ? 'grayscale-0 scale-110' : 'grayscale brightness-50'
            }`}
          />
        </div>
              <p className="text-sm font-medium text-white mb-3">{widget.name}</p>
              <div className="space-y-1.5">
                <div className={`h-1 rounded-full w-full ${widget.isOn ? 'bg-blue-400/40' : 'bg-white/10'}`} />
                <div className={`h-1 rounded-full w-2/3 ${widget.isOn ? 'bg-blue-400/20' : 'bg-white/5'}`} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Hero;