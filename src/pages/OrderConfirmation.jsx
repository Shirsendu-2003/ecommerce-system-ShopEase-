// -------------------- src/pages/OrderConfirmation.jsx --------------------
import React from 'react';
import { useLocation, Link } from 'react-router-dom';


export default function OrderConfirmation() {
const { state } = useLocation();
const orderNo = state?.orderNo || 'ORD-UNKNOWN';
const amount = state?.amount || 0;


return (
<div className="container mx-auto px-6 py-16 text-center">
<h2 className="text-3xl font-bold mb-4">🎉 Order Confirmed</h2>
<p className="text-gray-700 mb-2">Order No: <strong>{orderNo}</strong></p>
<p className="text-gray-700 mb-8">Amount: <strong>₹{amount}</strong></p>
<Link to="/products" className="px-6 py-3 bg-indigo-600 text-white rounded">Continue Shopping</Link>
</div>
);
}