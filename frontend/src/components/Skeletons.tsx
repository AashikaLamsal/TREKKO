
import React from 'react';

export const TrekSkeleton: React.FC = () => (
  <div className="bg-white rounded-[2rem] overflow-hidden border border-gray-100 shadow-sm animate-pulse">
    <div className="h-64 bg-gray-200" />
    <div className="p-8">
      <div className="h-3 w-24 bg-gray-200 rounded-full mb-4" />
      <div className="h-6 w-48 bg-gray-200 rounded-full mb-6" />
      <div className="flex justify-between items-center pt-6 border-t border-gray-50">
        <div className="h-4 w-20 bg-gray-100 rounded-full" />
        <div className="h-4 w-16 bg-gray-100 rounded-full" />
      </div>
    </div>
  </div>
);

export const GemSkeleton: React.FC = () => (
  <div className="bg-white rounded-[2.5rem] overflow-hidden border border-gray-100 shadow-sm animate-pulse">
    <div className="h-72 bg-gray-200" />
    <div className="p-8">
      <div className="h-3 w-32 bg-gray-200 rounded-full mb-4" />
      <div className="h-6 w-full bg-gray-200 rounded-full mb-4" />
      <div className="h-4 w-2/3 bg-gray-100 rounded-full mb-8" />
      <div className="h-10 w-full bg-gray-100 rounded-2xl" />
    </div>
  </div>
);

export const GuideSkeleton: React.FC = () => (
  <div className="bg-white rounded-[2.5rem] overflow-hidden border border-gray-100 shadow-sm animate-pulse">
    <div className="h-72 bg-gray-200" />
    <div className="p-8">
      <div className="h-6 w-40 bg-gray-200 rounded-full mb-4" />
      <div className="space-y-3 mb-6">
        <div className="h-4 w-32 bg-gray-100 rounded-full" />
        <div className="h-4 w-36 bg-gray-100 rounded-full" />
      </div>
      <div className="h-10 w-full bg-gray-100 rounded-2xl" />
    </div>
  </div>
);
