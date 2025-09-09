
import React, { useState } from 'react';
import type { EditingImageState } from '../types';

interface EditModalProps {
  editingImage: EditingImageState;
  onClose: () => void;
  onSubmit: (editPrompt: string) => Promise<string | null>;
}

const EditModal: React.FC<EditModalProps> = ({ editingImage, onClose, onSubmit }) => {
  const [editPrompt, setEditPrompt] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [editError, setEditError] = useState('');

  const handleEditSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!editPrompt) {
      setEditError('Please describe the changes you want to make.');
      return;
    }
    setIsEditing(true);
    setEditError('');

    try {
      await onSubmit(editPrompt);
    } catch (e: any) {
      setEditError(e.message || 'An error occurred while editing the image.');
    } finally {
      setIsEditing(false);
    }
  };

  return (
    <div 
        className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
        onClick={onClose}
    >
      <div 
        className="bg-gray-800 rounded-lg shadow-xl p-6 w-full max-w-lg relative border border-gray-700 animate-fade-in"
        onClick={e => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-3 right-3 text-gray-400 hover:text-white transition-colors text-2xl">&times;</button>
        <h3 className="text-2xl font-bold mb-4 text-gray-100">Edit Image</h3>
        <div className="flex justify-center mb-4">
            <img src={editingImage.src} alt="Editing preview" className="max-w-full max-h-64 rounded-md object-contain" />
        </div>
        <form onSubmit={handleEditSubmit}>
          <textarea
            value={editPrompt}
            onChange={(e) => setEditPrompt(e.target.value)}
            placeholder="e.g., Change the car to blue, add sunglasses on the driver."
            rows={3}
            className="w-full bg-gray-900 border border-gray-600 rounded-md p-3 text-gray-200 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-shadow duration-200 placeholder-gray-500"
          />
          <button type="submit" disabled={isEditing} className="mt-4 w-full px-6 py-3 font-semibold bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors disabled:bg-purple-800 disabled:cursor-not-allowed flex items-center justify-center">
            {isEditing ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Applying Edits...
              </>
            ) : 'Generate Edit'}
          </button>
        </form>
        {editError && <p className="mt-3 text-center text-red-400">Error: {editError}</p>}
      </div>
    </div>
  );
};

export default EditModal;
