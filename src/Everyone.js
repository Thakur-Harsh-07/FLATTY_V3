import React from "react";
import EmailInvite from "./components/Invite";

function FlattyForEveryone() {

  return (
    <section className="bg-gradient-to-b from-gray-50 to-gray-100 py-24 px-6">
      <div className="max-w-6xl mx-auto flex flex-col-reverse lg:flex-row items-center gap-16">
        <div className="lg:w-1/2 text-center lg:text-left space-y-5 animate-fadeIn">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800 leading-tight">
            Flatty is for Everyone
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            Whether you're a developer, designer, or someone exploring the web,
            Flatty helps you build elegant landing pages effortlessly.
            Clean design, smooth experience, and responsive layout — made for everyone.
          </p>

          <p className="text-gray-500 italic">
            “Simple ideas make beautiful things.”
          </p>

          <EmailInvite/>
          
        </div>

        <div className="lg:w-1/2 flex justify-center">
          <img
            src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=880" 
            alt="Mobile phone mockup"
            className="w-64 sm:w-72 lg:w-96 drop-shadow-2xl rounded-3xl border border-gray-200 animate-float"
          />
        </div>
      </div>
    </section>
  );
}

export default FlattyForEveryone;
