export const DigimonCard = ({image, name}) => {
    return(
        <div>
            <img src= {image} alt={name} width="150"/>

            <h2>{name}</h2>

        </div>
    )
}


