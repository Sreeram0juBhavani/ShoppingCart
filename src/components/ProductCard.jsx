import { useNavigate, Link } from 'react-router'
export const ProductCard = ({ image, title, price, id }) => {
    const navigate = useNavigate();
    const handleAddToCart = () => {
        // Implementation for adding to cart
        navigate('/cart');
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