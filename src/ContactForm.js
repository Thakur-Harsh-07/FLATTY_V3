import React, { useState } from 'react';

function ContactForm(){
 const[formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    msg: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, subject, msg } = formData;
    if(!name || !email || !subject || !msg){
      alert('Please fill all the fields before submitting!');
      return;
    }
    alert(`Name: ${name}\nEmail: ${email}\nSubject: ${subject}\nMessage: ${msg}`);
    setFormData({
      name: '',
      email: '',
      subject: '',
      msg: ''
    });
  }

  return (
    <section id="contact" className="py-16 bg-white text-center">
      <h2 className="text-2xl font-semibold mb-3">Contact Us</h2>
      <p className="text-gray-500 mb-8">Drop us a quick message!!</p>

      <form onSubmit={handleSubmit} className="max-w-md mx-auto text-left">

        <input placeholder="Your Name" 
        name='name'
        value={formData.name}
        onChange={handleChange}
        className="w-full border px-4 py-2 mb-3 rounded" />

        <input placeholder="Your Email" 
        name='email'
        value={formData.email} 
        onChange={handleChange} 
        className="w-full border px-4 py-2 mb-3 rounded" />

        <input placeholder="Subject" 
        name='subject'
        value={formData.subject}
        onChange={handleChange}
        className="w-full border px-4 py-2 mb-3 rounded" />

        <textarea placeholder="Your Message"
        name='msg'
         value={formData.msg} 
         onChange={handleChange}
         rows="4" className="w-full border px-4 py-2 mb-3 rounded">

        </textarea>
        <button type="submit" className="bg-orange-400 text-white px-5 py-2 rounded hover:bg-green-600 w-full">Send Message</button>
      </form>
    </section>
  )
}

export default ContactForm;
