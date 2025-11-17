// -------------------- src/App.js --------------------
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';


import Home from './pages/Home';
import Products from './pages/Products';
import ProductView from './pages/ProductView';
import Category from './pages/Category';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderConfirmation from './pages/OrderConfirmation';
import AboutUs from './pages/AboutUs';
import ContactUs from './pages/ContactUs';
import Search from './pages/Search';


import { CartProvider } from './context/CartContext';


export default function App() {
return (
<CartProvider>
<Router>
<ScrollToTop />
<div className="flex flex-col min-h-screen">
<Navbar />
<main className="flex-grow bg-gray-50">
<Routes>
<Route path="/" element={<Home />} />
<Route path="/products" element={<Products />} />
<Route path="/products/:id" element={<ProductView />} />
<Route path="/category/:slug" element={<Category />} />
<Route path="/cart" element={<Cart />} />
<Route path="/checkout" element={<Checkout />} />
<Route path="/order-confirmation" element={<OrderConfirmation />} />
<Route path="/about" element={<AboutUs />} />
<Route path="/contact" element={<ContactUs />} />
<Route path="/search" element={<Search />} />
</Routes>
</main>
<Footer />
</div>
</Router>
</CartProvider>
);
}