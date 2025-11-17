// -------------------- src/components/Footer.jsx --------------------
import React from 'react';


export default function Footer() {
return (
<footer className="bg-gray-900 text-gray-300 py-6 mt-12">
<div className="container mx-auto px-6 text-center">
<p>© {new Date().getFullYear()} ShopEase — Demo e-commerce frontend</p>
</div>
</footer>
);
}