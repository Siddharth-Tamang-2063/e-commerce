import React, { useState } from "react";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const links = ["Home", "Shop", "About Us", "Contact"];
  const categories = ["Fashion", "Accessories", "Laptops", "Cameras"];
  const policies = ["Privacy Policy", "Terms of Service"];

  const contacts = [
    { emoji: "📧", text: "support@vibeshop.com" },
    { emoji: "📞", text: "+1 (800) 123-4567" },
    { emoji: "📍", text: "New York, USA" },
  ];

  const socials = ["Instagram", "Twitter", "Youtube"];

  const handleSubscribe = () => {
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="bg-[#FFF0F5]/30 mt-10 px-4 sm:px-10 pt-10 pb-6 border-t border-[#FFF0F5]">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
        {/* Brand */}
        <div className="lg:col-span-2 flex flex-col gap-3">
          {/* brand name in gold */}
          <h2 className="text-2xl font-bold text-amber-500">VibeShop</h2>
          <p className="text-sm text-gray-600 leading-relaxed max-w-[220px]">
            Your one-stop destination for fashion, accessories, and the latest
            tech.
          </p>
          {/* Socials — dark bg, white text */}
          <div className="flex gap-3 mt-2">
            {socials.map((label) => (
              <button
                key={label}
                className="px-3 py-1 rounded-full bg-gray-900 hover:bg-amber-500 text-white text-xs font-medium transition-all duration-200"
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-3">
          <h3 className="font-semibold text-gray-900">Quick Links</h3>
          <ul className="flex flex-col gap-2 text-sm text-gray-600">
            {links.map((item, i) => (
              <li
                key={i}
                className="hover:text-amber-500 hover:translate-x-1 transition-all duration-200 cursor-pointer w-fit"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Categories */}
        <div className="flex flex-col gap-3">
          <h3 className="font-semibold text-gray-900">Categories</h3>
          <ul className="flex flex-col gap-2 text-sm text-gray-600">
            {categories.map((item, i) => (
              <li
                key={i}
                className="hover:text-amber-500 hover:translate-x-1 transition-all duration-200 cursor-pointer w-fit"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="flex flex-col gap-3">
          <h3 className="font-semibold text-gray-900">Contact Us</h3>
          <ul className="flex flex-col gap-3 text-sm text-gray-600">
            {contacts.map(({ emoji, text }, i) => (
              <li key={i} className="flex items-center gap-2">
                <span>{emoji}</span>
                {text}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Newsletter */}
      <div className="bg-[#FFF0F5]/60 border border-[#f5d0dc] rounded-xl px-5 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <p className="font-semibold text-gray-900 text-sm">
            Stay in the loop
          </p>
          <p className="text-xs text-gray-500 mt-0.5">
            Get the latest deals and offers in your inbox.
          </p>
        </div>
        {subscribed ? (
          <p className="text-amber-500 text-sm font-medium">
            Thanks for subscribing! 🎉
          </p>
        ) : (
          <div className="flex w-full sm:w-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="border border-gray-300 rounded-l-lg px-3 py-2 text-sm outline-none w-full sm:w-56 focus:border-amber-400 transition-colors"
            />
            <button
              onClick={handleSubscribe}
              className="bg-gray-900 hover:bg-amber-500 text-white px-4 py-2 rounded-r-lg text-sm transition-colors whitespace-nowrap"
            >
              Subscribe
            </button>
          </div>
        )}
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-200 pt-5 flex flex-col sm:flex-row justify-between items-center gap-3">
        <p className="text-sm text-gray-500">
          © 2024 VibeShop. All rights reserved.
        </p>
        <div className="flex gap-4 text-sm text-gray-500">
          {policies.map((item, i) => (
            <span
              key={i}
              className="hover:text-amber-500 cursor-pointer transition-colors"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
