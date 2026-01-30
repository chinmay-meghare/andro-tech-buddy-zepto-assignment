import React, { useState, useEffect } from 'react';

const CategoryTab = () => {
    const [categories, setCategories] = useState([]);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await fetch('https://fakestoreapi.com/products/categories');
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const json = await response.json();
                setCategories(json);
                setError(null);
            } catch (error) {
                setError("Error fetching categories: " + error.message);
            } 
        };

        fetchCategories();
    }, []);

    return (
        <div className="p-4">
            <h2 className="text-xl font-semibold mb-4">Product Categories</h2>
            <ul className="flex space-x-4">
                {categories.map((category) => (
                    <li key={category} className="bg-purple-100 text-purple-800 px-4 py-2 rounded-full cursor-pointer hover:bg-purple-200 ">
                        {category}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default CategoryTab;
