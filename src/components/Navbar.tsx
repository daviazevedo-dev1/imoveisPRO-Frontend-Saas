import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContextTEMP';

const Navbar = () => {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="nav-brand">ImóveisPRO</Link>
      <div className="nav-links">
        <Link to="/">Catálogo</Link>
        {isAuthenticated ? (
          <>
            <Link to="/admin">Painel Admin</Link>
            <button onClick={handleLogout} className="nav-button">Sair</button>
          </>
        ) : (
          <Link to="/login" className="nav-button">Login</Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;