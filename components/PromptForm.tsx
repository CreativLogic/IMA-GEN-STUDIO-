
import React, { useState, useEffect } from 'react';

interface PromptFormProps {
  initialPrompt: string;
  initialNumImages: 1 | 3;
  loading: boolean;
  onSubmit: (prompt: string, numImages: 1 | 3) => void;
  onSave: () => void;
  onLoad: () => void;
}

const PromptForm: React.FC<PromptFormProps> = ({ initialPrompt, initialNumImages, loading, onSubmit, onSave, onLoad }) => {
  const [prompt, setPrompt] = useState(initialPrompt);
  const [numImages, setNumImages] = useState<1 | 3>(initialNumImages);

  useEffect(() => {
    setPrompt(initialPrompt);
  }, [initialPrompt]);
  
  useEffect(() => {
    setNumImages(initialNumImages);
  }, [initialNumImages]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit(prompt, numImages);
  };

  return (
    <div className="bg-gray-800/50 rounded-lg p-6 backdrop-blur-sm border border-gray-700">
      <form onSubmit={handleSubmit}>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g., A vibrant synthwave cityscape with a retro sports car"
          rows={4}
          className="w-full bg-gray-900 border border-gray-600 rounded-md p-3 text-lg text-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow duration-200 placeholder-gray-500"
        />
        <div className="mt-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-6 text-gray-300">
            <span className="font-medium">Number of images:</span>
            <div className="flex items-center gap-4">
              <label htmlFor="oneImage" className="flex items-center gap-2 cursor-pointer p-2 rounded-md hover:bg-gray-700 transition-colors">
                <input type="radio" id="oneImage" name="numImages" value={1} checked={numImages === 1} onChange={() => setNumImages(1)} className="form-radio h-5 w-5 text-indigo-500 bg-gray-700 border-gray-600 focus:ring-indigo-500" />
                <span>One</span>
              </label>
              <label htmlFor="threeImages" className="flex items-center gap-2 cursor-pointer p-2 rounded-md hover:bg-gray-700 transition-colors">
                <input type="radio" id="threeImages" name="numImages" value={3} checked={numImages === 3} onChange={() => setNumImages(3)} className="form-radio h-5 w-5 text-indigo-500 bg-gray-700 border-gray-600 focus:ring-indigo-500" />
                <span>Three</span>
              </label>
            </div>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <button type="button" onClick={onSave} className="px-4 py-2 text-sm font-semibold bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors disabled:opacity-50">
              Save Session
            </button>
            <button type="button" onClick={() => onLoad()} className="px-4 py-2 text-sm font-semibold bg-sky-600 text-white rounded-md hover:bg-sky-700 transition-colors disabled:opacity-50">
              Load Session
            </button>
            <button type="submit" disabled={loading} className="px-6 py-2 font-semibold bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors disabled:bg-indigo-800 disabled:cursor-not-allowed flex items-center justify-center">
              {loading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Generating...
                </>
              ) : 'Generate Images'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default PromptForm;
