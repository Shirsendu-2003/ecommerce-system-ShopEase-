// -------------------- src/components/Navbar.jsx --------------------
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';


export default function Navbar() {
const { totals } = useCart();
const [q, setQ] = useState('');
const navigate = useNavigate();


const onSearch = (e) => {
e.preventDefault();
navigate(`/search?q=${encodeURIComponent(q)}`);
setQ('');
};


return (
<nav className="bg-white shadow-sm">
<div className="container mx-auto px-6 py-3 flex items-center justify-between">
<Link to="/" className="text-2xl font-bold text-indigo-600">ShopEase</Link>


<form onSubmit={onSearch} className="hidden md:flex flex-1 max-w-lg mx-6">
<input
value={q}
onChange={(e) => setQ(e.target.value)}
className="w-full border border-gray-200 rounded-l-md px-3 py-2 focus:outline-none"
placeholder="Search products..."
/>
<button className="bg-indigo-600 text-white px-4 py-2 rounded-r-md">Search</button>
</form>


<div className="flex items-center gap-6">
<Link to="/products" className="text-gray-700 hover:text-indigo-600">Products</Link>
<Link to="/about" className="text-gray-700 hover:text-indigo-600">About</Link>
<Link to="/contact" className="text-gray-700 hover:text-indigo-600">Contact</Link>
<Link to="/cart" className="relative inline-flex items-center">
<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-1.5 6h13L17 13M7 13l10-6" />
</svg>
<span className="absolute -top-2 -right-3 bg-indigo-600 text-white text-xs px-2 rounded-full">{totals.count}</span>
</Link>
</div>
</div>
</nav>
);
}