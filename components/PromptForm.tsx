import React, { useRef } from 'react';
import type { OutputType, AspectRatio, ReferenceImage } from '../types';

interface PromptFormProps {
  prompt: string;
  setPrompt: (prompt: string) => void;
  referenceImage: ReferenceImage | null;
  setReferenceImage: (image: ReferenceImage | null) => void;
  outputType: OutputType;
  setOutputType: (type: OutputType) => void;
  numImages: 1 | 3;
  setNumImages: (num: 1 | 3) => void;
  aspectRatio: AspectRatio;
  setAspectRatio: (ratio: AspectRatio) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

const AspectRatioButton: React.FC<{ value: AspectRatio; current: AspectRatio; onClick: (value: AspectRatio) => void; children: React.ReactNode; }> = ({ value, current, onClick, children }) => (
    <button type="button" onClick={() => onClick(value)} className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${current === value ? 'bg-purple-600 text-white' : 'bg-gray-700 hover:bg-gray-600'}`}>
        {children}
    </button>
);

const PromptForm: React.FC<PromptFormProps> = ({
  prompt, setPrompt, referenceImage, setReferenceImage,
  outputType, setOutputType, numImages, setNumImages,
  aspectRatio, setAspectRatio, onSubmit, isLoading
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && (file.type === 'image/jpeg' || file.type === 'image/png')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = (reader.result as string).split(',')[1];
        setReferenceImage({
          src: reader.result as string,
          base64Data: base64String,
          mimeType: file.type,
        });
        setNumImages(1); // Force single image when using a reference
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isLoading) onSubmit();
  };

  const isImageMode = outputType === 'image';

  return (
    <form onSubmit={handleSubmit} className="mb-8 space-y-6">
      {/* Main Prompt and Submit */}
      <div className="flex flex-col sm:flex-row gap-4 items-start">
        {/* Reference Image Upload */}
        <div className="flex-shrink-0">
          <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/jpeg, image/png" className="hidden" />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={isLoading}
            className="w-24 h-24 bg-gray-800 border-2 border-dashed border-gray-600 rounded-lg flex items-center justify-center text-gray-400 hover:border-purple-500 hover:text-purple-400 transition-colors disabled:cursor-not-allowed disabled:opacity-50"
            aria-label="Upload reference image"
          >
            {referenceImage ? (
              <div className="relative w-full h-full">
                <img src={referenceImage.src} alt="Reference" className="w-full h-full object-cover rounded-md" />
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); setReferenceImage(null); }}
                  className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center font-bold text-sm"
                  aria-label="Remove reference image"
                >&times;</button>
              </div>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
            )}
          </button>
        </div>

        {/* Text Area and Generate Button */}
        <div className="flex-grow w-full">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder={referenceImage ? "Describe the changes to make to your image..." : "A futuristic cityscape at sunset, neon signs..."}
              rows={3}
              className="w-full bg-gray-800 border border-gray-600 rounded-md p-4 text-lg text-gray-200 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-shadow duration-200 placeholder-gray-500"
              disabled={isLoading}
            />
        </div>
         <button
          type="submit"
          disabled={isLoading || !prompt.trim()}
          className="w-full sm:w-auto px-8 py-4 h-full font-semibold bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors disabled:bg-purple-800 disabled:text-gray-400 disabled:cursor-not-allowed flex items-center justify-center text-lg"
        >
          {isLoading ? (
             <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Generating...
              </>
          ) : 'Generate'}
        </button>
      </div>

      {/* Options */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-gray-800/50 p-4 rounded-lg">
          {/* Output Type */}
          <div className="flex items-center gap-2 p-1 bg-gray-700 rounded-lg">
              <button type="button" onClick={() => setOutputType('image')} className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors ${isImageMode ? 'bg-purple-600' : 'hover:bg-gray-600'}`}>Image</button>
              <button type="button" onClick={() => setOutputType('video')} className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors ${!isImageMode ? 'bg-purple-600' : 'hover:bg-gray-600'}`}>Video</button>
          </div>

          {/* Image-Specific Options */}
          {isImageMode && (
            <div className="flex flex-col sm:flex-row items-center gap-4">
              {/* Number of Images */}
              <div className={`flex items-center gap-2 p-1 bg-gray-700 rounded-lg ${referenceImage ? 'opacity-50' : ''}`}>
                  <button type="button" onClick={() => !referenceImage && setNumImages(1)} disabled={!!referenceImage} className={`px-4 py-2 text-sm rounded-md transition-colors ${numImages === 1 ? 'bg-purple-600' : 'hover:bg-gray-600'}`}>One</button>
                  <button type="button" onClick={() => !referenceImage && setNumImages(3)} disabled={!!referenceImage} className={`px-4 py-2 text-sm rounded-md transition-colors ${numImages === 3 ? 'bg-purple-600' : 'hover:bg-gray-600'}`}>Three</button>
              </div>
              {/* Aspect Ratio */}
              <div className="flex items-center gap-2">
                  <AspectRatioButton value="1:1" current={aspectRatio} onClick={setAspectRatio}>1:1</AspectRatioButton>
                  <AspectRatioButton value="16:9" current={aspectRatio} onClick={setAspectRatio}>16:9</AspectRatioButton>
                  <AspectRatioButton value="9:16" current={aspectRatio} onClick={setAspectRatio}>9:16</AspectRatioButton>
                  <AspectRatioButton value="4:3" current={aspectRatio} onClick={setAspectRatio}>4:3</AspectRatioButton>
                  <AspectRatioButton value="3:4" current={aspectRatio} onClick={setAspectRatio}>3:4</AspectRatioButton>
              </div>
            </div>
          )}
      </div>
    </form>
  );
};

export default PromptForm;
