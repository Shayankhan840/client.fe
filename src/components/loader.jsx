import React from "react";

const Loader = () => {
  return (
    <div className="flex justify-center items-center h-screen">

      {/* Rotating wrapper */}
      <div className="relative w-16 h-16 animate-spin">

        {/* Top */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 bg-blue-500 rounded-full"></div>

        {/* Bottom */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3 h-3 bg-blue-500 rounded-full"></div>

        {/* Left */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-blue-500 rounded-full"></div>

        {/* Right */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-blue-500 rounded-full"></div>

      </div>

    </div>
  );
};

export default Loader;