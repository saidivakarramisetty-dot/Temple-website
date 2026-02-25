"use client";
import React, { useState } from 'react';

// --- DATA ---
const SEVAS = [
  { id: 1, name: "Palaki Seva", price: 501, desc: "Lord's procession in a sacred palanquin." },
  { id: 2, name: "Vadamala Pooja", price: 251, desc: "Garland of 108 vadas offered to Hanuman ji." },
  { id: 3, name: "Nitya Gotra Namalu", price: 101, desc: "Daily Archana based on your family lineage." },
  { id: 4, name: "Gumadikaya Pooja", price: 151, desc: "Pumpkin ritual for removing obstacles." },
  { id: 5, name: "Vahana Pooja", price: 201, desc: "Blessings for new 2/4 wheeler vehicles." },
  { id: 6, name: "Yantras", price: 1001, desc: "Consecrated silver/copper yantras for home." },
];

export default function TempleWebsite() {
  const [form, setForm] = useState({ name: '', gotram: '', type: 'Palaki Seva', price: 501 });
  const [loading, setLoading] = useState(false);

  // --- PAYMENT LOGIC ---
  const handlePayment = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          devoteeName: form.name, 
          gotram: form.gotram, 
          poojaType: form.type, 
          amount: form.price 
        }),
      });
      
      const data = await res.json();

      const options = {
        key: "YOUR_RAZORPAY_KEY", 
        amount: form.price * 100,
        currency: "INR",
        name: "Anjenya Swamy Temple",
        description: `Booking for ${form.type}`,
        order_id: data.orderId,
        handler: function (response) {
          alert(`Success! Payment ID: ${response.razorpay_payment_id}`);
        },
        prefill: { name: form.name },
        theme: { color: "#ea580c" } 
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error("Payment failed", error);
      alert("Payment initialization failed. Check your API.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-stone-50 min-h-screen font-sans scroll-smooth">
      
      {/* 1. HERO SECTION */}
      <nav className="bg-orange-800 text-white p-4 sticky top-0 z-50 shadow-md">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold">Anjenya Swamy Temple</h1>
          <div className="space-x-6 hidden md:block">
            <a href="#history" className="hover:text-orange-300">History</a>
            <a href="#sevas" className="hover:text-orange-300">Sevas</a>
            <a href="#booking" className="hover:text-orange-300">Book Online</a>
            <a href="#contact" className="hover:text-orange-300">Contact</a>
          </div>
        </div>
      </nav>

      <header className="h-[60vh] bg-orange-700 flex flex-col items-center justify-center text-center px-4 relative">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative z-10">
          <h2 className="text-5xl md:text-7xl font-serif text-white mb-4">Jai Bajrang Bali</h2>
          <p className="text-orange-100 text-xl italic max-w-2xl">Experience the divine grace and eternal strength of Lord Anjenya Swamy</p>
          <a href="#booking" className="mt-8 inline-block bg-yellow-500 text-orange-950 font-bold py-3 px-10 rounded-full shadow-lg hover:bg-yellow-400 transition">Book Pooja</a>
        </div>
      </header>

      {/* 2. HISTORY SECTION */}
      <section id="history" className="py-20 max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h3 className="text-3xl font-serif font-bold text-orange-800 mb-6">Temple History (Sthala Purana)</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            Legend states that this temple dates back to the Treta Yuga. It is believed that Lord Hanuman rested here while 
            carrying the Sanjeevani mountain. The idol is unique as it faces South, known as 'Dakshinamukha Anjenya', 
            granting devotees courage and protection.
          </p>
          <p className="text-gray-700 leading-relaxed">
            The temple was renovated by local kings in the 16th century and has since become a mahakshetra for devotees across the world.
          </p>
        </div>
        <div className="bg-orange-200 h-80 rounded-2xl shadow-xl flex items-center justify-center text-orange-800 italic">
          [Image of Ancient Temple Architecture]
        </div>
      </section>

      {/* 3. SEVA LIST */}
      <section id="sevas" className="py-20 bg-orange-100">
        <div className="max-w-6xl mx-auto px-6">
          <h3 className="text-3xl font-serif font-bold text-orange-800 text-center mb-12">Nitya Sevas & Offerings</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SEVAS.map((s) => (
              <div key={s.id} className="bg-white p-6 rounded-lg shadow border-l-4 border-orange-600">
                <h4 className="font-bold text-lg text-orange-900">{s.name}</h4>
                <p className="text-gray-600 text-sm my-2">{s.desc}</p>
                <p className="text-orange-700 font-bold">₹{s.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. BOOKING & PAYMENT SECTION */}
      <section id="booking" className="py-20 px-6">
        <div className="max-w-xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden border border-orange-100">
          <div className="bg-orange-600 p-6 text-white text-center">
            <h3 className="text-2xl font-bold">Digital Pooja Booking</h3>
            <p>Pay securely via UPI, Debit or Credit Card</p>
          </div>
          <form className="p-8 space-y-4" onSubmit={handlePayment}>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Devotee Name</label>
              <input required type="text" className="w-full p-3 border rounded focus:ring-2 focus:ring-orange-500 outline-none" 
                onChange={(e) => setForm({...form, name: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Gotram (Optional)</label>
              <input type="text" className="w-full p-3 border rounded focus:ring-2 focus:ring-orange-500 outline-none" 
                onChange={(e) => setForm({...form, gotram: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Select Seva</label>
              <select className="w-full p-3 border rounded bg-white" onChange={(e) => {
                const s = SEVAS.find(x => x.name === e.target.value);
                setForm({...form, type: s.name, price: s.price});
              }}>
                {SEVAS.map(s => <option key={s.id} value={s.name}>{s.name} (₹{s.price})</option>)}
              </select>
            </div>
            <button disabled={loading} className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-4 rounded-lg shadow-lg transition duration-300">
              {loading ? "Processing..." : `Confirm & Pay ₹${form.price}`}
            </button>
          </form>
        </div>
      </section>

      {/* 5. CONTACT US */}
      <footer id="contact" className="bg-stone-900 text-stone-300 py-16 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
          <div>
            <h4 className="text-white font-bold mb-4">Temple Address</h4>
            <p>1-108 Hanuman Junction,</p>
            <p>Amaravati, Andhra Pradesh 522020</p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Timings</h4>
            <p>Morning: 06:00 AM - 12:30 PM</p>
            <p>Evening: 04:30 PM - 08:30 PM</p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Helpdesk</h4>
            <p>📞 +91 88888 77777</p>
            <p>📧 support@anjenyatemple.org</p>
          </div>
        </div>
        <div className="text-center mt-12 border-t border-stone-800 pt-8 text-sm">
          © 2026 Sri Anjenya Swamy Temple Trust. Built with devotion.
        </div>
      </footer>
    </div>
  );
}