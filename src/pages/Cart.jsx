// -------------------- src/pages/Cart.jsx --------------------
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';


export default function Cart() {
const { items, updateQty, removeItem, totals } = useCart();
const navigate = useNavigate();


if (items.length === 0) {
return (
<div className="container mx-auto px-6 py-10 text-center">
<h2 className="text-2xl font-semibold mb-3">Your Cart</h2>
<p className="text-gray-600 mb-6">Looks empty — add some products!</p>
<Link to="/products" className="px-6 py-3 bg-indigo-600 text-white rounded">Browse Products</Link>
</div>
);
}


return (
<div className="container mx-auto px-6 py-10">
<h2 className="text-2xl font-semibold mb-6">Your Cart</h2>
<div className="grid lg:grid-cols-3 gap-8">
<div className="lg:col-span-2 space-y-4">
{items.map(it => (
<div key={it.id} className="flex items-center gap-4 border rounded-lg p-4 bg-white">
<img src={it.image} alt={it.name} className="w-24 h-24 object-cover rounded" />
<div className="flex-1">
<h3 className="text-lg font-medium">{it.name}</h3>
<p className="text-gray-600">₹{it.price}</p>
<div className="mt-2 flex items-center gap-2">
<span className="text-sm text-gray-500">Qty:</span>
<input type="number" min="1" value={it.qty} onChange={(e) => updateQty(it.id, parseInt(e.target.value || '1'))} className="w-20 border rounded px-2 py-1" />
<button onClick={() => removeItem(it.id)} className="ml-4 text-red-600">Remove</button>
</div>
</div>
<div className="font-semibold">₹{it.price * it.qty}</div>
</div>
))}
</div>


<aside className="border rounded-lg p-4 h-fit bg-white">
<h4 className="text-lg font-semibold mb-3">Order Summary</h4>
<div className="flex justify-between mb-2"><span>Items</span><span>{totals.count}</span></div>
<div className="flex justify-between font-semibold text-xl"><span>Total</span><span>₹{totals.amount}</span></div>
<button onClick={() => navigate('/checkout')} className="mt-6 w-full px-4 py-3 bg-indigo-600 text-white rounded">Proceed to Checkout</button>
</aside>
</div>
</div>
);
}