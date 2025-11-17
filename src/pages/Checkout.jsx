// -------------------- src/pages/Checkout.jsx --------------------
import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';


export default function Checkout() {
const { items, totals, clear } = useCart();
const navigate = useNavigate();
const [form, setForm] = useState({ name: '', email: '', address: '', city: '', zip: '', payment: 'cod' });


const onChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));
const onSubmit = (e) => {
e.preventDefault();
const orderNo = 'ORD-' + Math.floor(Math.random() * 1_000_000);
clear();
navigate('/order-confirmation', { state: { orderNo, amount: totals.amount } });
};


if (items.length === 0) return <div className="container mx-auto px-6 py-10">Your cart is empty.</div>;


return (
<div className="container mx-auto px-6 py-10 grid lg:grid-cols-3 gap-8">
<form onSubmit={onSubmit} className="lg:col-span-2 space-y-4 bg-white p-6 rounded shadow">
<h2 className="text-2xl font-semibold">Shipping & Payment</h2>
<input name="name" placeholder="Full name" value={form.name} onChange={onChange} required className="w-full border rounded px-3 py-2" />
<input name="email" type="email" placeholder="Email" value={form.email} onChange={onChange} required className="w-full border rounded px-3 py-2" />
<input name="address" placeholder="Address" value={form.address} onChange={onChange} required className="w-full border rounded px-3 py-2" />
<div className="grid grid-cols-2 gap-4">
<input name="city" placeholder="City" value={form.city} onChange={onChange} required className="border rounded px-3 py-2" />
<input name="zip" placeholder="ZIP" value={form.zip} onChange={onChange} required className="border rounded px-3 py-2" />
</div>
<div className="flex items-center gap-4">
<label className="flex items-center gap-2"><input type="radio" name="payment" value="cod" checked={form.payment==='cod'} onChange={onChange} /> Cash on Delivery</label>
<label className="flex items-center gap-2"><input type="radio" name="payment" value="card" checked={form.payment==='card'} onChange={onChange} /> Card (mock)</label>
</div>
<button className="px-6 py-3 bg-indigo-600 text-white rounded">Place Order</button>
</form>


<aside className="border rounded-lg p-4 h-fit bg-white">
<h4 className="text-lg font-semibold mb-3">Order Summary</h4>
<ul className="space-y-2">
{items.map(it => (
<li key={it.id} className="flex justify-between"><span>{it.name} × {it.qty}</span><span>₹{it.price * it.qty}</span></li>
))}
</ul>
<div className="mt-4 flex justify-between font-semibold text-xl"><span>Total</span><span>₹{totals.amount}</span></div>
</aside>
</div>
);
}