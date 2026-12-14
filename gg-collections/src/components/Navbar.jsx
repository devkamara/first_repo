import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <nav className="navbar-inner">
        <NavLink to="/" end className="nav-item">
          Home
        </NavLink>
        <NavLink to="/products" className="nav-item">
          Shop
        </NavLink>
        <NavLink to="/add-product" className="nav-item">
          Admin Portal
        </NavLink>
      </nav>
    </header>
  );
}

export default Navbar;
