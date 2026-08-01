import React from 'react';

export default function BackgroundBlurs() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-blue-500/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-[10%] right-[-5%] w-[60vw] h-[60vw] bg-purple-500/10 rounded-full blur-[140px]" />
    </div>
  );
}