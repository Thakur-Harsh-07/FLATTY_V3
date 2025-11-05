import React from 'react';
import EmailInvite from './components/Invite';

function Hero(){
  return (
    <section className="bg-sky-500 text-white py-20 px-6 text-center min-h-[70vh] flex items-center">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-4xl font-bold mb-3">Make your landing page look really good.</h2>
        <p className="text-blue-100">Simple, clean and effective page made using React and Tailwind CSS.</p>

        <EmailInvite/>
      </div>
    </section>
  )
}

export default Hero;
