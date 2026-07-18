import { FaWhatsapp } from "react-icons/fa"

export const CarteServices = ({image, texth3, textp, textPrix, textButton})=>{
    return(
        <div className=" flex flex-col h-[370px] w-[315px] justify-center px-2 py-3.5 items-center gap-3 border-2 border-[#7C5C48] rounded-xl ">
            <img src={image} className="h-[160px] object-cover w-[255px] rounded-xl  " alt="" />
            <h3 className="text-xl font-[Caladea] text-[#7C5C48] font-semibold ">{texth3}</h3>
            <p className="tracking-tight text-xs">{textp}</p>
            <div className="b_p flex justify-evenly w-full justify-center items-center gap-2.5 ">
                <h2 className="text-xl font-[Caladea] text-[#7C5C48] font-semibold ">{textPrix} CFA</h2>
                <button className="flex justify-center items-center bg-green-500 text-white font-semibold px-3 py-2 rounded-xl gap-2 ">
                    {textButton}
                    <FaWhatsapp size={25} color="white" />
                </button>
            </div>
        </div>
    )
}