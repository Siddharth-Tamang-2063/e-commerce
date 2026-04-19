import React from "react";
import { ArrowRight } from "lucide-react";

const Officialbrand = () => {
  const brands = [
    {
      name: "Nike",
      tagline: "Just Do It",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg",
    },
    {
      name: "Adidas",
      tagline: "Impossible Is Nothing",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/2/20/Adidas_Logo.svg",
    },
    {
      name: "Apple",
      tagline: "Think Different",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",
    },
    {
      name: "Samsung",
      tagline: "Do What You Can't",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/2/24/Samsung_Logo.svg",
    },
    {
      name: "Nestlé",
      tagline: "Good Food, Good Life",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/e/e6/Nestl%C3%A9.svg",
    },
    {
      name: "Puma",
      tagline: "Forever Faster",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/8/88/Puma_Logo.svg",
    },
    {
      name: "Levi's",
      tagline: "Quality Never Goes Out",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/7/77/Levi%27s_logo.svg",
    },
    {
      name: "Sony",
      tagline: "Make Believe",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/c/ca/Sony_logo.svg",
    },
  ];

  return (
    <div className="mt-10">
      {/* Header */}
      <div className="flex justify-between items-center px-4 sm:px-10 mb-2">
        <div className="text-xl sm:text-3xl font-bold">
          Official Brand Stores
        </div>
        <button className="text-amber-500 text-sm sm:text-base">
          View All
        </button>
      </div>

      {/* CHANGE 1: responsive grid — 1 col mobile, 2 tablet, 4 desktop */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mx-4 sm:mx-10 my-5">
        {brands.map((brand, i) => (
          <div
            key={i}
            className="group flex items-center gap-4 bg-[#FFF0F5]/70 hover:bg-[#FFF0F5] px-5 py-5 rounded-xl cursor-pointer transition-all duration-300 hover:shadow-sm border border-transparent hover:border-pink-100"
          >
            {/* CHANGE 2: fixed logo size from vw to fixed px, white bg circle */}
            <div className="w-14 h-14 flex-shrink-0 rounded-full bg-white flex items-center justify-center p-2 shadow-sm border border-gray-100">
              <img
                src={brand.image}
                alt={brand.name}
                className="w-full h-full object-contain"
              />
            </div>

            <div className="flex-1 min-w-0">
              <div className="text-base font-bold text-gray-900 truncate">
                {brand.name}
              </div>
              {/* CHANGE 3: replaced hardcoded "Delivery within 24hr" with brand tagline */}
              <div className="text-gray-400 text-xs truncate">
                {brand.tagline}
              </div>
              <div className="text-amber-500 text-xs font-medium mt-0.5">
                Delivery within 24hr
              </div>
            </div>

            {/* CHANGE 4: arrow icon appears on hover */}
            <ArrowRight
              size={16}
              className="text-gray-300 group-hover:text-amber-500 group-hover:translate-x-1 transition-all duration-300 flex-shrink-0"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Officialbrand;
