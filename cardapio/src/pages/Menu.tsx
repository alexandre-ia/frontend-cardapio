import { useState } from 'react';
import { Card } from '../components/card/cards';
import { CreateModal } from '../components/card/create-modal/create-modal';
import { useFoodData } from '../hooks/useFoodData';
import { useAuth } from '../hooks/useAuth';
import './Menu.css';

interface MenuProps {
  onAddToCart: (item: { id: number; title: string; price: number; image: string }) => void;
}

export const Menu = ({ onAddToCart }: MenuProps) => {
  const { data, isLoading, error } = useFoodData();
  const { isAdmin } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = () => {
    setIsModalOpen((prev) => !prev);
  };

  if (isLoading) {
    return (
      <div className="menu-container">
        <div className="loading">Carregando cardápio...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="menu-container">
        <div className="error">Erro ao carregar cardápio</div>
      </div>
    );
  }

  return (
    <div className="menu-container">
      <div className="menu-header">
        <h1>Nosso Cardápio</h1>
        <p>Deliciosos pratos esperando por você</p>
      </div>

      {isAdmin && (
        <button className="btn-new-item" onClick={handleOpenModal}>
          + Novo Item
        </button>
      )}

      <div className="card-grid">
        {data?.map((foodData) => {
          const itemId = foodData.id ?? 0;
          return (
            <Card
              key={foodData.id}
              id={itemId}
              price={foodData.price}
              title={foodData.title}
              image={foodData.image}
              showActions={isAdmin}
              onAddToCart={!isAdmin ? () => onAddToCart({
                id: itemId,
                title: foodData.title,
                price: foodData.price,
                image: foodData.image
              }) : undefined}
            />
          );
        })}
      </div>

      {isModalOpen && <CreateModal closeModal={handleOpenModal} />}
    </div>
  );
};
