
import React, { useState, useEffect, useCallback } from 'react';
import type { EditingImageState, SessionData } from './types';
import { generateImages, editImage } from './services/geminiService';

import Header from './components/Header';
import PromptForm from './components/PromptForm';
import ImageGrid from './components/ImageGrid';
import EditModal from './components/EditModal';
import HistoryGrid from './components/HistoryGrid';
import Toast from './components/Toast';

function App() {
  const [prompt, setPrompt] = useState<string>('');
  const [images, setImages] = useState<string[]>([]);
  const [historyImages, setHistoryImages] = useState<string[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [numImages, setNumImages] = useState<1 | 3>(1);
  
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editingImage, setEditingImage] = useState<EditingImageState | null>(null);
  
  const [toastMessage, setToastMessage] = useState<string>('');

  useEffect(() => {
    // Auto-load session on initial mount
    handleLoadSession(true);
  }, []);
  
  const handleSubmit = async (currentPrompt: string, currentNumImages: 1 | 3) => {
    if (!currentPrompt) {
      setError('Please enter a prompt.');
      return;
    }
    setLoading(true);
    setError('');
    setImages([]);

    try {
      const imageDataUrls = await generateImages(currentPrompt, currentNumImages);
      setImages(imageDataUrls);
      setHistoryImages(prevHistory => [...imageDataUrls, ...prevHistory]);
    } catch (e: any) {
      setError(e.message || 'An error occurred while generating the images.');
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleImageClick = (imgSrc: string, index: number) => {
    setEditingImage({ src: imgSrc, index });
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingImage(null);
  };

  const handleEditSubmit = async (editPrompt: string) => {
    if (!editingImage) return null;
    try {
      const newImageSrc = await editImage(editingImage.src, editPrompt);
      
      const updatedImages = [...images];
      updatedImages[editingImage.index] = newImageSrc;
      setImages(updatedImages);

      setHistoryImages(prevHistory => {
          const updatedHistory = [...prevHistory];
          const historyIndex = updatedHistory.findIndex(img => img === editingImage.src);
          if (historyIndex > -1) {
              updatedHistory[historyIndex] = newImageSrc;
          }
          return updatedHistory;
      });

      handleCloseModal();
      return newImageSrc;
    } catch (e: any) {
      console.error(e);
      throw e; // re-throw to be caught in the modal
    }
  };
  
  const showToast = (message: string) => {
      setToastMessage(message);
      setTimeout(() => setToastMessage(''), 3000);
  };

  const handleSaveSession = useCallback(() => {
    try {
      const sessionData: SessionData = { prompt, numImages, images, historyImages };
      localStorage.setItem('ima-gen-session', JSON.stringify(sessionData));
      showToast('Session saved successfully!');
    } catch (error) {
      console.error('Failed to save session:', error);
      showToast('Error: Failed to save session.');
    }
  }, [prompt, numImages, images, historyImages]);


  const handleLoadSession = useCallback((isInitialLoad = false) => {
    try {
      const savedSession = localStorage.getItem('ima-gen-session');
      if (savedSession) {
        const sessionData: SessionData = JSON.parse(savedSession);
        setPrompt(sessionData.prompt || '');
        setNumImages(sessionData.numImages || 1);
        setImages(sessionData.images || []);
        setHistoryImages(sessionData.historyImages || []);
        if(!isInitialLoad) showToast('Session loaded successfully!');
        setError('');
      } else {
        if(!isInitialLoad) showToast('No saved session found.');
      }
    } catch (error) {
      console.error('Failed to load session:', error);
      if(!isInitialLoad) showToast('Error: Failed to load session.');
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-4 sm:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto">
        <Header />
        <main>
          <PromptForm
            initialPrompt={prompt}
            initialNumImages={numImages}
            loading={loading}
            onSubmit={handleSubmit}
            onSave={handleSaveSession}
            onLoad={handleLoadSession}
          />
          
          {error && <div className="mt-4 bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg text-center"><p>Error: {error}</p></div>}
          
          <ImageGrid images={images} onImageClick={handleImageClick} loading={loading} />
          
          <HistoryGrid historyImages={historyImages} />
        </main>
      </div>
      
      {isModalOpen && editingImage && (
        <EditModal
          editingImage={editingImage}
          onClose={handleCloseModal}
          onSubmit={handleEditSubmit}
        />
      )}
      
      {toastMessage && <Toast message={toastMessage} />}
    </div>
  );
}

export default App;
