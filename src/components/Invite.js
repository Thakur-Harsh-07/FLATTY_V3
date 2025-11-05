import React, { useState } from "react";

function EmailInvite() {
  const [email, setEmail] = useState("");

  const handleInvite = () => {
    if (!email) {
      alert("Please enter your email address!");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; 
    if (!emailPattern.test(email)) {
      alert("Please enter a valid email address!");
      return;
    }

    alert("Invite request sent successfully!");
    setEmail("");
  };

  return (
    <div className="mt-8 flex justify-center lg:justify-start">
      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter your email address"
        className="px-4 py-3 w-64 sm:w-72 rounded-l-md text-gray-700 border border-gray-300 focus:ring-2 focus:ring-orange-300 outline-none"
      />
      <button
        onClick={handleInvite}
        className="bg-orange-400 px-5 py-3 rounded-r-md text-white font-medium hover:bg-orange-500 transition"
      >
        Invite Me!
      </button>
    </div>
  );
}

export default EmailInvite;
