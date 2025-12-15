import React from 'react';
import { motion } from 'framer-motion';

interface TenFrameProps {
  count: number;
  highlightCount?: number; // Dots to highlight (e.g., the added ones)
  color?: string;
  secondaryColor?: string;
  label?: string;
}

const TenFrame: React.FC<TenFrameProps> = ({ 
  count, 
  highlightCount = 0, 
  color = 'bg-blue-500', 
  secondaryColor = 'bg-green-400',
  label 
}) => {
  // A ten frame has 10 cells (2 rows of 5)
  const cells = Array.from({ length: 10 });

  return (
    <div className="flex flex-col items-center">
      <div className="grid grid-cols-5 gap-2 bg-white p-3 rounded-xl border-4 border-slate-200 shadow-sm w-[260px] sm:w-[320px]">
        {cells.map((_, index) => {
          let dotColor = 'bg-gray-100'; // Empty
          let isFilled = false;

          // Base logic for filling
          if (index < count) {
            isFilled = true;
            dotColor = color;
          }

          // Logic for highlighting (e.g. showing the ones we just added)
          // Specifically, if we have 'count' dots, and 'highlightCount' are the 'new' ones.
          // Usually in addition: Total count is shown. The last 'highlightCount' are the secondary color.
          if (highlightCount > 0 && isFilled && index >= (count - highlightCount)) {
            dotColor = secondaryColor;
          }

          return (
            <div 
              key={index} 
              className="aspect-square rounded-full flex items-center justify-center bg-gray-50 border border-gray-100 overflow-hidden relative"
            >
              {isFilled && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className={`w-4/5 h-4/5 rounded-full ${dotColor} shadow-inner`}
                />
              )}
            </div>
          );
        })}
      </div>
      {label && <span className="mt-1 text-slate-500 font-bold text-sm">{label}</span>}
    </div>
  );
};

export default TenFrame;