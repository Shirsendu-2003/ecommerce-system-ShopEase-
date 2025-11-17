// -------------------- src/pages/Home.jsx --------------------
import React from 'react';
import { Link } from 'react-router-dom';
import products from '../data/products';
import ProductCard from '../components/ProductCard';


const categories = [
{ title: 'Electronics', slug: 'electronics', image: products[0].image },
{ title: 'Wearables', slug: 'wearables', image: products[1].image },
{ title: 'Fashion', slug: 'fashion', image: products[3].image },
];


export default function Home() {
const featured = products.slice(0, 3);
return (
<div>
<section className="bg-indigo-600 text-white py-20">
<div className="container mx-auto px-6 text-center">
<h1 className="text-4xl font-bold mb-4">ShopEase — modern demo store</h1>
<p className="mb-6">Beautiful UI with React, Tailwind and a friendly cart flow.</p>
<Link to="/products" className="inline-block bg-white text-indigo-600 px-6 py-3 rounded-lg font-semibold">Shop Now</Link>
</div>
</section>


<section className="container mx-auto px-6 py-12">
<h2 className="text-2xl font-semibold mb-6">Categories</h2>
<div className="grid md:grid-cols-3 gap-6">
{categories.map((c) => (
<div key={c.slug} className="border rounded-lg overflow-hidden">
<img src={c.image} alt={c.title} className="w-full h-40 object-cover" />
<div className="p-4">
<h3 className="font-semibold">{c.title}</h3>
<Link to={`/category/${c.slug}`} className="text-indigo-600 text-sm">Explore →</Link>
</div>
</div>
))}
</div>
</section>


<section className="container mx-auto px-6 py-12">
<div className="flex justify-between items-center mb-6">
<h2 className="text-2xl font-semibold">Featured Products</h2>
<Link to="/products" className="text-indigo-600">View all</Link>
</div>
<div className="grid md:grid-cols-3 gap-6">
{featured.map((p) => (
<ProductCard key={p.id} product={p} />
))}
</div>
</section>
</div>
);
}