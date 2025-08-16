
import React from 'react';

interface ImageDisplayProps {
  src: string;
  prompt: string;
}

const ImageDisplay: React.FC<ImageDisplayProps> = ({ src, prompt }) => {
  const downloadImage = () => {
    const link = document.createElement('a');
    link.href = src;
    
    const sanitizedPrompt = prompt.substring(0, 30).replace(/[^a-z0-9]/gi, '_').toLowerCase();
    link.download = `art_by_imagen_${sanitizedPrompt || 'generated'}.jpg`;
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full flex flex-col items-center space-y-4 animate-[fadeIn_0.5s_ease-in-out]">
      <img
        src={src}
        alt="AI generated art"
        className="max-w-full max-h-[512px] object-contain rounded-lg shadow-2xl shadow-black/50"
      />
      <button
        onClick={downloadImage}
        className="inline-flex items-center px-4 py-2 border border-slate-600 text-sm font-medium rounded-md text-slate-300 bg-slate-700 hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-indigo-500 transition-colors"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
        </svg>
        Download
      </button>
    </div>
  );
};

export default ImageDisplay;
