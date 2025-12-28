import React from "react";

const Spinner: React.FC = () => {
  return (
    <div className="w-full flex items-center justify-center h-[60vh]">
      <div className="inline-block w-8 h-8 border-4 border-t-4 border-gray-200 rounded-full border-t-blue-500 animate-spin"></div>
    </div>
  );
};

export default Spinner;
