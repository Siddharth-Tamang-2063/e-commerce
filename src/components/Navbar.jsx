import { useState, useRef, useEffect } from "react";
import {
  Search,
  ShoppingCart,
  User,
  ChevronDown,
  Menu,
  X,
  Globe,
  LogOut,
  Settings,
  Heart,
  Package,
  Bell,
  Gift,
} from "lucide-react";
import { Link } from "react-router-dom";
import usecart from "../Products/cart";
const countries = [
  { code: "US", name: "United States", flag: "🇺🇸" },
  { code: "NP", name: "Nepal", flag: "🇳🇵" },
  { code: "IN", name: "India", flag: "🇮🇳" },
  { code: "GB", name: "United Kingdom", flag: "🇬🇧" },
  { code: "DE", name: "Germany", flag: "🇩🇪" },
  { code: "JP", name: "Japan", flag: "🇯🇵" },
  { code: "AU", name: "Australia", flag: "🇦🇺" },
];

const categories = [
  "Electronics",
  "Fashion",
  "Women",
  "Kids",
  "Pharmacy",
  "Groceries",
  "Home",
];
const navLinks = ["Explore", "Deals", "Categories", "Sell"];

function useClickOutside(ref, handler) {
  useEffect(() => {
    const listener = (e) => {
      if (!ref.current || ref.current.contains(e.target)) return;
      handler();
    };
    document.addEventListener("mousedown", listener);
    return () => document.removeEventListener("mousedown", listener);
  }, [ref, handler]);
}

