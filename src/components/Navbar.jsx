export const Navbar = () => {
    return (
        <nav className="text-light bg-dark bg-gradient p-3 d-flex justify-content-between align-items-center">
            <h3 className="fst-italic">Trendzy</h3>
            <a href="/cart" className="text-light text-decoration-none fw-bold">Cart</a>
        </nav>
    )
}