import React from 'react';

export const CardSkeleton = () => {
  return (
    <div className="w-full bg-white dark:bg-darkCard rounded-2xl border border-slate-100 dark:border-slate-800/80 p-6 animate-pulse space-y-4">
      <div className="flex justify-between items-center">
        <div className="h-6 w-1/3 bg-slate-200 dark:bg-slate-700 rounded-lg"></div>
        <div className="h-8 w-16 bg-slate-200 dark:bg-slate-700 rounded-full"></div>
      </div>
      <div className="space-y-2">
        <div className="h-4 w-5/6 bg-slate-200 dark:bg-slate-700 rounded-lg"></div>
        <div className="h-4 w-4/6 bg-slate-200 dark:bg-slate-700 rounded-lg"></div>
      </div>
      <div className="h-10 w-full bg-slate-200 dark:bg-slate-700 rounded-xl mt-4"></div>
    </div>
  );
};

export const StatsSkeleton = () => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 w-full">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="bg-white dark:bg-darkCard p-5 rounded-2xl border border-slate-100 dark:border-slate-800/80 animate-pulse space-y-3">
          <div className="h-4 w-2/3 bg-slate-200 dark:bg-slate-700 rounded-md"></div>
          <div className="h-8 w-1/2 bg-slate-200 dark:bg-slate-700 rounded-lg"></div>
          <div className="h-3 w-3/4 bg-slate-200 dark:bg-slate-700 rounded-md"></div>
        </div>
      ))}
    </div>
  );
};

export const TableSkeleton = () => {
  return (
    <div className="w-full bg-white dark:bg-darkCard rounded-2xl border border-slate-100 dark:border-slate-800/80 overflow-hidden animate-pulse">
      <div className="bg-slate-50 dark:bg-slate-900 px-6 py-4 flex gap-4 border-b border-slate-100 dark:border-slate-800">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-4 flex-1 bg-slate-200 dark:bg-slate-700 rounded-md"></div>
        ))}
      </div>
      <div className="p-6 space-y-4">
        {[1, 2, 3, 4, 5].map((row) => (
          <div key={row} className="flex gap-4 items-center">
            <div className="h-10 w-10 bg-slate-200 dark:bg-slate-700 rounded-full"></div>
            <div className="h-4 flex-1 bg-slate-200 dark:bg-slate-700 rounded-md"></div>
            <div className="h-4 flex-1 bg-slate-200 dark:bg-slate-700 rounded-md"></div>
            <div className="h-6 w-16 bg-slate-200 dark:bg-slate-700 rounded-full"></div>
          </div>
        ))}
      </div>
    </div>
  );
};

const SkeletonLoader = ({ type = 'card' }) => {
  if (type === 'stats') return <StatsSkeleton />;
  if (type === 'table') return <TableSkeleton />;
  return <CardSkeleton />;
};

export default SkeletonLoader;
