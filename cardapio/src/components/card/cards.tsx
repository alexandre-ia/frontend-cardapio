interface CradProps{
    price: number,
    title: String,
    image: String
}

export function Crad({price, image, title} :CradProps){
    return(
       <div className="card">
        <img src="" alt="" />
        <h2></h2>
        <p><b>Valor:</b></p>
       </div> 
    )
}