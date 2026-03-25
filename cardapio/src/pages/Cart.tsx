import { useState } from 'react';
import './Cart.css';

interface CartItem {
  id: number;
  title: string;
  price: number;
  image: string;
  quantity: number;
}

interface CartProps {
  items: CartItem[];
  onRemoveItem: (id: number) => void;
  onUpdateQuantity: (id: number, quantity: number) => void;
  onClearCart: () => void;
}

export const Cart = ({ items, onRemoveItem, onUpdateQuantity, onClearCart }: CartProps) => {
  const [isCheckout, setIsCheckout] = useState(false);

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (items.length === 0) {
    return (
      <div className="cart-container">
        <div className="cart-empty">
          <span className="cart-empty-icon">🛒</span>
          <h2>Seu carrinho está vazio</h2>
          <p>Adicione itens do cardápio para continuar</p>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <div className="cart-header">
        <h1>🛒 Carrinho de Compras</h1>
      </div>

      <div className="cart-content">
        <div className="cart-items">
          {items.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.title} className="cart-item-image" />
              <div className="cart-item-info">
                <h3>{item.title}</h3>
                <p className="cart-item-price">R$ {item.price.toFixed(2)}</p>
              </div>
              <div className="cart-item-quantity">
                <button
                  onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                  disabled={item.quantity <= 1}
                >
                  -
                </button>
                <span>{item.quantity}</span>
                <button onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}>
                  +
                </button>
              </div>
              <div className="cart-item-subtotal">
                R$ {(item.price * item.quantity).toFixed(2)}
              </div>
              <button
                className="btn-remove"
                onClick={() => onRemoveItem(item.id)}
                aria-label="Remover"
              >
                &times;
              </button>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h2>Resumo do Pedido</h2>
          <div className="summary-row">
            <span>Subtotal ({items.length} itens)</span>
            <span>R$ {total.toFixed(2)}</span>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <span>R$ {total.toFixed(2)}</span>
          </div>
          
          {!isCheckout ? (
            <>
              <button className="btn-checkout" onClick={() => setIsCheckout(true)}>
                Finalizar Pedido
              </button>
              <button className="btn-clear" onClick={onClearCart}>
                Limpar Carrinho
              </button>
            </>
          ) : (
            <div className="checkout-message">
              <p>Obrigado pelo seu pedido!</p>
              <p>Em breve você receberá a confirmação.</p>
              <button className="btn-new-order" onClick={() => {
                onClearCart();
                setIsCheckout(false);
              }}>
                Fazer Novo Pedido
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
