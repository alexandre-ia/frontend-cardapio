import { useState } from 'react';
import './App.css'
import { Crad } from './components/card/cards';
import { CreateModal } from './components/card/create-modal/create-modal';
import { useFoodData } from './hooks/useFoodData';

function App() {
  const { data } = useFoodData();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = () => {
    setIsModalOpen(prev => !prev)
  }

  return (
    <div className='container'>
      <h1>Cardápio</h1>
      <div className='card-grid'>
        {data?.map(foodData => 
        <Crad 
        price={foodData.price} 
        title={foodData.title} 
        image={foodData.image}/>
        )}
        
      </div>
        {isModalOpen && <CreateModal closeModal={handleOpenModal}/>}
        <button onClick={handleOpenModal}>novo</button>
    </div>
  )
}

export default App
