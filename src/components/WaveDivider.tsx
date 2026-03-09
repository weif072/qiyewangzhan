import React from 'react';

interface WaveDividerProps {
  color: string;
  className?: string;
}

/**
 * 波浪形分隔符组件
 * 用于页面区块之间的平滑过渡
 */
export const WaveDivider: React.FC<WaveDividerProps> = ({ color, className }) => {
  return (
    <div className={`h-20 overflow-hidden ${className}`}>
      <svg
        viewBox="0 0 1440 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <path
          d="M0 80V40.2C144 21.4 288 5 432 5C576 5 720 21.4 864 26.6C1008 31.8 1152 25.8 1296 17.6V80H0Z"
          fill={color}
        />
      </svg>
    </div>
  );
};