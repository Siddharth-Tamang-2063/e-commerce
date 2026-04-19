import { Heart, ShoppingCart } from "lucide-react";
import React, { useState } from "react";
import img1 from "../assets/img7.jpg";
import img2 from "../assets/img9.jpg";
import img3 from "../assets/img10.jpg";

const BestDeal = () => {
  const products = [
    {
      name: "Wireless Headphones",
      price: 2999,
      originalPrice: 4999,
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80",
    },
    {
      name: "Running Shoes",
      price: 4599,
      originalPrice: 6999,
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80",
    },
    {
      name: "Leather Wallet",
      price: 1299,
      originalPrice: 2199,
      image:
        "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=400&q=80",
    },
    {
      name: "Smart Watch",
      price: 8999,
      originalPrice: 12999,
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80",
    },
    {
      name: "Sunglasses",
      price: 2499,
      originalPrice: 3999,
      image:
        "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=400&q=80",
    },
  ];

  const banners = [img1, img2, img3];
  const [likedItems, setLikedItems] = useState([]);

  const toggleLike = (index) => {
    setLikedItems((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index],
    );
  };

  // CHANGE 1: discount calculator
  const getDiscount = (original, price) =>
    Math.round(((original - price) / original) * 100);

  return (
    <div className="mt-5">
      {/* Header */}
      <div className="flex justify-between px-4 sm:px-10 mb-4 items-center">
        <div className="text-xl sm:text-3xl font-bold">Best Deals</div>
        <button className="text-amber-500 text-sm sm:text-base">
          View All
        </button>
      </div>

      {/* CHANGE 2: responsive grid instead of flex */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mx-4 sm:mx-10">
        {products.map((item, i) => (
          <div
            key={i}
            className="relative group bg-white rounded-xl border border-gray-100 hover:shadow-md transition-all duration-300 overflow-hidden"
          >
            {/* CHANGE 3: discount badge */}
            <div className="absolute left-2 top-2 bg-amber-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full z-10">
              -{getDiscount(item.originalPrice, item.price)}%
            </div>

            {/* Heart Button */}
            <div className="absolute right-2 top-2 bg-black/20 p-1 rounded-full cursor-pointer z-10">
              <Heart
                onClick={() => toggleLike(i)}
                color={likedItems.includes(i) ? "red" : "white"}
                fill={likedItems.includes(i) ? "red" : "transparent"}
                size={18}
              />
            </div>

            {/* Image */}
            <img
              src={item.image}
              alt={item.name}
              loading="lazy"
              className="h-40 sm:h-48 w-full object-cover"
            />

            {/* Info */}
            <div className="p-3">
              <p className="font-medium text-sm text-gray-800 truncate">
                {item.name}
              </p>

              {/* CHANGE 4: original price with strikethrough */}
              <p className="text-xs text-gray-400 line-through">
                Rs {item.originalPrice.toLocaleString()}
              </p>
              <p className="text-amber-500 font-semibold text-sm">
                Rs {item.price.toLocaleString()}
              </p>

              {/* CHANGE 5: Add to cart button appears on hover */}
              <button className="mt-2 w-full flex items-center justify-center gap-1.5 bg-gray-900 text-white text-xs py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 cursor-pointer">
                <ShoppingCart size={13} />
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Banners */}
      {/* CHANGE 6: responsive banner grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mx-4 sm:mx-10 mt-10">
        {banners.map((banner, i) => (
          <div
            key={i}
            className="h-48 sm:h-[30vw] rounded-xl relative bg-cover bg-center hover:scale-[1.02] transition-all duration-300 cursor-pointer overflow-hidden"
            style={{ backgroundImage: `url(${banner})` }}
          >
            {/* CHANGE 7: dark overlay for better button visibility */}
            <div className="absolute inset-0 bg-black/10 rounded-xl" />
            <button className="bg-white/90 hover:bg-white text-black text-sm px-4 py-2 rounded-full absolute bottom-5 left-5 transition-colors duration-200 font-medium">
              Shop Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BestDeal;
