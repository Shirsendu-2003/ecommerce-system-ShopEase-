// -------------------- src/components/CategoryCard.jsx --------------------
import React from 'react';
import { Link } from 'react-router-dom';


export default function CategoryCard({ title, image, slug }) {
return (
<Link to={`/category/${slug}`} className="block rounded-lg overflow-hidden shadow-sm bg-white">
<img src={image} alt={title} className="w-full h-40 object-cover" />
<div className="p-4">
<h4 className="font-semibold">{title}</h4>
</div>
</Link>
);
}