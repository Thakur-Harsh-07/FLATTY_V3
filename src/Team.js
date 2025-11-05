import React from 'react';

function Team(){
  const people = [
    {name:'Aryan Pathak', role:'Developer'},
    {name:'Aryan Pathak', role:'Project Lead'},
    {name:'Aryan Pathak', role:'Designer'},
  ]

  return (
    <section id="team" className="py-16 bg-gray-50 text-center">
      <h2 className="text-3xl font-semibold mb-2">Our Awesome Team. Design Lovers.</h2>
      <p className="text-gray-500 mb-8">We love building cool things with clean design.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-5xl mx-auto px-6">
        {people.map((p, i) => (
          <div key={i} className="bg-white p-6 rounded-md shadow-sm hover:shadow-md transition">
            <div className="w-24 h-24 rounded-full bg-green-400 mx-auto flex items-center justify-center text-white text-xl font-bold mb-3">
              {p.name.split(' ').map(n=>n[0]).join('')}
            </div>
            <h3 className="font-semibold">{p.name}</h3>
            <p className="text-gray-500 text-sm">{p.role}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Team;
