// -------------------- src/context/CartContext.jsx --------------------
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';


const CartContext = createContext();


export function CartProvider({ children }) {
const [items, setItems] = useState(() => {
try {
const raw = localStorage.getItem('cart-items');
return raw ? JSON.parse(raw) : [];
} catch (e) {
return [];
}
});


useEffect(() => {
localStorage.setItem('cart-items', JSON.stringify(items));
}, [items]);


const addItem = (product, qty = 1) => {
setItems((prev) => {
const found = prev.find((p) => p.id === product.id);
if (found) {
return prev.map((p) => (p.id === product.id ? { ...p, qty: p.qty + qty } : p));
}
return [...prev, { ...product, qty }];
});
};


const updateQty = (id, qty) => {
setItems((prev) => prev.map((p) => (p.id === id ? { ...p, qty: Math.max(1, qty) } : p)));
};


const removeItem = (id) => setItems((prev) => prev.filter((p) => p.id !== id));
const clear = () => setItems([]);


const totals = useMemo(() => {
const count = items.reduce((s, it) => s + it.qty, 0);
const amount = items.reduce((s, it) => s + it.qty * it.price, 0);
return { count, amount };
}, [items]);


return (
<CartContext.Provider value={{ items, addItem, updateQty, removeItem, clear, totals }}>
{children}
</CartContext.Provider>
);
}


export const useCart = () => useContext(CartContext);