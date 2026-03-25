import { useAuth } from '../../hooks/useAuth';
import './Navbar.css';

interface NavbarProps {
  onNavigate: (page: string) => void;
  cartCount?: number;
}

export const Navbar = ({ onNavigate, cartCount = 0 }: NavbarProps) => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();

  const handleLogout = () => {
    logout();
    onNavigate('login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand" onClick={() => onNavigate('menu')}>
        <span className="brand-icon">🍽️</span>
        <span className="brand-text">Cardápio Digital</span>
      </div>
      
      <div className="navbar-links">
        {isAuthenticated && (
          <>
            <button className="nav-link" onClick={() => onNavigate('menu')}>
              Cardápio
            </button>
            <button className="nav-link cart-link" onClick={() => onNavigate('cart')}>
              Carrinho 🛒
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </button>
            {isAdmin && (
              <button className="nav-link admin-link" onClick={() => onNavigate('menu')}>
                Gerenciar
              </button>
            )}
          </>
        )}
      </div>

      <div className="navbar-user">
        {isAuthenticated ? (
          <div className="user-info">
            <span className="user-name">{user?.login}</span>
            <span className={`user-role ${user?.role === 'ADMIN' ? 'admin' : ''}`}>
              {user?.role === 'ADMIN' ? 'Admin' : 'Cliente'}
            </span>
            <button className="btn-logout" onClick={handleLogout}>
              Sair
            </button>
          </div>
        ) : (
          <div className="auth-buttons">
            <button className="btn-login" onClick={() => onNavigate('login')}>
              Login
            </button>
            <button className="btn-register" onClick={() => onNavigate('register')}>
              Cadastrar
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};
