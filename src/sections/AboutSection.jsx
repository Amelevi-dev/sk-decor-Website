import React from "react";
import imageAbout from '../assets/images/mariage.jpeg'
export const AboutSection = ()=>{

    return(
        <div className="flex flex-col md:flex md:flex-row justify-evenly md:justify-center items-center md:items-center h-screen md:h-[80ch] w-full ">
            <div className="flex flex-col md:flex justify-evenly md:justify-center items-start gap-5 md:w-[60%] md:h-full ">
                <h1 className="text-3xl md:text-7xl font-[Caladea] ml-3.5 md:mb-4 text-[#7C5C48] md:w-[70%] md:text-left ">Qui sommes nous ? </h1>
                <p className="text-justify ml-3.5 w-[90%] md:w-[70%] ">
                    SKS Decor est une entreprise spécialisée dans la décoration événementielle 
                    et intérieure au Mali. Notre mission est de créer des décorations modernes,
                    élégantes et personnalisées afin de rendre chaque évènement unique et mémorable.
                    Grâce à notre créativité et à l’intégration de la technologie dans nos services, nous 
                    proposons à nos clients une expérience innovante et professionnelle adaptée à leurs 
                    besoins et à leur budget.
                </p>
            </div>
            <img src={imageAbout} className=" h-112.5 md: w-82.5 rounded-xl " alt="" />
        </div>
    )
}