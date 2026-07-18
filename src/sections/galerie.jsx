import React from 'react';
import { GalleryCard } from '../components/GalleryCard';
import image1 from '../assets/images/img15.jfif';
import image2 from '../assets/images/baniere1.jpg';
import image3 from '../assets/images/img6.jpg';
import image4 from '../assets/images/img14.jfif';
import image5 from '../assets/images/img18.jfif';
import image6 from '../assets/images/img24.jfif';
import image7 from '../assets/images/img19.jfif';
import image8 from '../assets/images/ig21.jfif';
import image9 from '../assets/images/img11.jfif';

// 1. On enlève "images" des parenthèses car le composant gère sa propre liste maintenant
export const MasonryGallery = () => {
  const mesImagesDuDossier = [
    { id: 1, url: image1, alt: "Première photo" },
    { id: 2, url: image2, alt: "Deuxième photo" },
    { id: 3, url: image3, alt: "Troisième photo" },
    { id: 4, url: image4, alt: "Quatrième photo" },
    { id: 5, url: image5, alt: "Cinquième photo" },
    { id: 6, url: image6, alt: "Sixième photo" },
    { id: 7, url: image7, alt: "Septième photo" },
    { id: 8, url: image8, alt: "Huitième photo" },
    { id: 9, url: image9, alt: "Neuvième photo" },
  ];

  // 2. On vérifie ton propre tableau
  if (mesImagesDuDossier.length === 0) {
    return (
      <p className="text-center text-gray-500 my-8">
        Aucune image à afficher pour le moment.
      </p>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* On utilise mesImagesDuDossier.map ici au lieu de images.map */}
      <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
        {mesImagesDuDossier.map((image) => (
          <GalleryCard 
            key={image.id} 
            imageUrl={image.url} 
            altText={image.alt} 
          />
        ))}
      </div>
    </div>
  );
};