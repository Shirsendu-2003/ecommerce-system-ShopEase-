// -------------------- src/pages/ContactUs.jsx --------------------
import React, { useState } from 'react';


export default function ContactUs() {
const [form, setForm] = useState({ name: '', email: '', message: '' });
const [sent, setSent] = useState(false);
const onChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));
const onSubmit = (e) => { e.preventDefault(); setSent(true); };


if (sent) return (
<div className="container mx-auto px-6 py-10 text-center">
<h2 className="text-2xl font-semibold mb-2">Thanks — we received your message!</h2>
<p className="text-gray-600">We'll get back to you soon.</p>
</div>
);


return (
<div className="container mx-auto px-6 py-10">
<h1 className="text-3xl font-bold mb-4">Contact Us</h1>
<form onSubmit={onSubmit} className="max-w-xl space-y-4">
<input name="name" placeholder="Your name" value={form.name} onChange={onChange} required className="w-full border rounded px-3 py-2" />
<input name="email" type="email" placeholder="Your email" value={form.email} onChange={onChange} required className="w-full border rounded px-3 py-2" />
<textarea name="message" rows="6" placeholder="Message" value={form.message} onChange={onChange} required className="w-full border rounded px-3 py-2" />
<button className="px-6 py-3 bg-indigo-600 text-white rounded">Send</button>
</form>
</div>
);
}