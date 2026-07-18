import React from 'react';
// Pense à installer react-icons si tu ne l'as pas : npm install react-icons
import { FaInstagram, FaWhatsapp, FaFacebookF, FaTiktok } from 'react-icons/fa';

export const Footer = () => {
  return (
    <footer className="bg-[#FCD36A] text-black w-full py-10 px-6 sm:px-12 md:px-20">
      {/* 
        Conteneur principal :
        flex-col = aligné verticalement sur mobile
        md:flex-row = passe en ligne sur grand écran
        md:justify-between = espace équitablement les 3 blocs sur PC
        space-y-8 = ajoute de l'espace entre les blocs sur mobile uniquement
      */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:justify-between items-start space-y-8 md:space-y-0 md:gap-12">
        
        {/* --- BLOC 1 : NOS RÉSEAUX --- */}
        <div className="flex flex-col items-start space-y-4">
          <h3 className="text-xl font-bold tracking-wide">Nos Réseaux</h3>
          <div className="flex items-center space-x-4 text-white text-3xl">
            {/* Remplacer les '#' par tes vrais liens */}
            <a href="#" className="hover:opacity-80 transition-opacity"><FaInstagram /></a>
            <a href="#" className="hover:opacity-80 transition-opacity"><FaWhatsapp /></a>
            <a href="#" className="hover:opacity-80 transition-opacity"><FaFacebookF /></a>
            <a href="#" className="hover:opacity-80 transition-opacity"><FaTiktok /></a>
          </div>
        </div>

        {/* --- BLOC 2 : MENUS --- */}
        <div className="flex flex-col space-y-3">
          <h3 className="text-xl font-bold tracking-wide">Menus</h3>
          <ul className="flex flex-col space-y-2 text-white font-medium text-lg">
            <li><a href="#" className="hover:underline">Accueil</a></li>
            <li><a href="#" className="hover:underline">A propos</a></li>
            <li><a href="#" className="hover:underline">Services</a></li>
            <li><a href="#" className="hover:underline">Galerie</a></li>
          </ul>
        </div>

        {/* --- BLOC 3 : LIENS & BOUTONS --- */}
        <div className="flex flex-col items-start space-y-4 w-full sm:w-auto">
          <h3 className="text-xl font-bold tracking-wide">Liens</h3>
          <div className="flex flex-col space-y-3 items-start">
            
            {/* Bouton Vert WhatsApp "Discutez" */}
            <a 
              href="#" 
              className="flex items-center justify-center space-x-2 bg-[#19DD3A] text-white font-bold px-5 py-2.5 rounded-xl text-lg shadow-sm hover:bg-[#15c032] transition-colors w-full sm:w-auto"
            >
              <span>Discutez</span>
              <FaWhatsapp className="text-2xl" />
            </a>

            {/* Bouton Marron "Envoyez nous un message" */}
            <button 
              className="bg-[#785947] text-white font-semibold px-5 py-3 rounded-xl text-md shadow-sm hover:bg-[#634839] transition-colors w-full sm:w-auto whitespace-nowrap"
            >
              Envoyez nous un message
            </button>
            
          </div>
        </div>

      </div>
    </footer>
  );
};