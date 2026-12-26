import React from 'react';

interface AlpanaDividerProps {
  className?: string;
  variant?: 'simple' | 'ornate' | 'subtle';
}

export const AlpanaDivider: React.FC<AlpanaDividerProps> = ({ className = '', variant = 'simple' }) => {
  if (variant === 'subtle') {
    return (
      <div aria-hidden="true" className={`flex items-center justify-center my-6 opacity-60 ${className}`}>
        <div className="h-[1px] bg-gradient-to-r from-transparent via-[#C5A059] to-transparent w-32 md:w-48"></div>
        <div className="mx-3 text-[#6B1224] text-xs">❖</div>
        <div className="h-[1px] bg-gradient-to-r from-transparent via-[#C5A059] to-transparent w-32 md:w-48"></div>
      </div>
    );
  }

  if (variant === 'ornate') {
    return (
      <div aria-hidden="true" className={`flex items-center justify-center space-x-3 my-8 ${className}`}>
        <div className="h-[1px] bg-gradient-to-r from-transparent via-[#6B1224]/30 via-[#C5A059] to-transparent flex-1 max-w-xs"></div>
        <div className="flex items-center space-x-1.5 text-[#85621E]">
          <span className="text-[10px]">◇</span>
          <span className="text-sm text-[#6B1224]">❖</span>
          <span className="text-[10px]">◇</span>
        </div>
        <div className="h-[1px] bg-gradient-to-r from-transparent via-[#C5A059] via-[#6B1224]/30 to-transparent flex-1 max-w-xs"></div>
      </div>
    );
  }

  return (
    <div aria-hidden="true" className={`flex items-center justify-center my-6 ${className}`}>
      <div className="h-[1px] bg-[#C5A059]/40 w-24 md:w-36"></div>
      <div className="mx-2 text-[#6B1224] text-xs">◆</div>
      <div className="h-[1px] bg-[#C5A059]/40 w-24 md:w-36"></div>
    </div>
  );
};
