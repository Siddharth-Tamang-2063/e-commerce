import React, { useMemo, useState } from "react";
import Navbar from "../components/Navbar";
import { ChevronDown, ListFilter } from "lucide-react";
import products from "../Products/products";
import usecart from "../Products/cart";

const Products = () => {
  const categories = ["Electronics", "Fashion", "Sports", "Home", "Beauty"];
  const priceRange = [
    "Under Rs 1000",
    "Rs 1000-3000",
    "Rs 3000-6000",
    "Above Rs 6000",
  ];
  const brands = ["Nike", "Apple", "Samsung"];

  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedPrices, setSelectedPrices] = useState([]);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [showSort, setShowSort] = useState(false);
  const [sortBy, setSortBy] = useState("Featured");

  const cart = usecart((state) => state.cart);
  const addCart = usecart((state) => state.addCart);

  const sortedProducts = useMemo(() => {
    let copy = [...products];

    if (selectedCategory) {
      copy = copy.filter((p) => p.category === selectedCategory);
    }

    if (selectedBrands.length > 0) {
      copy = copy.filter((p) => selectedBrands.includes(p.brand));
    }

    if (selectedPrices.length > 0) {
      copy = copy.filter((p) =>
        selectedPrices.some((range) => {
          if (range === "Under Rs 1000") return p.price < 1000;
          if (range === "Rs 1000-3000")
            return p.price >= 1000 && p.price <= 3000;
          if (range === "Rs 3000-6000")
            return p.price >= 3000 && p.price <= 6000;
          if (range === "Above Rs 6000") return p.price > 6000;
          return true;
        }),
      );
    }

    if (sortBy === "Price: Low to High")
      return copy.sort((a, b) => a.price - b.price);
    if (sortBy === "Price: High to Low")
      return copy.sort((a, b) => b.price - a.price);
    return copy;
  }, [selectedCategory, selectedBrands, selectedPrices, sortBy]);

  return (
    <div className="pt-34">
      <Navbar />
      <div className="flex mx-10">
        {/* Filter */}
        <div className="filter min-h-screen w-1/4 bg-white border-r border-gray-100 px-4 py-4">
          <div className="flex items-center gap-2 mb-6 pb-4 border-b border-gray-100">
            <div className="bg-gray-900 rounded-full p-2">
              <ListFilter size={16} color="white" />
            </div>
            <div className="text-xl font-bold text-gray-900">Filter</div>
          </div>

          {/* Category */}
          <div className="mb-6">
            <div className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-3">
              Category
            </div>
            <div className="flex flex-col gap-2">
              {categories.map((category, i) => (
                <label
                  key={i}
                  className="flex items-center gap-3 cursor-pointer group"
                >
                  <input
                    type="radio"
                    name="category"
                    checked={selectedCategory === category}
                    onChange={() => setSelectedCategory(category)}
                  />
                  <span className="text-sm text-gray-600 group-hover:text-amber-500 transition-colors">
                    {category}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div className="border-t border-gray-100 mb-6" />

          {/* Price */}
          <div className="mb-6">
            <div className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-3">
              Price Range
            </div>
            <div className="flex flex-col gap-2">
              {priceRange.map((price, i) => (
                <label
                  key={i}
                  className="flex items-center gap-3 cursor-pointer group"
                >
                  <input
                    type="checkbox"
                    checked={selectedPrices.includes(price)}
                    onChange={() =>
                      setSelectedPrices((prev) =>
                        prev.includes(price)
                          ? prev.filter((p) => p !== price)
                          : [...prev, price],
                      )
                    }
                  />
                  <span className="text-sm text-gray-600 group-hover:text-amber-500 transition-colors">
                    {price}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div className="border-t border-gray-100 mb-6" />

          {/* Brand */}
          <div className="mb-6">
            <div className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-3">
              Brand
            </div>
            <div className="flex flex-col gap-2">
              {brands.map((brand, i) => (
                <label
                  key={i}
                  className="flex items-center gap-3 cursor-pointer group"
                >
                  <input
                    type="checkbox"
                    checked={selectedBrands.includes(brand)}
                    onChange={() =>
                      setSelectedBrands((prev) =>
                        prev.includes(brand)
                          ? prev.filter((b) => b !== brand)
                          : [...prev, brand],
                      )
                    }
                  />
                  <span className="text-sm text-gray-600 group-hover:text-amber-500 transition-colors">
                    {brand}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Clear Button */}
          <button
            onClick={() => {
              setSelectedCategory("");
              setSelectedPrices([]);
              setSelectedBrands([]);
            }}
            className="w-full py-2 rounded-lg border border-gray-200 text-sm text-gray-600 hover:bg-gray-900 hover:text-white hover:border-gray-900 transition-all duration-200"
          >
            Clear Filters
          </button>
        </div>

        {/* Products */}
        <div className="products bg-white min-h-screen w-3/4 px-6 py-4">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-bold text-gray-900">Products</h2>
              <span className="text-sm text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                {sortedProducts.length}
              </span>
            </div>

            <div className="relative">
              <button
                onClick={() => setShowSort(!showSort)}
                className="flex items-center gap-2 border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <span className="text-gray-400">Sort:</span>
                <span className="font-medium">{sortBy}</span>
                <ChevronDown
                  size={16}
                  className={`text-gray-500 transition-transform duration-200 ${showSort ? "rotate-180" : ""}`}
                />
              </button>

              {showSort && (
                <div className="absolute right-0 mt-1 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-10 overflow-hidden">
                  {["Featured", "Price: Low to High", "Price: High to Low"].map(
                    (option) => (
                      <div
                        key={option}
                        onClick={() => {
                          setSortBy(option);
                          setShowSort(false);
                        }}
                        className={`px-4 py-2.5 text-sm cursor-pointer hover:bg-gray-50 transition-colors ${
                          sortBy === option
                            ? "text-blue-600 font-medium bg-blue-50"
                            : "text-gray-700"
                        }`}
                      >
                        {option}
                      </div>
                    ),
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Product grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedProducts.length === 0 ? (
              <div className="col-span-3 text-center py-20 text-gray-400 text-sm">
                No products match your filters.
              </div>
            ) : (
              sortedProducts.map((product) => {
                const inCart = cart.some((item) => item.name === product.name);
                return (
                  <div
                    key={product.name}
                    className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden flex flex-col"
                  >
                    <div className="aspect-square overflow-hidden bg-gray-50">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4 flex flex-col flex-1 gap-1">
                      <span className="text-xs text-gray-400 uppercase tracking-wide">
                        {product.category}
                      </span>
                      <p className="font-semibold text-gray-900 text-sm leading-snug">
                        {product.name}
                      </p>
                      <p className="text-base font-bold text-gray-800 mt-1">
                        Rs {product.price}
                      </p>
                      <button
                        onClick={() => addCart(product)}
                        disabled={inCart}
                        className={`mt-auto w-full py-2 rounded-lg text-sm font-medium transition-colors duration-200 cursor-pointer ${
                          inCart
                            ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                            : "bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800"
                        }`}
                      >
                        {inCart ? "✓ Added" : "Add to Cart"}
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
