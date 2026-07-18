import React from 'react';

export const GalleryCard = ({ imageUrl, altText = "Image de la galerie" }) => {
  return (
    <div className="break-inside-avoid mb-4 overflow-hidden rounded-xl bg-gray-100 shadow-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-md">
      <img 
        src={imageUrl} 
        alt={altText} 
        className="w-full h-auto object-cover block"
        loading="lazy" 
      />
    </div>
  );
};