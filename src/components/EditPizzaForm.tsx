import { useState, type ChangeEvent, type FC, type FormEvent } from 'react';
import './styles.css';
import type { Pizza } from '../modals/Pizza';

interface EditPizzaFormProps {
  data: Pizza;
  updatePizza: (newPizza: Pizza) => void;
  handleToggleEdit: () => void;
}

const EditPizzaForm: FC<EditPizzaFormProps> = ({
  data,
  updatePizza,
  handleToggleEdit
}) => {
  const [editPizza, setEditPizza] = useState<Pizza>(data);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setEditPizza({
      ...editPizza,
      [name]: value
    });
  };

  const handleSubmin = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const { title, price, img } = editPizza;

    if (title && price && img) {
      updatePizza(editPizza);
      handleToggleEdit();
    }
  };

  return (
    <form onSubmit={handleSubmin} className="edit-form">
      <input
        type="text"
        name="title"
        placeholder="title"
        onChange={handleChange}
        value={editPizza.title}
      />
      <input
        type="text"
        name="price"
        placeholder="price"
        onChange={handleChange}
        value={editPizza.price}
      />
      <input
        type="text"
        name="img"
        placeholder="img"
        onChange={handleChange}
        value={editPizza.img}
      />
      <button type="submit">save</button>
    </form>
  );
};

export default EditPizzaForm;
