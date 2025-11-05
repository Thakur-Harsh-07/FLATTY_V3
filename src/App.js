import React from 'react';
import NavBar from './NavBar';
import Hero from './Hero';
import Features from './Features';
import Team from './Team';
import ContactForm from './ContactForm';
import Footer from './Footer';
import Everone from './Everyone'

function App(){
  return (
    <div>
      <NavBar />
      <Hero />
      <Features />
      <Everone/>
      <Team />
      <ContactForm />
      <Footer />
    </div>
  )
}

export default App;
