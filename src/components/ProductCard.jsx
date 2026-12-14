export const ProductCard = ({ image, title, price }) => {
    return (
        <div className="card h-100 p-3 bg-light">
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
        </div>
    )
}