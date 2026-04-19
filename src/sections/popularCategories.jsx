import { ArrowLeft, ArrowRight } from "lucide-react";
import React, { useState, useEffect, useRef } from "react";

const PopularCategories = () => {
  const [startIndex, setStartIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(7);
  const containerRef = useRef(null);
  const scrollBy = 3;

  const categories = [
    {
      name: "Electronics",
      image:
        "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=300&q=80",
    },
    {
      name: "Fashion",
      image:
        "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=300&q=80",
    },
    {
      name: "Women",
      image:
        "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=300&q=80",
    },
    {
      name: "Kids",
      image:
        "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=300&q=80",
    },
    {
      name: "Pharmacy",
      image:
        "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=300&q=80",
    },
    {
      name: "Groceries",
      image:
        "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=300&q=80",
    },
    {
      name: "Home",
      image:
        "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=300&q=80",
    },
    {
      name: "Sports",
      image:
        "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=300&q=80",
    },
    {
      name: "Beauty",
      image:
        "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=300&q=80",
    },
    {
      name: "Toys",
      image:
        "https://images.unsplash.com/photo-1558877385-81a1c7e67d72?auto=format&fit=crop&w=300&q=80",
    },
  ];

  // CHANGE 1: responsive itemsPerPage based on screen width
  useEffect(() => {
    const updateItemsPerPage = () => {
      const width = window.innerWidth;
      if (width < 480) setItemsPerPage(3);
      else if (width < 768) setItemsPerPage(4);
      else if (width < 1024) setItemsPerPage(5);
      else setItemsPerPage(7);
    };
    updateItemsPerPage();
    window.addEventListener("resize", updateItemsPerPage);
    return () => window.removeEventListener("resize", updateItemsPerPage);
  }, []);

  // CHANGE 2: reset startIndex if it goes out of bounds after resize
  useEffect(() => {
    if (startIndex + itemsPerPage > categories.length) {
      setStartIndex(Math.max(0, categories.length - itemsPerPage));
    }
  }, [itemsPerPage]);

  const handleNext = () => {
    if (startIndex + itemsPerPage < categories.length) {
      setStartIndex((prev) =>
        Math.min(prev + scrollBy, categories.length - itemsPerPage),
      );
    }
  };

  const handlePrev = () => {
    if (startIndex > 0) {
      setStartIndex((prev) => Math.max(prev - scrollBy, 0));
    }
  };

  const canGoPrev = startIndex > 0;
  const canGoNext = startIndex + itemsPerPage < categories.length;

  return (
    <div className="px-4 sm:px-10 mt-10">
      {/* Header */}
      <div className="flex justify-between mb-6 items-center">
        <div className="text-xl sm:text-3xl font-bold">Popular Categories</div>

        {/* CHANGE 3: arrows moved to header on the right, cleaner layout */}
        <div className="flex items-center gap-3">
          <button
            onClick={handlePrev}
            disabled={!canGoPrev}
            aria-label="Previous"
            className={`p-2 rounded-full border transition-all duration-200 
              ${
                canGoPrev
                  ? "border-gray-300 hover:bg-gray-100 cursor-pointer text-gray-700"
                  : "border-gray-100 text-gray-300 cursor-not-allowed"
              }`}
          >
            <ArrowLeft size={16} />
          </button>
          <button
            onClick={handleNext}
            disabled={!canGoNext}
            aria-label="Next"
            className={`p-2 rounded-full border transition-all duration-200 
              ${
                canGoNext
                  ? "border-gray-300 hover:bg-gray-100 cursor-pointer text-gray-700"
                  : "border-gray-100 text-gray-300 cursor-not-allowed"
              }`}
          >
            <ArrowRight size={16} />
          </button>
          <button className="text-amber-500 text-sm sm:text-base">
            View All
          </button>
        </div>
      </div>

      {/* Carousel */}
      <div className="overflow-hidden w-full" ref={containerRef}>
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{
            transform: `translateX(-${startIndex * (100 / itemsPerPage)}%)`,
          }}
        >
          {categories.map((category, i) => (
            <div
              key={i}
              className="flex flex-col items-center gap-2 flex-shrink-0 cursor-pointer group"
              style={{ width: `${100 / itemsPerPage}%` }}
            >
              {/* CHANGE 4: fixed invalid w-23 h-23 → w-16 h-16 sm:w-20 sm:h-20, added hover ring */}
              <div className="rounded-full w-16 h-16 sm:w-20 sm:h-20 overflow-hidden ring-2 ring-transparent group-hover:ring-amber-400 transition-all duration-300">
                <img
                  className="w-full h-full object-cover"
                  src={category.image}
                  alt={category.name}
                  // CHANGE 5: added loading="lazy" for performance
                  loading="lazy"
                />
              </div>
              {/* CHANGE 6: amber color on hover for name */}
              <p className="text-center text-xs sm:text-sm group-hover:text-amber-500 transition-colors duration-200">
                {category.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PopularCategories;
