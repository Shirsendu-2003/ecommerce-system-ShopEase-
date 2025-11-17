// -------------------- src/pages/Search.jsx --------------------
import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import products from '../data/products';


function useQuery() { return new URLSearchParams(useLocation().search); }


export default function Search() {
const q = useQuery().get('q')?.toLowerCase() || '';
const results = products.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));


return (
<div className="container mx-auto px-6 py-10">
<h2 className="text-2xl font-semibold mb-6">Search results for "{q}"</h2>
{results.length === 0 ? <p className="text-gray-600">No results found.</p> : (
<div className="grid md:grid-cols-3 gap-6">
{results.map(p => (
<div key={p.id} className="border rounded-lg overflow-hidden bg-white">
<img src={p.image} alt={p.name} className="w-full h-40 object-cover" />
<div className="p-4">
<h3 className="font-medium">{p.name}</h3>
<p className="text-indigo-600">₹{p.price}</p>
<Link to={`/products/${p.id}`} className="inline-block mt-3 px-3 py-2 bg-indigo-600 text-white rounded text-sm">View</Link>
</div>
</div>
))}
</div>
)}
</div>
);
}