import { useState } from 'react';
import './App.css';
import CategoryTab from './components/CategoryTab';
import TopHead from './components/TopHead';
import ProductGrid from './components/ProductGrid';

function App() {
  const [cart, setCart] = useState([]);

  const handleAddToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };

  return (
    <>
      <TopHead cartCount={cart.length} />
      <CategoryTab />
      <ProductGrid onAddToCart={handleAddToCart} />
    </>
  );
}

export default App;
