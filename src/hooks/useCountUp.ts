import { useState, useEffect, useRef } from 'react';

interface CountUpOptions {
  start?: number;
  end: number;
  duration?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
}

/**
 * 数字计数动画钩子 - 已简化，不再有动画效果
 * 返回最终值而非动画过程值
 */
export const useCountUp = (options: CountUpOptions) => {
  const {
    end,
    decimals = 0,
    prefix = '',
    suffix = '',
  } = options;

  const ref = useRef<HTMLDivElement>(null);

  // 格式化数字显示
  const formatCount = (value: number) => {
    const formatted = value.toFixed(decimals);
    return `${prefix}${formatted}${suffix}`;
  };

  // 直接返回最终值，不再有动画
  return {
    count: formatCount(end),
    ref,
    isInView: true, // 始终返回true
  };
};