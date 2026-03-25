import { useEffect, useState } from "react";
import type { FoodData } from "../../../interface/FoodData";
import { useFoodDataMutate } from "../../../hooks/useFoodDataMutate";
import "./modal.css";

interface InputProps {
  label: string;
  value: string | number;
  updateValue(value: string): void;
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
  const [price, setPrice] = useState<string>("");
  const [image, setImage] = useState("");
  const [showConfirm, setShowConfirm] = useState(false);

  const { mutate, isSuccess, isPending } = useFoodDataMutate();

  const submit = () => {
    const priceValue = parseFloat(price.replace(',', '.'));
    const foodData: FoodData = {
      title,
      price: isNaN(priceValue) ? 0 : priceValue,
      image,
    };

    mutate(foodData);
  };

  const handleClose = () => {
    const hasData = title || price !== "" || image;

    if (hasData) {
      setShowConfirm(true);
    } else {
      closeModal();
    }
  };

  const confirmClose = () => {
    setShowConfirm(false);
    closeModal();
  };

  const cancelClose = () => {
    setShowConfirm(false);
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

        <form className="input-container" onSubmit={(e) => e.preventDefault()}>
          <Input label="Título" value={title} updateValue={setTitle} />

          <Input
            label="Preço"
            value={price}
            updateValue={setPrice}
          />

          <Input label="Imagem" value={image} updateValue={setImage} />
        </form>

        <button onClick={submit} className="btn-secondary" disabled={isPending}>
          {isPending ? 'Salvando...' : 'Salvar'}
        </button>
      </div>

      {showConfirm && (
        <div className="confirm-overlay">
          <div className="confirm-modal">
            <h3>Dados não salvos</h3>
            <p>Você tem dados não salvos. Deseja sair sem salvar?</p>
            <div className="confirm-buttons">
              <button className="btn-cancel" onClick={cancelClose}>
                Cancelar
              </button>
              <button className="btn-confirm" onClick={confirmClose}>
                Sair sem salvar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
