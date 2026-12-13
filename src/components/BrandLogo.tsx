import React from 'react';

interface BrandLogoProps {
  className?: string;
  size?: number;
  variant?: 'pink' | 'strawberry' | 'matcha' | 'orange' | 'white';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = '',
  size = 34,
}) => {
  return (
    <img
      src="/assets/zreview-logo.png?v=20261213k"
      alt="ZReview"
      width={size}
      height={size}
      className={`shrink-0 object-contain drop-shadow-xs transition-transform select-none ${className}`}
      style={{ width: `${size}px`, height: `${size}px` }}
    />
  );
};
