import React from "react";

const LoadingScreen = () => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950 backdrop-blur-sm">
      <div className="flex flex-col items-center gap-4">
        <div className="relative h-16 w-16">
          <div className="absolute inset-0 animate-spin rounded-full border-4 border-zinc-800 border-t-cyan-500"></div>
          <div className="absolute inset-2 animate-spin rounded-full border-4 border-zinc-800 border-t-violet-500 animation-delay-150"></div>
        </div>
        <h2 className="animate-pulse text-lg font-medium text-zinc-400">Loading...</h2>
      </div>
    </div>
  );
};

export default LoadingScreen;
