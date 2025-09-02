import { useState, type ChangeEvent, type FC, type FormEvent } from 'react';
import './styles.css';
import type { Pizza } from '../modals/Pizza';

interface AddPizzaFormProps {
  addPizza: (newPizza: Pizza) => void;
}

const initState = {
  title: '',
  price: '',
  img: ''
};

const AddPizzaFprm: FC<AddPizzaFormProps> = ({ addPizza }) => {
  const [newPizza, setNewPizza] = useState<{
    title: string;
    price: string;
    img: string;
  }>(initState);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setNewPizza({
      ...newPizza,
      [name]: value
    });
  };

  const handleSubmin = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const { title, price, img } = newPizza;

    if (title && price && img) {
      addPizza({
        title,
        price: Number(price),
        img,
        id: Date.now()
      });
      setNewPizza(initState);
    }
  };

  return (
    <form onSubmit={handleSubmin}>
      <input
        type="text"
        name="title"
        placeholder="title"
        onChange={handleChange}
        value={newPizza.title}
      />
      <input
        type="text"
        name="price"
        placeholder="price"
        onChange={handleChange}
        value={newPizza.price}
      />
      <input
        type="text"
        name="img"
        placeholder="img"
        onChange={handleChange}
        value={newPizza.img}
      />
      <button type="submit">+ add card</button>
    </form>
  );
};

export default AddPizzaFprm;
