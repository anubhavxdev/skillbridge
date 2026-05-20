// src/components/Skeleton.jsx

import React from 'react';

export const Skeleton = ({ className = '', width = '100%', height = '16px', borderRadius = '12px' }) => {
  return (
    <div
      className={`skeleton-shimmer ${className}`}
      style={{
        width,
        height,
        borderRadius,
      }}
    />
  );
};

export const SkeletonCard = () => {
  return (
    <div className="bg-[#121218]/90 border border-white/5 rounded-2xl p-6 shadow-2xl flex flex-col gap-4">
      <Skeleton height="32px" width="40%" />
      <Skeleton height="16px" width="90%" />
      <Skeleton height="16px" width="70%" />
      <div className="flex gap-2 mt-2">
        <Skeleton height="24px" width="60px" borderRadius="9999px" />
        <Skeleton height="24px" width="80px" borderRadius="9999px" />
      </div>
      <div className="flex justify-between items-center mt-4 pt-4 border-t border-white/5">
        <Skeleton height="20px" width="100px" />
        <Skeleton height="38px" width="120px" borderRadius="12px" />
      </div>
    </div>
  );
};

export const SkeletonTable = ({ rows = 5 }) => {
  return (
    <div className="overflow-x-auto w-full border border-white/5 rounded-2xl bg-[#121218]/50">
      <div className="bg-[#1A1A24]/60 px-4 py-3 border-b border-white/5 flex gap-4">
        <Skeleton height="14px" width="20%" />
        <Skeleton height="14px" width="30%" />
        <Skeleton height="14px" width="20%" />
        <Skeleton height="14px" width="15%" />
        <Skeleton height="14px" width="15%" />
      </div>
      <div className="divide-y divide-white/5">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="px-4 py-4 flex gap-4 items-center">
            <Skeleton height="16px" width="20%" />
            <Skeleton height="16px" width="30%" />
            <Skeleton height="16px" width="20%" />
            <Skeleton height="16px" width="15%" />
            <Skeleton height="16px" width="15%" />
          </div>
        ))}
      </div>
    </div>
  );
};

export const SkeletonList = ({ items = 3 }) => {
  return (
    <div className="flex flex-col gap-4">
      {Array.from({ length: items }).map((_, i) => (
        <div key={i} className="bg-[#121218]/90 border border-white/5 rounded-2xl p-6 flex gap-4 items-center justify-between">
          <div className="flex-1 flex flex-col gap-2">
            <Skeleton height="20px" width="35%" />
            <Skeleton height="14px" width="60%" />
          </div>
          <Skeleton height="40px" width="100px" borderRadius="12px" />
        </div>
      ))}
    </div>
  );
};

export default Skeleton;
