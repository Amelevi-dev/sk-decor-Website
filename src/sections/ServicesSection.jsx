import React from "react";
import { CarteServices } from "../components/carteService";
import imgService1 from '../assets/images/mariage4.jpeg'
import imgService2 from '../assets/images/anniv3.jpeg'
import imgService3 from '../assets/images/anniv1.jpeg'
import imgService4 from '../assets/images/ipsmart.jpeg'
import imgService5 from '../assets/images/emballage1.jpeg'
import imgService6 from '../assets/images/img13.jfif'
export const ServiceSection = ()=>{

    return(
        <div className="flex flex-col justify-center items-center p-3 gap-3.5 md:grid md:grid-cols-3 md:gap-y-3.5 md:gap-x-28 ">
            <CarteServices image={imgService1} texth3="Décoration de mariage" textp="La stratégie de prix adopté est la stratégie de PÉNÉTRATION" textPrix="100 000" textButton="Discuter"  />
            <CarteServices image={imgService2} texth3="Décoration d' anniversaire" textp="La stratégie de prix adopté est la stratégie de PÉNÉTRATION" textPrix="100 000" textButton="Discuter"  />
            <CarteServices image={imgService3} texth3="Décoration de baptême" textp="La stratégie de prix adopté est la stratégie de PÉNÉTRATION" textPrix="100 000" textButton="Discuter"  />
            <CarteServices image={imgService4} texth3="Décoration évènements professionnels" textp="La stratégie de prix adopté est la stratégie de PÉNÉTRATION" textPrix="100 000" textButton="Discuter"  />
            <CarteServices image={imgService5} texth3="Emballage cadeaux" textp="La stratégie de prix adopté est la stratégie de PÉNÉTRATION" textPrix="100 000" textButton="Discuter"  />
            <CarteServices image={imgService6} texth3="Locations de matériels" textp="La stratégie de prix adopté est la stratégie de PÉNÉTRATION" textPrix="100 000" textButton="Discuter"  />
        </div>
    )
}