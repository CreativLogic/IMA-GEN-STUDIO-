// FIX: Implemented the main App component, replacing placeholder content.
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import PromptForm from './components/PromptForm';
import ImageGrid from './components/ImageGrid';
import VideoGrid from './components/VideoGrid';
import HistoryGrid from './components/HistoryGrid';
import EditModal from './components/EditModal';
import Spinner from './components/Spinner';
import Toast from './components/Toast';
import { generateImage, editImage, generateVariations, generateVideo } from './services/geminiService';
import type { EditingImageState, OutputType, AspectRatio, ReferenceImage } from './types';

const App: React.FC = () => {
  // Core State
  const [images, setImages] = useState<EditingImageState[]>([]);
  const [videos, setVideos] = useState<string[]>([]);
  const [historyImages, setHistoryImages] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('');
  const [error, setError] = useState('');
  const [toastMessage, setToastMessage] = useState('');
  
  // Modal State
  const [editingImage, setEditingImage] = useState<EditingImageState | null>(null);

  // Form State
  const [prompt, setPrompt] = useState('');
  const [referenceImage, setReferenceImage] = useState<ReferenceImage | null>(null);
  const [outputType, setOutputType] = useState<OutputType>('image');
  const [numImages, setNumImages] = useState<1 | 3>(1);
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('1:1');

  // Effect to clear toast messages
  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => setToastMessage(''), 3000);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  const clearResults = () => {
    setImages([]);
    setVideos([]);
    setError('');
  };

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError("Please enter a prompt.");
      return;
    }
    
    clearResults();
    setIsLoading(true);

    try {
      if (outputType === 'video') {
        setLoadingMessage('Generating video... This can take a few minutes. Please wait.');
        const videoBlobUrl = await generateVideo(prompt, referenceImage);
        setVideos([videoBlobUrl]);
        setToastMessage('Video generated successfully!');
      } else {
        // Image Generation Flow
        setLoadingMessage('Generating images...');
        let base64Results: string[];
        if (referenceImage) {
          // Editing an uploaded image
          const result = await editImage(referenceImage.base64Data, referenceImage.mimeType, prompt);
          base64Results = result ? [result] : [];
        } else {
          // Generating a new image from text
          base64Results = await generateImage(prompt, numImages, aspectRatio);
        }

        const generatedImages: EditingImageState[] = base64Results.map(base64Data => ({
          src: `data:image/png;base64,${base64Data}`,
          base64Data,
          mimeType: 'image/png',
        }));
        setImages(generatedImages);
        setHistoryImages(prev => [...generatedImages.map(img => img.src), ...prev].slice(0, 12));
        setToastMessage('Images generated successfully!');
      }
    } catch (e: any) {
      setError(e.message || 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
      setLoadingMessage('');
    }
  };
  
  const handleGenerateVariations = async (sourceImage: EditingImageState) => {
    clearResults();
    setIsLoading(true);
    setLoadingMessage('Generating variations...');
    try {
        const variationResults = await generateVariations(sourceImage.base64Data, sourceImage.mimeType);
        const generatedVariations: EditingImageState[] = variationResults.map(base64Data => ({
            src: `data:image/png;base64,${base64Data}`,
            base64Data,
            mimeType: 'image/png',
        }));
        setImages(generatedVariations);
        setHistoryImages(prev => [sourceImage.src, ...generatedVariations.map(img => img.src), ...prev].slice(0, 12));
        setToastMessage('Variations generated!');
    } catch (e: any) {
        setError(e.message || 'Failed to generate variations.');
    } finally {
        setIsLoading(false);
        setLoadingMessage('');
    }
  };

  const handleEditSubmit = async (editPrompt: string): Promise<string | null> => {
    if (!editingImage) return null;

    try {
      const newBase64 = await editImage(editingImage.base64Data, editingImage.mimeType, editPrompt);
      if (newBase64) {
        const newImageSrc = `data:image/png;base64,${newBase64}`;
        setHistoryImages(prev => [editingImage.src, ...prev].slice(0, 12));
        setImages([{ src: newImageSrc, base64Data: newBase64, mimeType: 'image/png' }]);
        setEditingImage(null);
        setToastMessage('Image edited successfully!');
        return newImageSrc;
      }
      return null;
    } catch (e: any) {
      throw e;
    }
  };

  return (
    <div className="bg-gray-900 text-white min-h-screen font-sans">
      <main className="container mx-auto px-4 py-8 sm:py-12 max-w-7xl">
        <Header />
        <div className="max-w-4xl mx-auto">
          <PromptForm
            prompt={prompt}
            setPrompt={setPrompt}
            referenceImage={referenceImage}
            setReferenceImage={setReferenceImage}
            outputType={outputType}
            setOutputType={setOutputType}
            numImages={numImages}
            setNumImages={setNumImages}
            aspectRatio={aspectRatio}
            setAspectRatio={setAspectRatio}
            onSubmit={handleGenerate}
            isLoading={isLoading}
          />
        </div>

        {isLoading && <Spinner message={loadingMessage} />}
        {error && <p className="mt-4 text-center text-red-400 font-semibold">Error: {error}</p>}

        <ImageGrid 
            images={images} 
            onImageClick={(image) => setEditingImage(image)}
            onGenerateVariations={handleGenerateVariations}
        />
        
        <VideoGrid videos={videos} />
        <HistoryGrid historyImages={historyImages} />

        {editingImage && (
          <EditModal
            editingImage={editingImage}
            onClose={() => setEditingImage(null)}
            onSubmit={handleEditSubmit}
          />
        )}
        
        <Toast message={toastMessage} />
      </main>
    </div>
  );
};

export default App;