export default function Navbar() {
  const cart = usecart((state) => state.cart);
  const [query, setQuery] = useState("");
  const [selectedCountry, setSelectedCountry] = useState(countries[1]);
  const [countryOpen, setCountryOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);

  const countryRef = useRef(null);
  const accountRef = useRef(null);

  useClickOutside(countryRef, () => setCountryOpen(false));
  useClickOutside(accountRef, () => setAccountOpen(false));

  return (
    <div>
      <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm">
        {/* Top strip */}
        <div className="bg-gray-900 text-gray-300 text-xs text-center py-1.5 tracking-wide px-4">
          Free shipping on orders over $49 &nbsp;·&nbsp; Use code{" "}
          <span className="text-amber-400 font-semibold">VIBE20</span> for 20%
          off
        </div>

        {/* Main navbar row — CHANGE: removed ml-3, use px-4 sm:px-6 for consistent spacing */}
        <nav className="px-4 sm:px-6 h-16 flex items-center gap-3">
          {/* Logo */}
          <a href="#" className="flex-shrink-0 flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gray-900 flex items-center justify-center group-hover:bg-amber-500 transition-colors duration-200">
              <span className="text-white font-black text-sm leading-none">
                V
              </span>
            </div>
            <span className="hidden sm:block font-black text-gray-900 text-xl tracking-tight group-hover:text-amber-500 transition-colors duration-200">
              Vibe
              <span className="text-amber-500 group-hover:text-gray-900 transition-colors duration-200">
                Shop
              </span>
            </span>
          </a>

          {/* Search bar — CHANGE: hidden on mobile (shown inside mobile menu instead) */}
          <div className="hidden sm:flex flex-1 max-w-2xl mx-auto">
            <div
              className={`relative h-9 w-full flex items-center transition-all duration-200
              ${searchFocused ? "ring-2 ring-amber-400" : "ring-1 ring-gray-200"}
              rounded-full bg-gray-50 hover:bg-white hover:ring-gray-300`}
            >
              <Search
                size={16}
                className={`absolute left-4 transition-colors duration-200 ${searchFocused ? "text-amber-500" : "text-gray-400"}`}
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
                placeholder="Search for products, brands, categories…"
                className="w-full pl-10 pr-4 py-2.5 bg-transparent rounded-full text-sm text-gray-800 placeholder-gray-400 outline-none"
              />
              {query && (
                <button
                  onClick={() => setQuery("")}
                  className="absolute right-3 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X size={14} />
                </button>
              )}
            </div>
          </div>

          {/* Right actions (desktop) */}
          <div className="hidden md:flex items-center gap-1 ml-auto">
            {/* Country Selector */}
            <div ref={countryRef} className="relative">
              <button
                onClick={() => {
                  setCountryOpen((p) => !p);
                  setAccountOpen(false);
                }}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-all duration-150 font-medium"
              >
                <span className="text-base leading-none">
                  {selectedCountry.flag}
                </span>
                <span className="hidden lg:block">{selectedCountry.code}</span>
                <ChevronDown
                  size={13}
                  className={`transition-transform duration-200 ${countryOpen ? "rotate-180" : ""}`}
                />
              </button>

              {countryOpen && (
                <div className="absolute right-0 top-full mt-2 w-52 bg-white rounded-2xl border border-gray-100 shadow-xl shadow-gray-200/60 py-1.5 z-50">
                  <p className="px-4 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Globe size={12} /> Ship to
                  </p>
                  {countries.map((c) => (
                    <button
                      key={c.code}
                      onClick={() => {
                        setSelectedCountry(c);
                        setCountryOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 px-4 py-2 text-sm transition-colors
                        ${selectedCountry.code === c.code ? "bg-amber-50 text-amber-700 font-medium" : "text-gray-700 hover:bg-gray-50"}`}
                    >
                      <span className="text-base">{c.flag}</span>
                      <span>{c.name}</span>
                      {selectedCountry.code === c.code && (
                        <span className="ml-auto w-1.5 h-1.5 rounded-full bg-amber-500" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Cart */}
            <Link to="/cart">
              <button className="relative flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-all duration-150 font-medium">
                <ShoppingCart size={18} />
                <span className="hidden lg:block">Cart</span>
                {cart.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 bg-amber-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center leading-none">
                    {cart.length}
                  </span>
                )}
              </button>
            </Link>
            {/* Account */}
            <div ref={accountRef} className="relative">
              <button
                onClick={() => {
                  setAccountOpen((p) => !p);
                  setCountryOpen(false);
                }}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-all duration-150 font-medium"
              >
                <div className="w-7 h-7 rounded-full bg-gray-900 flex items-center justify-center">
                  <span className="text-white text-xs font-bold">D</span>
                </div>
                <span className="hidden lg:block">Account</span>
                <ChevronDown
                  size={13}
                  className={`transition-transform duration-200 ${accountOpen ? "rotate-180" : ""}`}
                />
              </button>

              {accountOpen && (
                <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-2xl border border-gray-100 shadow-xl shadow-gray-200/60 py-1.5 z-50">
                  <div className="px-4 py-3 border-b border-gray-100">
                    <p className="text-sm font-semibold text-gray-900">
                      Developer Dev
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5">
                      dev@vibeshop.io
                    </p>
                  </div>
                  {[
                    { icon: Package, label: "My Orders" },
                    { icon: Heart, label: "Wishlist" },
                    { icon: Bell, label: "Notifications", badge: 2 },
                    { icon: Settings, label: "Settings" },
                  ].map(({ icon: Icon, label, badge }) => (
                    <button
                      key={label}
                      onClick={() => alert(`${label} clicked!`)}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      <Icon size={15} className="text-gray-400" />
                      <span>{label}</span>
                      {badge && (
                        <span className="ml-auto bg-red-100 text-red-600 text-xs font-semibold px-1.5 py-0.5 rounded-full">
                          {badge}
                        </span>
                      )}
                    </button>
                  ))}
                  <div className="border-t border-gray-100 mt-1 pt-1">
                    <button
                      onClick={() => alert("Signed out!")}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors"
                    >
                      <LogOut size={15} />
                      <span>Sign out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* CHANGE: cart icon visible on mobile next to hamburger */}
          <div className="md:hidden flex items-center gap-2 ml-auto">
            <button
              onClick={() => alert("Cart!")}
              className="relative p-2 rounded-xl text-gray-600 hover:bg-gray-100 transition-colors"
            >
              <ShoppingCart size={20} />
              {cart.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-amber-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                  {cart.length}
                </span>
              )}
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileOpen((p) => !p)}
              className="flex items-center justify-center w-9 h-9 rounded-xl text-gray-600 hover:bg-gray-100 transition-colors"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>

        {/* Categories — CHANGE: hidden on mobile */}
        <div className="hidden sm:flex items-center px-6 py-2 gap-6 border-t border-gray-100">
          <div className="flex-shrink-0 text-sm font-semibold text-gray-800 border-r border-gray-200 pr-6">
            All Categories
          </div>
          <div className="flex items-center gap-1 overflow-x-auto scrollbar-hide flex-1">
            {categories.map((cat) => (
              <button
                key={cat}
                className="flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium text-gray-600 hover:bg-amber-50 hover:text-amber-600 transition-all duration-150 whitespace-nowrap"
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="flex-shrink-0 flex items-center gap-1.5 text-sm font-medium text-amber-500 hover:text-amber-600 cursor-pointer transition-colors ml-auto">
            <Gift size={18} />
            Best Deals
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden border-t border-gray-100 bg-white shadow-lg">
            {/* CHANGE: search bar now in mobile menu */}
            <div className="px-4 py-3">
              <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-gray-100 ring-1 ring-gray-200">
                <Search size={15} className="text-gray-400 flex-shrink-0" />
                <input
                  type="text"
                  placeholder="Search products…"
                  className="flex-1 bg-transparent text-sm text-gray-800 placeholder-gray-400 outline-none"
                />
              </div>
            </div>

            {/* CHANGE: categories shown in mobile menu */}
            <div className="px-4 pb-3 flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  className="px-3 py-1.5 rounded-full text-xs font-medium text-gray-600 bg-gray-100 hover:bg-amber-50 hover:text-amber-600 transition-all"
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Nav links */}
            <div className="px-4 pb-2 space-y-0.5 border-t border-gray-100 pt-2">
              {navLinks.map((link) => (
                <a
                  key={link}
                  href="#"
                  className="block px-3 py-2.5 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-gray-900 transition-colors"
                >
                  {link}
                </a>
              ))}
            </div>

            {/* Country + Account */}
            <div className="px-4 py-3 border-t border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-gray-600 font-medium">
                <span className="text-lg">{selectedCountry.flag}</span>
                <span>{selectedCountry.name}</span>
              </div>
              <button
                onClick={() => alert("Account!")}
                className="p-2.5 rounded-xl bg-gray-900 text-white hover:bg-gray-700 transition-colors"
              >
                <User size={18} />
              </button>
            </div>
          </div>
        )}
      </header>
    </div>
  );
}
