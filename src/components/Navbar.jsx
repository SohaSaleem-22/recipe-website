import { NavLink } from "react-router-dom";
import "./Navbar.css"

export default function Navbar() {
    return (
        <nav className="navbar">
            <NavLink to="/" className="navbar-logo">
                🍽️ RecipeBook
            </NavLink>
            <ul className="navbar-links">
                <li><NavLink to="/" end>Home</NavLink></li>
            </ul>
        </nav>
    )
}