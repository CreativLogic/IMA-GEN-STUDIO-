import React from 'react';

interface SpinnerProps {
    message?: string;
}

const Spinner: React.FC<SpinnerProps> = ({ message }) => {
  return (
    <div className="flex flex-col justify-center items-center my-8 gap-4">
      <div className="w-16 h-16 border-4 border-indigo-400 border-t-transparent rounded-full animate-spin"></div>
      {message && <p className="text-lg text-gray-300 font-medium text-center max-w-md">{message}</p>}
    </div>
  );
};

export default Spinner;
