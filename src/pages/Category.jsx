// -------------------- src/pages/Category.jsx --------------------
import React from 'react';
import { useParams } from 'react-router-dom';
import products from '../data/products';
import ProductCard from '../components/ProductCard';


export default function Category() {
const { slug } = useParams();
const items = products.filter(p => p.category === slug);


return (
<div className="container mx-auto px-6 py-10">
<h2 className="text-2xl font-semibold mb-6">Category: {slug}</h2>
{items.length === 0 ? (
<p className="text-gray-600">No products found in this category.</p>
) : (
<div className="grid md:grid-cols-3 gap-6">
{items.map(p => <ProductCard key={p.id} product={p} />)}
</div>
)}
</div>
);
}