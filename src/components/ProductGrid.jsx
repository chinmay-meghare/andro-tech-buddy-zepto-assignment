import { useEffect, useState } from 'react';

export default function ProductGrid({ onAddToCart }) {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => {
        if (!res.ok) throw new Error("Failed to fetch products");
        return res.json();
      })
      .then(data => setProducts(data))
      .catch(err => setError(err.message));
  }, []);

  if (error) {
    return (
      <div className="p-10 text-red-500 text-center font-bold">
        Error: {error}
      </div>
    );
  }

  return (
    <div className="p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {products.map(p => (
        <div key={p.id} className="border rounded-lg p-4 flex flex-col items-center shadow-sm">
          <img
            src={p.image}
            alt={p.title}
            className="w-[500px] h-[500px] object-contain mb-4"
          />
          <h2 className="text-sm font-semibold mb-2 line-clamp-2 text-center h-10">
            {p.title}
          </h2>
          <p className="text-lg font-bold mb-4">${p.price}</p>
          <button
            onClick={() => onAddToCart(p)}
            className="mt-auto w-full bg-black text-white py-2 rounded hover:bg-gray-800 transition"
          >
            ADD
          </button>
        </div>
      ))}
    </div>
  );
}
