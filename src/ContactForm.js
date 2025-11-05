import React, { useState } from 'react';

function ContactForm(){
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [msg, setMsg] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if(!name || !email || !subject || !msg){
      alert('Please fill all the fields before submitting!');
      return;
    }
    alert(`Name: ${name}\nEmail: ${email}\nSubject: ${subject}\nMessage: ${msg}`);
    setName(''); setEmail(''); setSubject(''); setMsg('');
  }

  return (
    <section id="contact" className="py-16 bg-white text-center">
      <h2 className="text-2xl font-semibold mb-3">Contact Us</h2>
      <p className="text-gray-500 mb-8">Drop us a quick message!!</p>

      <form onSubmit={handleSubmit} className="max-w-md mx-auto text-left">
        <input placeholder="Your Name" value={name} onChange={e=>setName(e.target.value)} className="w-full border px-4 py-2 mb-3 rounded" />
        <input placeholder="Your Email" value={email} onChange={e=>setEmail(e.target.value)} className="w-full border px-4 py-2 mb-3 rounded" />
        <input placeholder="Subject" value={subject} onChange={e=>setSubject(e.target.value)} className="w-full border px-4 py-2 mb-3 rounded" />
        <textarea placeholder="Your Message" value={msg} onChange={e=>setMsg(e.target.value)} rows="4" className="w-full border px-4 py-2 mb-3 rounded"></textarea>
        <button type="submit" className="bg-orange-400 text-white px-5 py-2 rounded hover:bg-green-600 w-full">Send Message</button>
      </form>
    </section>
  )
}

export default ContactForm;
