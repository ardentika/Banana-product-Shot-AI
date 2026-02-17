
import React, { useRef } from 'react';

interface ImageUploadProps {
  label: string;
  image: string | null;
  onUpload: (base64: string) => void;
  className?: string;
}

export const ImageUpload: React.FC<ImageUploadProps> = ({ label, image, onUpload, className = "" }) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onUpload(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className={`space-y-2 ${className}`}>
      <label className="block text-sm font-semibold text-gray-700">{label}</label>
      <div 
        onClick={() => inputRef.current?.click()}
        className={`
          relative border-2 border-dashed rounded-xl cursor-pointer overflow-hidden transition-all
          ${image ? 'border-indigo-500' : 'border-gray-300 hover:border-gray-400'}
          aspect-square flex items-center justify-center bg-gray-50
        `}
      >
        {image ? (
          <img src={image} alt="Upload preview" className="w-full h-full object-cover" />
        ) : (
          <div className="text-center p-4">
            <svg className="mx-auto h-8 w-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            <span className="mt-2 block text-xs font-medium text-gray-500">Click to upload</span>
          </div>
        )}
        <input 
          ref={inputRef}
          type="file" 
          accept="image/*" 
          className="hidden" 
          onChange={handleChange} 
        />
      </div>
    </div>
  );
};
