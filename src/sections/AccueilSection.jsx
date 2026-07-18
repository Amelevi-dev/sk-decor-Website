import React from "react";
import baniereImage from '../assets/images/mariage3.jpeg'
import { Button } from "../components/button";
export const AccueilSection = ()=>{

    return(
        <div className="relative h-100 md:h-screen w-full overflow-hidden ">
            <img src={baniereImage} className="w-full object-cover h-full " alt="" />

            <div className=" bg-black/50 inset-0 h-full flex-col flex justify-center items-start text-white absolute">
                <div className="content text-center h-full flex flex-col justify-center items-start gap-3 ml-5">
                   <h1 className="text-5xl md:text-8xl font-bold mb-4 text-left">SKS Decor</h1>
                   <p className="text-left md:text-xl">Créateurs de souvenirs inoubliables <br /> pour tous vos évènements</p>
                   <Button variante="primary" text="Contact" />
                </div>
            </div>
        </div>
    )
}