// -------------------- src/components/ProductCard.jsx --------------------
import React from 'react';
import { Link } from 'react-router-dom';


export default function ProductCard({ product }) {
return (
<div className="border rounded-lg shadow-sm overflow-hidden bg-white">
<img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
<div className="p-4">
<h3 className="text-lg font-medium">{product.name}</h3>
<p className="text-indigo-600 font-semibold mt-2">₹{product.price}</p>
<p className="text-sm text-gray-500 mt-2 line-clamp-2">{product.description}</p>
<div className="mt-4 flex gap-2">
<Link to={`/products/${product.id}`} className="px-3 py-2 bg-indigo-600 text-white rounded text-sm">View</Link>
<Link to={`/category/${product.category}`} className="px-3 py-2 border rounded text-sm">{product.category}</Link>
</div>
</div>
</div>
);
}