// -------------------- src/pages/ProductView.jsx --------------------
import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import products from '../data/products';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';

export default function ProductView() {
const { id } = useParams();
const product = products.find((p) => p.id === parseInt(id));
const { addItem } = useCart();
const [qty, setQty] = useState(1);


if (!product) return <div className="container mx-auto px-6 py-10">Product not found.</div>;


return (
<div className="container mx-auto px-6 py-10">
<div className="grid md:grid-cols-2 gap-10 bg-white p-6 rounded-lg shadow">
<img src={product.image} alt={product.name} className="w-full h-96 object-cover rounded" />
<div>
<h1 className="text-3xl font-bold">{product.name}</h1>
<p className="text-gray-600 mt-4">{product.description}</p>
<p className="text-indigo-600 text-2xl font-bold mt-6">₹{product.price}</p>


<div className="mt-6 flex items-center gap-3">
<input type="number" min="1" value={qty} onChange={(e) => setQty(Math.max(1, parseInt(e.target.value || '1')))} className="w-24 border rounded px-2 py-2" />
<button onClick={() => addItem(product, qty)} className="px-6 py-3 bg-indigo-600 text-white rounded hover:bg-indigo-500">Add to Cart</button>
</div>
</div>
</div>


<section className="mt-8">
<h3 className="text-xl font-semibold mb-3">Related</h3>
<div className="grid md:grid-cols-3 gap-6">
{products.filter(p => p.category === product.category && p.id !== product.id).slice(0,3).map(p => (
<ProductCard key={p.id} product={p} />
))}
</div>
</section>
</div>
);
}