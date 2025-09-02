import { type FC } from 'react';
import type { Pizza } from '../modals/Pizza';
import SinglePizza from './SinglePizza';

interface DisplayPizzaProps {
  pizzaList: Pizza[];
  updatePizza: (newPizza: Pizza) => void;
  deletePizza: (id: number) => void;
}

const DisplayPizza: FC<DisplayPizzaProps> = ({
  pizzaList,
  updatePizza,
  deletePizza
}) => {
  return (
    <div className="container">
      {pizzaList.map((pizza) => {
        return (
          <SinglePizza
            updatePizza={updatePizza}
            deletePizza={deletePizza}
            key={pizza.id}
            pizza={pizza}
          />
        );
      })}
    </div>
  );
};

export default DisplayPizza;
