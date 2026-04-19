import React, { useState, useEffect } from "react";
import img1 from "../assets/img4.jpg";
import img2 from "../assets/img1.jpg";
import img3 from "../assets/img2.jpg";
import img4 from "../assets/img3.jpg";
import img5 from "../assets/img5.jpg";
import img6 from "../assets/img6.jpg";

const Hero = () => {
  const [active, setActive] = useState(0);

  const heroImg = [
    { imgFirst: img1, imgSecond: img2 },
    { imgFirst: img3, imgSecond: img4 },
    { imgFirst: img5, imgSecond: img6 },
  ];

  // CHANGE 1: auto-play every 4 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % heroImg.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    // CHANGE 2: pt-32 to clear navbar + strip + categories
    <div className="pt-32 px-4 sm:px-10">
      {/* Banner Row */}
      {/* CHANGE 3: on mobile stack vertically, on sm+ go side by side */}
      <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
        <div
          className="h-[50vw] sm:h-[30vw] w-full sm:w-[75%] rounded-2xl bg-gray-100 bg-cover bg-center border border-gray-200 transition-all duration-700 ease-in-out"
          style={{ backgroundImage: `url(${heroImg[active].imgFirst})` }}
        />

        {/* CHANGE 4: second image hidden on mobile */}
        <div
          className="hidden sm:block h-[30vw] w-[25%] rounded-2xl bg-gray-100 bg-cover bg-center border border-gray-200 transition-all duration-700 ease-in-out"
          style={{ backgroundImage: `url(${heroImg[active].imgSecond})` }}
        />
      </div>

      {/* Dots */}
      <div className="flex items-center justify-center mt-4 gap-2 bg-gray-200 w-fit mx-auto px-3 py-1.5 rounded-full">
        {heroImg.map((_, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={`rounded-full transition-all duration-300 ${
              active === i
                ? "h-2 w-4 bg-amber-500"
                : "h-1.5 w-1.5 bg-gray-400 hover:bg-gray-600"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default Hero;
