import React from "react";
import { ShoppingCart } from "lucide-react";

const accessoriesProducts = [
  {
    name: "Classic Watch",
    price: 4999,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=200&fit=crop",
  },
  {
    name: "Wireless Headphones",
    price: 2999,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=200&fit=crop",
  },
  {
    name: "Running Sneakers",
    price: 3499,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=200&fit=crop",
  },
  {
    name: "Laptop Pro",
    price: 89999,
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300&h=200&fit=crop",
  },
  {
    name: "Digital Camera",
    price: 34999,
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=300&h=200&fit=crop",
  },
];

const fashionProducts = [
  {
    name: "Floral Dress",
    price: 1999,
    image:
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=300&h=200&fit=crop",
  },
  {
    name: "Denim Jacket",
    price: 3499,
    image:
      "https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=300&h=200&fit=crop",
  },
  {
    name: "Leather Handbag",
    price: 4999,
    image:
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=300&h=200&fit=crop",
  },
  {
    name: "Sunglasses",
    price: 1299,
    image:
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=300&h=200&fit=crop",
  },
  {
    name: "Ankle Boots",
    price: 5999,
    image:
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=300&h=200&fit=crop",
  },
];

// CHANGE 1: single reusable component instead of two identical ones
const ProductSection = ({ title, products }) => {
  return (
    <div className="mx-4 sm:mx-10 mt-6">
      <div className="bg-[#FFF0F5]/70 rounded-xl p-4 sm:p-5">
        {/* Header */}
        <div className="flex justify-between items-center py-2 mb-3">
          <div className="text-xl sm:text-3xl font-bold">{title}</div>
          <button className="text-amber-500 text-sm sm:text-base">
            View All
          </button>
        </div>

        {/* CHANGE 2: responsive grid instead of flex */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {products.map((item, i) => (
            // CHANGE 3: added key prop
            <div
              key={i}
              className="group flex flex-col items-center bg-white rounded-xl hover:shadow-md transition-all duration-300 overflow-hidden cursor-pointer"
            >
              {/* CHANGE 4: fixed image sizing, removed vw units */}
              <div className="w-full overflow-hidden">
                <img
                  className="w-full h-36 sm:h-44 object-cover object-center group-hover:scale-105 transition-transform duration-300"
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                />
              </div>

              <div className="p-3 w-full text-center">
                <p className="text-sm font-medium text-gray-800 truncate">
                  {item.name}
                </p>
                {/* CHANGE 5: added price */}
                <p className="text-amber-500 font-semibold text-sm mt-0.5">
                  Rs {item.price.toLocaleString()}
                </p>
                {/* CHANGE 6: add to cart button on hover */}
                <button className="mt-2 w-full flex items-center justify-center gap-1.5 bg-gray-900 text-white text-xs py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <ShoppingCart size={13} />
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// CHANGE 7: both components now just pass props to ProductSection
const Accessories = () => (
  <ProductSection title="Laptop & Accessories" products={accessoriesProducts} />
);

const ItemsFashion = () => (
  <ProductSection title="Fashion & Style" products={fashionProducts} />
);

export { ItemsFashion };
export { Accessories };
