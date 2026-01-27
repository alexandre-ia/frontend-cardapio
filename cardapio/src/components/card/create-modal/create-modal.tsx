import { useEffect, useState } from "react";
import type { FoodData } from "../../../interface/FoodData";
import { useFoodDataMutate } from "../../../hooks/useFoodDataMutate";
import "./modal.css";

interface InputProps {
  label: string;
  value: string | number;
  updateValue(value: any): void;
}

interface ModalProps {
  closeModal(): void
}

const Input = ({ label, value, updateValue }: InputProps) => {
  return (
    <>
      <label>{label}</label>
      <input
        value={value}
        onChange={(event) => updateValue(event.target.value)}
      />
    </>
  );
};

export function CreateModal({ closeModal }: ModalProps) {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState<number>(0);
  const [image, setImage] = useState("");

  const { mutate, isSuccess, isPending } = useFoodDataMutate();

  const submit = () => {
    const foodData: FoodData = {
      title,
      price,
      image,
    };

    mutate(foodData);
  };

  const handleClose = () => {
    const hasData = title || price > 0 || image;

    if (hasData) {
      if (window.confirm("Você tem dados não salvos. Deseja sair sem salvar?")) {
        closeModal();
      }
    } else {
      closeModal();
    }
  };

  useEffect(() => {
    if (!isSuccess) return;
    closeModal();
  }, [isSuccess]);

  return (
    <div className="modal-overlay">
      <div className="modal-body">
        <button onClick={handleClose} className="btn-close" type="button" aria-label="Fechar">
          &times;
        </button>
        <h2>Cadastre um novo item no cardápio</h2>

        <form className="input-container">
          <Input label="Título" value={title} updateValue={setTitle} />

          <Input
            label="Preço"
            value={price}
            updateValue={(value: string) => setPrice(Number(value))}
          />

          <Input label="Imagem" value={image} updateValue={setImage} />
        </form>

        <button onClick={submit} className="btn-secondary">
          {isPending ? 'postando...' : 'Postar'}
        </button>
      </div>
    </div>
  );
}
