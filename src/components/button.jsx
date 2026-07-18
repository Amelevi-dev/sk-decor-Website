export const Button =({text, variante, onClick})=>{
    const variantes = {
        primary : "bg-(--couleur-abricot) text-white px-3 py-2 text-sm rounded-xl shadow-md hover:bg-white hover:text-(--couleur-abricot) hovver:border hover:border-(--couleur-abricot) transition duration-300",
        secondary : "bg-(--couleur-brun) text-white text-md px-3 py-1.5 rounded-xl shadow-md hover:bg-transparent hover:text-(--couleur-brun) hover:border hover:border-(--couleur-brun) transition duration-300",
        third : "bg-(--couleur-jaune-miel) text-white text-md px-3 py-1.5 rounded-xl shadow-md hover:bg-transparent hover:text-(--couleur-jaune-miel) hover:border hover:border-(--couleur-jaune-miel) transition duration-300"

    }
    return(
        <button className={`${variantes[variante]}`} onClick={onClick}>
            {text}
        </button>
    )
}