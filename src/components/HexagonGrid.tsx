import React from 'react';

interface HexagonGridProps {
  color?: string;
  size?: number;
  className?: string;
}

/**
 * 六边形网格背景组件
 * 用于添加精密感的几何图案背景
 */
export const HexagonGrid: React.FC<HexagonGridProps> = ({ 
  color = 'rgba(82,49,120,0.04)', 
  size = 20,
  className
}) => {
  return (
    <div className={`absolute inset-0 z-0 overflow-hidden ${className}`}>
      <svg
        width="100%"
        height="100%"
        xmlns="http://www.w3.org/2000/svg"
        className="opacity-40"
      >
        <pattern
          id="hexGrid"
          width={size * Math.sqrt(3)}
          height={size * 2}
          patternUnits="userSpaceOnUse"
        >
          <path
            d={`M ${size * Math.sqrt(3) / 2} 0 L ${size * Math.sqrt(3)} ${size / 2} L ${size * Math.sqrt(3)} ${size * 3/2} L ${size * Math.sqrt(3) / 2} ${size * 2} L 0 ${size * 3/2} L 0 ${size / 2} Z`}
            fill="none"
            stroke={color}
            strokeWidth="0.5"
          />
        </pattern>
        <rect width="100%" height="100%" fill="url(#hexGrid)" />
      </svg>
    </div>
  );
};