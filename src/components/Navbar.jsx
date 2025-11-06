import { NavLink } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-brand">
        <h2>🎬 UCM Cronología</h2>
      </div>
      <div className="nav-links">
        <NavLink to="/" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
          Inicio
        </NavLink>
        <NavLink to="/formulario" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
          Valorar Películas
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;