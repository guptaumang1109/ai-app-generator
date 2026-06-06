'use client';

import React from 'react';

// 1. Core Card Component with proper layout and title binding definitions

export const CardComponent = ({ label, children }: { label?: string; children?: React.ReactNode }) => {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm w-full min-h-[160px] flex flex-col justify-between">
      {label && (
        <h3 className="text-gray-900 font-bold text-lg mb-4 border-b border-gray-100 pb-2 text-left">
          {label}
        </h3>
      )}
      {/* FIX: Use flex-col and w-full so inputs fill the space and stack vertically */}
      <div className="flex-1 flex flex-col gap-3 w-full items-stretch">
        {children}
      </div>
    </div>
  );
};

// 2. Fallback UI box to catch unknown layout items safely
export const FallbackComponent = ({ type }: { type: string }) => {
  return (
    <div className="p-4 border-2 border-dashed border-red-300 bg-red-50 text-red-700 rounded-xl text-center text-xs">
      <p className="font-bold mb-1">Missing Component: {type}</p>
      <p className="text-[10px] text-red-500">Check your JSON configuration for typos.</p>
    </div>
  );
};

// 3. SINGLE UNIFIED DICTIONARY (No duplicates)
export const ComponentRegistry: Record<string, React.ComponentType<any>> = {
  Card: CardComponent,
  
  Button: ({ label }) => (
    <button className="bg-blue-600 text-white font-medium text-sm px-4 py-2 rounded-lg hover:bg-blue-700 transition shadow-sm cursor-pointer active:scale-95 whitespace-nowrap">
      {label || 'Button'}
    </button>
  ),

  TextInput: ({ label, props }) => (
    <div className="w-full mb-3 text-left">
      {label && (
        <label className="block text-xs font-semibold text-gray-700 mb-1">
          {label} {props?.required && <span className="text-red-500">*</span>}
        </label>
      )}
      <input
        type="text"
        name={props?.name || 'input'}
        required={props?.required || false}
        disabled
        className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-400 font-mono cursor-not-allowed outline-none"
        placeholder={`[Form Input Element: ${label || 'Value'}]`}
      />
    </div>
  ),
};