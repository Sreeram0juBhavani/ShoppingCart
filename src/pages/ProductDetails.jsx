import { useParams } from 'react-router'
import { useEffect, useState } from 'react'
export const ProductDetails = () => {
    const { id } = useParams()
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const fetchProduct = () => {
        setLoading(true);
        setError("");
        setProduct(null);
        fetch(`https://fakestoreapi.com/products/${id}`)
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Something went wrong");
                }
                return response.json();
            })
            .then((data) => {
                setProduct(data);
            })
            .catch((error) => {
                setError(error.message);
            })
            .finally(() => {
                setLoading(false)
            })
    }
    useEffect(() => {
        fetchProduct();
    }, [id])
    return (
        <div>
            <h1>Product Details</h1>
            {loading && <p>Loading...</p>}
            {error && <p>Error: {error}</p>}
            {product && (
                <div>
                    <img src={product.image} alt={product.title} style={{ height: "300px" }} />
                    <h3>{product.title}</h3>
                    <p>{product.description}</p>
                    <p>Price: ${product.price}</p>
                </div>
            )}
        </div>
    )
}