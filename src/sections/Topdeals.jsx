import { Heart, ShoppingCart } from "lucide-react";
import React, { useState } from "react";

const Topdeals = () => {
  const products = [
    {
      name: "Gaming Keyboard RGB",
      price: 3499,
      originalPrice: 5499,
      image:
        "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=400&q=80",
    },
    {
      name: "Casual Sneakers",
      price: 5299,
      originalPrice: 7999,
      image:
        "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=400&q=80",
    },
    {
      name: "Coffee Maker",
      price: 6999,
      originalPrice: 9999,
      image:
        "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=400&q=80",
    },
    {
      name: "Travel Bag",
      price: 4299,
      originalPrice: 6499,
      image:
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=400&q=80",
    },
    {
      name: "Ceramic Plant Pot",
      price: 899,
      originalPrice: 1499,
      image:
        "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=400&q=80",
    },
  ];

  const [likedItems, setLikedItems] = useState([]);

  const toggleLike = (index) => {
    setLikedItems((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index],
    );
  };

  const getDiscount = (original, price) =>
    Math.round(((original - price) / original) * 100);

  return (
    <div className="mt-10">
      {/* Header */}
      <div className="flex justify-between px-4 sm:px-10 mb-4 items-center">
        <div className="text-xl sm:text-3xl font-bold">Top Deals</div>
        <button className="text-amber-500 text-sm sm:text-base">
          View All
        </button>
      </div>

      {/* Products */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mx-4 sm:mx-10">
        {products.map((item, i) => (
          <div
            key={i}
            className="relative group bg-white rounded-xl border border-gray-100 hover:shadow-md transition-all duration-300 overflow-hidden"
          >
            {/* Discount Badge */}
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
              <p className="text-xs text-gray-400 line-through">
                Rs {item.originalPrice.toLocaleString()}
              </p>
              <p className="text-amber-500 font-semibold text-sm">
                Rs {item.price.toLocaleString()}
              </p>

              {/* Add to Cart — visible on hover */}
              <button className="mt-2 w-full flex items-center justify-center gap-1.5 bg-gray-900 text-white text-xs py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 cursor-pointer">
                <ShoppingCart size={13} />
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Topdeals;
