import { useState, type FC } from 'react';
import './App.css';
import AddPizzaFprm from './components/AddPizzaForm';
import type { Pizza } from './modals/Pizza';
import DisplayPizza from './components/DisplayPizza';

const App: FC = () => {
  const [pizzaList, setPizzaList] = useState<Pizza[]>([]);

  const addPizza = (newPizza: Pizza) => {
    setPizzaList([...pizzaList, newPizza]);
  };

  const updatePizza = (newPizza: Pizza) => {
    setPizzaList(
      pizzaList.map((pizza) => (pizza.id === newPizza.id ? newPizza : pizza))
    );
  };

  const deletePizza = (id: number) => {
    const newPizzaList = pizzaList.filter((pizza => pizza.id !== id));
    setPizzaList(newPizzaList);
  };

  return (
    <div className="App">
      <div className="wrap">
        <span className="heading">Pizza</span>
        <AddPizzaFprm addPizza={addPizza} />
        <DisplayPizza
          pizzaList={pizzaList}
          updatePizza={updatePizza}
          deletePizza={deletePizza}
        />
      </div>
    </div>
  );
};

export default App;
