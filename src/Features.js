import React from 'react';
import { Globe, Mail, FileText } from 'lucide-react';

function Features(){
  const list = [
    {icon: <Globe />, title: 'Browser Compatibility', desc: 'Works perfectly on all modern browsers.'},
    {icon: <Mail />, title: 'Email Campaigns', desc: 'Quick setup and easy to manage.'},
    {icon: <FileText />, title: 'Gather Your Notes', desc: 'Keep all your notes in one place.'},
  ];

  return (
    <section id="features" className="py-16 bg-white text-center">
      <h2 className="text-3xl font-semibold mb-2">Your Landing Page Looks Wonderful Now.</h2>
      <p className="text-gray-500 mb-8">It’s a long established fact that a reader will be distracted by readable content.</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto px-6">
        {list.map((f, i) => (
          <div key={i} className="bg-gray-50 p-6 rounded-md shadow hover:shadow-md transition">
            <div className="text-green-500 mb-4 flex justify-center">{f.icon}</div>
            <h3 className="font-semibold text-xl mb-2">{f.title}</h3>
            <p className="text-gray-500">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Features;
