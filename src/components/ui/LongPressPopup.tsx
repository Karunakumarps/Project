// import React, { useState }  from 'react';

// interface LongPressPopupProps {
//   rooms: string[];  // dynamic list of rooms
//   onSelect: (value:{right: 'A' | 'H1' | 'H2' | 'H3'; left: 'Normal' | 'Living room' | 'Master Bedroom' | 'Kitchen' | 'Bathroom'|'Bedroom2'|'Hall'}) => void;
//   onClose: () => void;
// }

// const rightOptions: Array<'A' | 'H1' | 'H2' | 'H3'> = ['A', 'H1', 'H2', 'H3'];
// const leftOptions: Array<'Normal' | 'Living room' | 'Master Bedroom' | 'Kitchen' | 'Bathroom'|'Bedroom2'|'Hall'> = ['Normal','Living room','Master Bedroom','Kitchen','Bathroom','Bedroom2','Hall'];


// export const LongPressPopup: React.FC<LongPressPopupProps> = ({ onSelect, onClose }) => {
//     // Default selected is "Normal"
//   const [selectedLeft, setSelectedLeft] = useState<'Normal' | 'Living room' | 'Master Bedroom' | 'Kitchen' | 'Bathroom'|'Bedroom2'|'Hall'>('Normal');
//   return (
//     <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
//       <div className="bg-white p-1 rounded-lg shadow-lg w-60">
//         <h3 className="text-lg font-bold mb-4">Select Position</h3>
//         <div className="flex space-x-4">
//           {/* Left column: radio buttons */}
//           <div className="flex flex-col space-y-2 w-1/2">
//             {leftOptions.map((opt) => (
//               <label key={opt} className="flex items-center space-x-2">
//                 <input
//                   type="radio"
//                   name="leftOption"
//                   value={opt}
//                   checked={selectedLeft === opt}
//                   onChange={() => setSelectedLeft(opt)}
//                 />
//                 <span className="text-gray-700">{opt}</span>
//               </label>
//             ))}
//           </div>
//           {/* Right column: buttons */}
//           <div className="flex flex-col space-y-2 w-1/2">
//             {rightOptions.map((opt) => (
//               <button
//                 key={opt}
//                 onClick={() => onSelect({ right: opt, left: selectedLeft })}
//                 className="w-full px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
//               >
//                 {opt}
//               </button>
//             ))}
//           </div>
//         </div>
//         <button
//           onClick={onClose}
//           className="mt-4 text-sm text-red-600 hover:underline"
//         >
//           Cancel
//         </button>
//       </div>
//     </div>
//   );
// };

import React, { useState, useEffect } from 'react';

interface LongPressPopupProps {
  rooms: string[];
  initialLeft: string;        // NEW
  initialRight: 'A' | 'H1' | 'H2' | 'H3'| null;  // NEW
  onSelect: (value: { left: string; right: 'A'|'H1'|'H2'|'H3' }) => void;
  onClose: () => void;
}

const leftOptions = ['Normal', /* …rooms will be passed in via props… */];
const rightOptions: Array<'A'|'H1'|'H2'|'H3'> = ['A','H1','H2','H3'];

export const LongPressPopup: React.FC<LongPressPopupProps> = ({
  rooms,
  initialLeft,
  initialRight,
  onSelect,
  onClose
}) => {
  // 1) Initialize from props:
  const [selectedLeft,  setSelectedLeft]  = useState(initialLeft);
  const [selectedRight, setSelectedRight] = useState(initialRight);

  // 2) If parent ever changes initial values, sync:
  useEffect(() => {
    setSelectedLeft(initialLeft);
    setSelectedRight(initialRight);
  }, [initialLeft, initialRight]);

  // 3) Combine rooms for the left list:
  const allLeft = ['Normal', ...rooms];

  const handleConfirm = () => {
    onSelect({ left: selectedLeft|| 'Normal', right: selectedRight });
    onClose();
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
      <div className="bg-white p-4 rounded-lg shadow-lg w-72 max-h-[80vh] overflow-y-auto">
        <h3 className="text-lg font-bold mb-4">Select Position</h3>

        {/* Left radios */}
        <div className="flex space-x-4 mb-4">
          <div className="flex flex-col space-y-2 w-1/2">
            {allLeft.map(opt => (
              <label key={opt} className="flex items-center space-x-2">
                <input
                  type="radio"
                  name="leftOption"
                  value={opt}
                  checked={selectedLeft === opt}
                  onChange={() => setSelectedLeft(opt)}
                />
                <span className="text-gray-700">{opt}</span>
              </label>
            ))}
          </div>

          {/* Right buttons */}
          <div className="flex flex-col space-y-2 w-1/2">
            {rightOptions.map(opt => (
              <button
                key={opt}
                onClick={() => setSelectedRight(opt)}
                className={`w-full px-4 py-2 rounded text-sm transition-colors
                  ${selectedRight === opt
                    ? 'bg-blue-600 text-white'
                    : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-100'}`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 text-sm"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            className="px-3 py-1 bg-green-600 rounded hover:bg-green-700 text-white text-sm"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
};

export default LongPressPopup;
