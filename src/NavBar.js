import React, {useState} from 'react';
import { Menu } from 'lucide-react';

function NavBar(){
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow">
      <div className="max-w-6xl mx-auto px-5 py-1 flex items-center justify-between">
        <h1 className=" font-extrabold text-2xl">FLATTY</h1>

        <div className="hidden md:flex space-x-6 text-gray-600">
          <a href="#features" className="hover:text-black">Features</a>
          <a href="#team" className="hover:text-black">Team</a>
          <a href="#contact" className="hover:text-black">Contact</a>
        </div>

        <div className="md:hidden cursor-pointer" onClick={() => setMenuOpen(!menuOpen)}>
          <Menu />
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden px-5 pb-3">
          <a href="#features" className="block py-1">Features</a>
          <a href="#team" className="block py-1">Team</a>
          <a href="#contact" className="block py-1">Contact</a>
        </div>
      )}
    </nav>
  )
}

export default NavBar;
