import { useState, useEffect } from 'react';
import './App.css';
import { AuthProvider } from './context/AuthContext';
import { useAuth } from './hooks/useAuth';
import { Navbar } from './components/layout/Navbar';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Menu } from './pages/Menu';
import { Cart } from './pages/Cart';
import { API_URL } from './utils/api';

interface CartItem {
  id: number;
  foodId: number;
  title: string;
  price: number;
  image: string;
  quantity: number;
}

function AppContent() {
  const { isAuthenticated, token } = useAuth();
  const [currentPage, setCurrentPage] = useState<string>('login');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [notification, setNotification] = useState<{ message: string; show: boolean }>({ message: '', show: false });

  const fetchCart = async () => {
    if (!token) return;
    try {
      const response = await fetch(`${API_URL}/cart`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.ok) {
        const data = await response.json();
        setCart(data.map((item: any) => ({
          id: item.id,
          foodId: item.foodId,
          title: item.foodTitle,
          price: item.foodPrice,
          image: item.foodImage,
          quantity: item.quantity,
        })));
      }
    } catch (error) {
      console.error('Erro ao buscar carrinho:', error);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchCart();
    }
  }, [isAuthenticated, token]);

  useEffect(() => {
    if (isAuthenticated && currentPage === 'login') {
      setCurrentPage('menu');
    } else if (!isAuthenticated && currentPage !== 'login' && currentPage !== 'register') {
      setCurrentPage('login');
    }
  }, [isAuthenticated]);

  const showNotification = (message: string) => {
    setNotification({ message, show: true });
    setTimeout(() => {
      setNotification({ message: '', show: false });
    }, 3000);
  };

  const handleAddToCart = async (item: { id: number; title: string; price: number; image: string }) => {
    if (!token) return;
    try {
      const response = await fetch(`${API_URL}/cart`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ foodId: item.id, quantity: 1 }),
      });
      if (response.ok) {
        await fetchCart();
        showNotification(`${item.title} adicionado ao carrinho!`);
      }
    } catch (error) {
      console.error('Erro ao adicionar ao carrinho:', error);
    }
  };

  const handleRemoveItem = async (id: number) => {
    if (!token) return;
    try {
      const response = await fetch(`${API_URL}/cart/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.ok) {
        await fetchCart();
      }
    } catch (error) {
      console.error('Erro ao remover item:', error);
    }
  };

  const handleUpdateQuantity = async (id: number, quantity: number) => {
    if (!token) return;
    try {
      const response = await fetch(`${API_URL}/cart/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ foodId: 0, quantity }),
      });
      if (response.ok) {
        await fetchCart();
      }
    } catch (error) {
      console.error('Erro ao atualizar quantidade:', error);
    }
  };

  const handleClearCart = async () => {
    if (!token) return;
    try {
      const response = await fetch(`${API_URL}/cart`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.ok) {
        setCart([]);
      }
    } catch (error) {
      console.error('Erro ao limpar carrinho:', error);
    }
  };

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'login':
        return <Login onNavigate={handleNavigate} />;
      case 'register':
        return <Register onNavigate={handleNavigate} />;
      case 'menu':
        return <Menu onAddToCart={handleAddToCart} />;
      case 'cart':
        return (
          <Cart
            items={cart}
            onRemoveItem={handleRemoveItem}
            onUpdateQuantity={handleUpdateQuantity}
            onClearCart={handleClearCart}
          />
        );
      default:
        return <Login onNavigate={handleNavigate} />;
    }
  };

  if (!isAuthenticated && currentPage !== 'register') {
    return <Login onNavigate={handleNavigate} />;
  }

  return (
    <div className="app">
      {isAuthenticated && <Navbar onNavigate={handleNavigate} cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)} />}
      <main className="main-content">{renderPage()}</main>
      {notification.show && (
        <div className="notification">
          {notification.message}
        </div>
      )}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
