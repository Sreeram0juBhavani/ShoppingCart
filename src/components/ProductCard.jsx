import { useNavigate, Link } from 'react-router'
import { useContext } from 'react'
import { cartContext } from '../Context/CartContext'
export const ProductCard = ({ image, title, price, id }) => {
    const { cartItems, setCartItems } = useContext(cartContext);
    // console.log(cartItems);
    const navigate = useNavigate();
    const handleAddToCart = () => {
        setCartItems((cartItems) => {
            const existingItem = cartItems.find(
                (item) => item.id === id
            )
            if (existingItem) {

                return cartItems.map((item) => {
                    return item.id === id ? { ...item, quantity: item.quantity + 1 } : item
                })


            }
            return [...cartItems, {
                id,
                image,
                title,
                price,
                quantity: 1
            }]
        })

    }
    return (
        <div className="card h-100 p-3 bg-light">
            <Link to={`/products/${id}`} className="text-decoration-none text-dark">
                <img
                    src={image}
                    alt={title}
                    className="card-img-top object-fit-contain"
                    style={{ height: "180px" }}
                />

                <div className="card-body d-flex flex-column">
                    <h6 className="card-title">{title}</h6>
                    <p className="card-text mt-auto">${price}</p>
                </div>
            </Link>
            <button className="btn btn-primary" onClick={handleAddToCart}>
                Add to Cart
            </button>
        </div>
    )
}