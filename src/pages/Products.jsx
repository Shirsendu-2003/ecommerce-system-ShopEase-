// -------------------- src/pages/Products.jsx --------------------
import React, { useMemo, useState } from 'react';
import products from '../data/products';
import ProductCard from '../components/ProductCard';


export default function Products() {
const [category, setCategory] = useState('all');
const [minPrice, setMinPrice] = useState('');
const [maxPrice, setMaxPrice] = useState('');


const categories = useMemo(() => ['all', ...new Set(products.map((p) => p.category))], []);


const filtered = products.filter((p) => {
if (category !== 'all' && p.category !== category) return false;
if (minPrice && p.price < parseInt(minPrice)) return false;
if (maxPrice && p.price > parseInt(maxPrice)) return false;
return true;
});


return (
<div className="container mx-auto px-6 py-10">
<div className="flex justify-between items-center mb-6">
<h2 className="text-2xl font-semibold">Products</h2>
<div className="flex gap-3">
<select value={category} onChange={(e) => setCategory(e.target.value)} className="border rounded px-3 py-2">
{categories.map((c) => (
<option key={c} value={c}>{c}</option>
))}
</select>
<input placeholder="Min" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} className="w-20 border rounded px-2 py-2" />
<input placeholder="Max" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} className="w-20 border rounded px-2 py-2" />
</div>
</div>


<div className="grid md:grid-cols-3 gap-6">
{filtered.map((p) => (
<ProductCard key={p.id} product={p} />
))}
</div>
</div>
);
}