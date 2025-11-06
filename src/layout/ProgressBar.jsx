import React from 'react';


 export default function ProgressBar({ progress }) {
  return (
    <div
      className="fixed top-0 left-0 h-1 bg-linear-to-r from-lime-400 to-green-500 z-50 transition-all duration-300"
      style={{ width: `${progress}%` }}
    />
  );
}