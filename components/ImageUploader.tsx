import React, { useCallback, useRef } from 'react';
import { Upload, ImageIcon, Camera } from 'lucide-react';
import { ImageFile } from '../types';
import { fileToBase64 } from '../utils/fileUtils';

interface ImageUploaderProps {
  onImageSelected: (image: ImageFile) => void;
  isLoading: boolean;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageSelected, isLoading }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    await processFile(file);
    // Reset input so same file can be selected again if needed
    event.target.value = '';
  };

  const processFile = async (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Please upload a valid image file');
      return;
    }

    try {
      const base64 = await fileToBase64(file);
      const previewUrl = URL.createObjectURL(file);
      onImageSelected({ file, previewUrl, base64 });
    } catch (error) {
      console.error('Error processing file', error);
      alert('Error reading file');
    }
  };

  const handleDrop = useCallback(
    async (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      e.stopPropagation();
      if (isLoading) return;

      const file = e.dataTransfer.files?.[0];
      if (file) {
        await processFile(file);
      }
    },
    [isLoading]
  );

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  return (
    <div className="w-full max-w-xl mx-auto">
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onClick={() => !isLoading && fileInputRef.current?.click()}
        className={`
          relative border-2 border-dashed rounded-3xl p-8 sm:p-12
          transition-all duration-300 ease-in-out cursor-pointer group
          flex flex-col items-center justify-center gap-4
          ${
            isLoading
              ? 'border-slate-700 bg-slate-800/50 opacity-50 cursor-not-allowed'
              : 'border-slate-600 bg-slate-800/30 hover:border-indigo-400 hover:bg-slate-800/80 hover:shadow-xl hover:shadow-indigo-500/10'
          }
        `}
      >
        <input
          type="file"
          ref={fileInputRef}
          className="hidden"
          accept="image/*"
          onChange={handleFileChange}
          disabled={isLoading}
        />

        <div className="relative">
          <div className="absolute inset-0 bg-indigo-500 blur-xl opacity-20 group-hover:opacity-40 transition-opacity rounded-full"></div>
          <div className="relative bg-slate-700 p-4 rounded-full group-hover:scale-110 transition-transform duration-300">
            <Upload className="w-8 h-8 text-indigo-300" />
          </div>
        </div>

        <div className="text-center space-y-2">
          <h3 className="text-lg font-semibold text-slate-200 group-hover:text-white transition-colors">
            Click to upload or drag & drop
          </h3>
          <p className="text-slate-400 text-sm">
            Supports JPG, PNG, WEBP
          </p>
        </div>
      </div>

      <div className="mt-6 flex justify-center w-full">
         <button
            onClick={(e) => {
                e.stopPropagation();
                fileInputRef.current?.click();
            }}
            disabled={isLoading}
            className="flex items-center gap-2 px-6 py-3 bg-slate-800 hover:bg-slate-700 text-indigo-300 rounded-full font-medium transition-colors border border-slate-700 hover:border-slate-600"
         >
            <Camera className="w-5 h-5" />
            <span>Use Camera</span>
         </button>
      </div>
    </div>
  );
};

export default ImageUploader;