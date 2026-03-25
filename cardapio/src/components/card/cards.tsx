import { useState } from "react";
import "./card.css";
import { useFoodDataDelete } from "../../hooks/useFoodDataDelete";
import { useFoodDataMutate } from "../../hooks/useFoodDataMutate";
import type { FoodData } from "../../interface/FoodData";

interface CardProps {
  id: number | undefined;
  price: number;
  title: string;
  image: string;
  showActions?: boolean;
  onAddToCart?: () => void;
}

export function Card({ id, price, image, title, showActions = false, onAddToCart }: CardProps) {
  const { mutate: deleteMutate } = useFoodDataDelete();
  const { mutate: updateMutate } = useFoodDataMutate();
  const [showEditModal, setShowEditModal] = useState(false);
  const [editTitle, setEditTitle] = useState(title);
  const [editPrice, setEditPrice] = useState(String(price));
  const [editImage, setEditImage] = useState(image);

  const handleDelete = () => {
    if (id) {
      deleteMutate(id);
    }
  };

  const handleEdit = () => {
    setEditTitle(title);
    setEditPrice(String(price));
    setEditImage(image);
    setShowEditModal(true);
  };

  const handleSave = () => {
    if (id) {
      const priceValue = parseFloat(editPrice.replace(',', '.'));
      const data: FoodData = {
        id,
        title: editTitle,
        price: isNaN(priceValue) ? 0 : priceValue,
        image: editImage,
      };
      updateMutate(data);
      setShowEditModal(false);
    }
  };

  const handleCloseModal = () => {
    setShowEditModal(false);
  };

  return (
    <>
      <div className="card">
        {showActions && (
          <div className="card-actions">
            <button onClick={handleEdit} className="btn-edit" aria-label="Editar">✏️</button>
            <button onClick={handleDelete} className="btn-delete" aria-label="Deletar">&times;</button>
          </div>
        )}
        <img src={image || "https://via.placeholder.com/300x200"} alt={title} />
        <div className="card-content">
          <h2>{title}</h2>
          <p className="price">R$ {Number(price).toFixed(2)}</p>
          {!showActions && onAddToCart && (
            <button onClick={onAddToCart} className="btn-add-cart">
              Adicionar ao Carrinho
            </button>
          )}
        </div>
      </div>

      {showEditModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-body" onClick={(e) => e.stopPropagation()}>
            <button onClick={handleCloseModal} className="btn-close" type="button" aria-label="Fechar">
              &times;
            </button>
            <h2>Editar Item</h2>
            
            <div className="input-container">
              <div className="form-group">
                <label>Título</label>
                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>Preço</label>
                <input
                  type="text"
                  value={editPrice}
                  onChange={(e) => setEditPrice(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>URL da Imagem</label>
                <input
                  type="text"
                  value={editImage}
                  onChange={(e) => setEditImage(e.target.value)}
                />
              </div>
            </div>

            <button onClick={handleSave} className="btn-secondary">
              Salvar Alterações
            </button>
          </div>
        </div>
      )}
    </>
  );
}
