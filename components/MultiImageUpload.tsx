
import React, { useRef } from 'react';

interface MultiImageUploadProps {
  label: string;
  images: string[];
  onUpload: (base64: string) => void;
  onRemove: (index: number) => void;
  maxImages?: number;
}

export const MultiImageUpload: React.FC<MultiImageUploadProps> = ({ 
  label, 
  images, 
  onUpload, 
  onRemove,
  maxImages = 4 
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onUpload(reader.result as string);
      };
      reader.readAsDataURL(file);
      // Reset input value to allow same file upload if needed (though unlikely)
      e.target.value = '';
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex justify-between items-center">
        <label className="block text-sm font-semibold text-gray-700">{label}</label>
        <span className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">
          {images.length} / {maxImages}
        </span>
      </div>
      
      <div className="grid grid-cols-2 gap-2">
        {images.map((img, idx) => (
          <div key={idx} className="relative aspect-square rounded-xl overflow-hidden border border-gray-200 group bg-gray-50">
            <img src={img} alt={`Product view ${idx + 1}`} className="w-full h-full object-cover" />
            <button 
              onClick={() => onRemove(idx)}
              className="absolute top-1 right-1 bg-white/90 text-red-500 p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-sm border border-gray-100"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        ))}
        
        {images.length < maxImages && (
          <div 
            onClick={() => inputRef.current?.click()}
            className="aspect-square border-2 border-dashed border-gray-200 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-indigo-400 hover:bg-indigo-50/30 transition-all text-gray-400"
          >
            <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
            </svg>
            <span className="text-[10px] font-bold uppercase tracking-tight">Add Angle</span>
          </div>
        )}
      </div>
      
      <input 
        ref={inputRef}
        type="file" 
        accept="image/*" 
        className="hidden" 
        onChange={handleChange} 
      />
      
      {images.length === 0 && (
        <p className="text-[10px] text-gray-400 italic">Upload at least one image of your product. Multiple angles improve accuracy.</p>
      )}
    </div>
  );
};
