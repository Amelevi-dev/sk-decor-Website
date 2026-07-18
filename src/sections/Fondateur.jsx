import React from "react";
import fondateur from '../assets/images/salif.jpeg'
export const FondateurSection = ()=>{

    return(
        <div className="flex flex-col md:flex md:flex-row justify-evenly md:justify-center items-center md:items-center h-screen w-full ">
            <div className="flex flex-col md:flex justify-evenly md:justify-center items-start md:items-center gap-5 md:w-[50%] md:h-full ">
                <h1 className="text-3xl md:text-7xl font-[Caladea] ml-3.5 md:mb-4 text-[#7C5C48] md:text-left ">Fondateur</h1>
                <p className="text-justify ml-3.5 w-[90%] md:w-[77%] ">
                    SKS Decor est une entreprise spécialisée dans la décoration événementielle
                    et intérieure au Mali. Notre mission est de créer des décorations modernes, 
                    élégantes et personnalisées afin de rendre chaque évènement unique et mémorable.
                    Grâce à notre créativité et à l’intégration de la technologie dans nos services, 
                    nous proposons à nos clients une expérience innovante et professionnelle adaptée à 
                    leurs besoins et à leur budget.
                </p>
            </div>
            {/* --- DEBUT DU BLOC DESIGN MASONRY/PROFIL --- */}
<div className="flex justify-center items-center py-8 px-4 md:w-[50%] ">
  {/* Conteneur principal responsive (aspect-ratio pour garder les proportions) */}
  <div className="relative w-full max-w-[340px] aspect-[17/25] flex justify-center items-center">
    
    {/* Disque inférieur gauche (couleur sable) */}
    <div className="absolute left-[-6%] bottom-[10%] w-[50%] aspect-square rounded-full bg-[#D6A180] z-0"></div>

    {/* Disque inférieur droit (couleur pêche/rose) */}
    <div className="absolute right-[-12%] bottom-[-4%] w-[53%] aspect-square rounded-full bg-[#FCC6A0] z-0"></div>

    {/* Forme centrale (ovale marron) */}
    <div className="absolute inset-0 rounded-[50%/35%] bg-[#6F4E37] z-10 overflow-hidden flex justify-center items-center shadow-lg">
      
      {/* L'image de ton choix (remplace le chemin par ta variable d'image locale, ex: image1) */}
      <img 
        src={fondateur} 
        alt="Design profil" 
        className="h-full w-full object-cover object-center"
        loading="lazy"
      />
    </div>
  </div>
</div>
{/* --- FIN DU BLOC DESIGN --- */}
        </div>
    )
}