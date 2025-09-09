// FIX: Implemented the main App component, replacing placeholder content.
import React, { useState } from 'react';
import Header from './components/Header';
import PromptForm from './components/PromptForm';
import ImageGrid from './components/ImageGrid';
import HistoryGrid from './components/HistoryGrid';
import EditModal from './components/EditModal';
import Spinner from './components/Spinner';
import Toast from './components/Toast';
import { generateImage, editImage } from './services/geminiService';
import type { EditingImageState } from './types';

const App: React.FC = () => {
  const [images, setImages] = useState<{ src: string; base64Data: string; mimeType: string; }[]>([]);
  const [historyImages, setHistoryImages] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [editingImage, setEditingImage] = useState<EditingImageState | null>(null);
  const [toastMessage, setToastMessage] = useState('');

  const handleGenerate = async (prompt: string) => {
    setIsLoading(true);
    setError('');
    setImages([]);
    try {
      const base64Results = await generateImage(prompt);
      const generatedImages = base64Results.map(base64Data => ({
        src: `data:image/png;base64,${base64Data}`,
        base64Data: base64Data,
        mimeType: 'image/png',
      }));
      setImages(generatedImages);
    } catch (e: any) {
      setError(e.message || 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleImageClick = (image: EditingImageState) => {
    setEditingImage(image);
  };
  
  const handleEditSubmit = async (editPrompt: string): Promise<string | null> => {
    if (!editingImage) return null;

    try {
        const newBase64 = await editImage(editingImage.base64Data, editingImage.mimeType, editPrompt);
        if (newBase64) {
            const newImageSrc = `data:image/png;base64,${newBase64}`;
            
            // Move old image to history
            setHistoryImages(prev => [editingImage.src, ...prev].slice(0, 12)); // Keep history to a reasonable size

            // Replace current image with the edited one
            setImages([{
                src: newImageSrc,
                base64Data: newBase64,
                mimeType: 'image/png'
            }]);

            setEditingImage(null); // Close modal on success
            setToastMessage('Image edited successfully!');
            return newImageSrc;
        }
        return null;
    } catch (e: any) {
        // The modal will display its own error from the thrown exception.
        throw e; // Re-throw to be caught by the modal's internal state
    }
  };


  return (
    <div className="bg-gray-900 text-white min-h-screen font-sans">
      <main className="container mx-auto px-4 py-8 sm:py-12 max-w-7xl">
        <Header />
        <div className="max-w-3xl mx-auto">
          <PromptForm onSubmit={handleGenerate} isLoading={isLoading} />
        </div>

        {isLoading && <Spinner />}

        {error && <p className="mt-4 text-center text-red-400 font-semibold">Error: {error}</p>}

        <ImageGrid images={images} onImageClick={handleImageClick} />
        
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
