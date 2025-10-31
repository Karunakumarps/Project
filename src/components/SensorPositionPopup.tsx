
import React, { useState, useEffect } from 'react';

interface Props {
  side: 'left' | 'right';
  initialOpen?: string | null;
  initialAh?: string | null;
  initialCheckbox?: number | null;
  onSelect: (side: 'left' | 'right', choice: { open: string; ah: string; checkbox: number }) => void;
  onClose: () => void;
}

const openOptions = ['Open', 'Discrete'];
const ahOptions   = ['A', 'H1', 'H2', 'H3'];

export const SensorPositionPopup: React.FC<Props> = ({
  side,
  initialOpen = null,
  initialAh   = null,
  initialCheckbox=null,
  onSelect,
  onClose,
}) => {
  const [openSel, setOpenSel] = useState<string | null>(initialOpen);
  const [ahSel,   setAhSel]   = useState<string | null>(initialAh);
  const [checkbox, setCheckbox] = useState(false); // Default unchecked

  // Sync when reopening
  useEffect(() => {
    setOpenSel(initialOpen);
    setAhSel(initialAh);
    setCheckbox(initialCheckbox === 1);//checks if incoming value is 1 (true) or 0 (false), and sets checkbox accordingly
   // setCheckbox(false); // reset on open

  }, [initialOpen, initialAh, initialCheckbox]);

  const canConfirm = !!openSel && !!ahSel;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-1 w-80 shadow-lg">
        <h2 className="text-center text-lg font-semibold mb-0">
          {side === 'left' ? 'Left' : 'Right'} Sensor
        </h2>
        <div className="flex gap-4 mb-6">
          {/* Open/Discrete */}
          <div className="flex-1 flex flex-col gap-3">
            {openOptions.map(opt => (
              <button
                key={opt}
                onClick={() => setOpenSel(opt)}
                className={`py-2 rounded text-sm font-medium transition
                  ${openSel === opt
                    ? 'bg-purple-500 text-white' 
                    : 'border border-gray-300 text-gray-800 hover:bg-gray-100'}`}
              >
                {opt}
              </button>
            ))} 

             {/* Blind To Curtain Checkbox*/}
        <label className="flex items-center gap-1 pl-1 pt-1">
         <input
          type="checkbox"
          checked={checkbox}
           onChange={(e) => setCheckbox(e.target.checked)}
           className="accent-purple-500"
           />
           <span className="text-sm text-gray-700">Blind To Curtain</span>
          </label>
          </div>

          {/* A/H picks */}
          <div className="flex-1 flex flex-col gap-3">
            {ahOptions.map(opt => (
              <button
                key={opt}
                onClick={() => setAhSel(opt)}
                className={`py-2 rounded text-sm font-medium transition
                  ${ahSel === opt
                    ? 'bg-purple-500 text-white'
                    : 'border border-gray-300 text-gray-800 hover:bg-gray-100'}`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-end space-x-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded bg-purple-500 text-white-700 hover:bg-purple-300"
           
          >
            Cancel
          </button>
          <button
            onClick={() => {
              if (canConfirm) {
                onSelect(side, { open: openSel!, ah: ahSel! ,checkbox: checkbox ? 1 : 0 });
                onClose();
              }
            }}
            disabled={!canConfirm}
            className={`px-4 py-2 rounded font-medium transition
              ${canConfirm
                ? 'bg-purple-500 text-white hover:bg-purple-600'
                : 'bg-purple-200 text-white cursor-not-allowed'}`}
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
};
