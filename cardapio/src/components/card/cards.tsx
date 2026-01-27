import "./card.css";

import { useFoodDataDelete } from "../../hooks/useFoodDataDelete";

interface CardProps {
  id: number | undefined;
  price: number;
  title: string;
  image: string;
}

export function Card({ id, price, image, title }: CardProps) {
  const { mutate } = useFoodDataDelete();

  const handleDelete = () => {
    if (id) {
      mutate(id);
    }
  }

  return (
    <div className="card">
      <button onClick={handleDelete} className="btn-delete" aria-label="Deletar">
        &times;
      </button>
      <img src={image || undefined} alt={title} />
      <h2>{title}</h2>
      <p>
        <b>Valor:</b> R$ {price.toFixed(2)}
      </p>
    </div>
  );
}
