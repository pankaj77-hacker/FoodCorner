function Card({restaurantName, img, h})
{
    return(
        <div className="card">
            <img className="img" src={img} alt="" />
            <h1>{restaurantName} </h1>
            
            <p>4.1 45-50min</p>
            <p>{h}</p>
        </div>
        

    )

}
export default Card;