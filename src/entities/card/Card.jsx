import image1 from './images/image1.png'
import './Card.sass';


export const Card = ({ image = image1,
    type = 'New',
    title = 'ADIDAS 4DFWD X PARLEY RUNNING SHOES',
    price = '125' }) => {
    return (
        <div className="card">
            <div className="card__image">
                <span className="card__image-type">{type}</span>
                <img className="card__image-img" src={image} alt="image" />
            </div>
            <h2 className="card-title">{title}</h2>
            <button className="card-btn">View Product - <strong className='card-price'>${price}</strong></button>
        </div>
    )
}
