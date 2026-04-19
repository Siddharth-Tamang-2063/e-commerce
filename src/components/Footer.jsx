import React, { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Instagram,
  Twitter,
  Facebook,
  Youtube,
} from "lucide-react";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const links = ["Home", "Shop", "About Us", "Contact"];
  const categories = ["Fashion", "Accessories", "Laptops", "Cameras"];
  const policies = ["Privacy Policy", "Terms of Service"];

  // CHANGE 1: contact as array with icons
  const contacts = [
    { icon: Mail, text: "support@vibeshop.com" },
    { icon: Phone, text: "+1 (800) 123-4567" },
    { icon: MapPin, text: "New York, USA" },
  ];

  // CHANGE 2: social media links
  const socials = [
    { icon: Instagram, label: "Instagram" },
    { icon: Twitter, label: "Twitter" },
    { icon: Facebook, label: "Facebook" },
    { icon: Youtube, label: "Youtube" },
  ];

  const handleSubscribe = () => {
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="bg-[#FFF0F5]/30 mt-10 px-4 sm:px-10 pt-10 pb-6 border-t border-pink-100">
      {/* CHANGE 3: responsive grid instead of flex-wrap */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
        {/* Brand — spans 2 cols on large */}
        <div className="lg:col-span-2 flex flex-col gap-3">
          <h2 className="text-2xl font-bold text-pink-500">VibeShop</h2>
          <p className="text-sm text-gray-500 leading-relaxed max-w-[220px]">
            Your one-stop destination for fashion, accessories, and the latest
            tech.
          </p>
          {/* CHANGE 4: social icons */}
          <div className="flex gap-3 mt-2">
            {socials.map(({ icon: Icon, label }) => (
              <button
                key={label}
                aria-label={label}
                className="w-8 h-8 rounded-full bg-pink-100 hover:bg-pink-500 text-pink-500 hover:text-white flex items-center justify-center transition-all duration-200"
              >
                <Icon size={15} />
              </button>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-3">
          <h3 className="font-semibold text-gray-700">Quick Links</h3>
          <ul className="flex flex-col gap-2 text-sm text-gray-500">
            {links.map((item, i) => (
              <li
                key={i}
                className="hover:text-pink-500 hover:translate-x-1 transition-all duration-200 cursor-pointer w-fit"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Categories */}
        <div className="flex flex-col gap-3">
          <h3 className="font-semibold text-gray-700">Categories</h3>
          <ul className="flex flex-col gap-2 text-sm text-gray-500">
            {categories.map((item, i) => (
              <li
                key={i}
                className="hover:text-pink-500 hover:translate-x-1 transition-all duration-200 cursor-pointer w-fit"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="flex flex-col gap-3">
          <h3 className="font-semibold text-gray-700">Contact Us</h3>
          <ul className="flex flex-col gap-3 text-sm text-gray-500">
            {contacts.map(({ icon: Icon, text }, i) => (
              <li key={i} className="flex items-center gap-2">
                <Icon size={14} className="text-pink-400 flex-shrink-0" />
                {text}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* CHANGE 5: newsletter as full-width banner */}
      <div className="bg-pink-50 border border-pink-100 rounded-xl px-5 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <p className="font-semibold text-gray-700 text-sm">
            Stay in the loop
          </p>
          <p className="text-xs text-gray-400 mt-0.5">
            Get the latest deals and offers in your inbox.
          </p>
        </div>
        {subscribed ? (
          <p className="text-pink-500 text-sm font-medium">
            Thanks for subscribing! 🎉
          </p>
        ) : (
          <div className="flex w-full sm:w-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="border border-pink-200 rounded-l-lg px-3 py-2 text-sm outline-none w-full sm:w-56 focus:border-pink-400 transition-colors"
            />
            <button
              onClick={handleSubscribe}
              className="bg-pink-500 text-white px-4 py-2 rounded-r-lg text-sm hover:bg-pink-600 transition-colors whitespace-nowrap"
            >
              Subscribe
            </button>
          </div>
        )}
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-pink-100 pt-5 flex flex-col sm:flex-row justify-between items-center gap-3">
        <p className="text-sm text-gray-400">
          © 2024 VibeShop. All rights reserved.
        </p>
        <div className="flex gap-4 text-sm text-gray-400">
          {policies.map((item, i) => (
            <span
              key={i}
              className="hover:text-pink-500 cursor-pointer transition-colors"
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
