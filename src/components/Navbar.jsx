import { NavLink } from "react-router-dom";

// Navbar horizontal no topo com links centralizados (layout D = 0).
// O NavLink recebe a classe "ativo" automaticamente quando a rota atual é a do link.
function Navbar() {
  const classe = ({ isActive }) => (isActive ? "link ativo" : "link");

  return (
    <nav className="navbar">
      <NavLink to="/" end className={classe}>Home</NavLink>
      <NavLink to="/itens" end className={classe}>Itens</NavLink>
      <NavLink to="/itens/novo" className={classe}>Novo item</NavLink>
    </nav>
  );
}

export default Navbar;
