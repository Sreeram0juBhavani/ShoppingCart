import { useEffect, useState } from "react"
import { ProductCard } from '../components/ProductCard'

export const Home = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchProducts = () => {
        setLoading(true);
        setError("");
        fetch("https://fakestoreapi.com/products")
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Something went wrong")
                }
                return response.json();
            })
            .then((data) => {
                setProducts(data);
            })
            .catch((error) => {
                setError(error.message);
            })
            .finally(() => {
                setLoading(false)
            })
    }
    useEffect(() => {
        fetchProducts();
    }, [])
    if (loading) {
        return (
            <div>
                <h3>Loading...</h3>
                <button className="btn" onClick={() => fetchProducts()}>Retry</button>
            </div>
        )
    }
    if (error) {
        return (
            <div>
                <h3>{error}</h3>
                <button className="btn" onClick={() => fetchProducts()}>Retry</button>
            </div>
        )

    }
    if (!loading && products.length === 0) {
        return <h3>No products available</h3>
    }
    return (
        <div className="container my-4">
            <div className="row g-4">
                {products.map((product) => {
                    return (
                        <div key={product.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
                            <ProductCard
                                image={product.image}
                                title={product.title}
                                price={product.price}
                                id={product.id} />
                        </div>
                    )
                })}
            </div>
        </div>
    )
}