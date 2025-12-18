import { useState } from "react";
import port1 from "../../assets/port1.png";
import port2 from "../../assets/port2.png";
import port3 from "../../assets/port3.png";

export default function Portfolio() {
  const [selectedImage, setSelectedImage] = useState(null);
  return (
    <div>
      <div className="flex items-center flex-col text-[#2C3E50] gap-1">
        <h2 className="text-[40px] font-[700]">PORTFOLIO COMPONENT</h2>
        <div class="flex items-center gap-4 w-50">
          <div class="flex-1 h-[4px] bg-[#2C3E50]"></div>
          <span class="">★</span>
          <div class="flex-1 h-[4px] bg-[#2C3E50]"></div>
        </div>
      </div>
      <div className="flex justify-center  m-auto gap-10 flex-wrap my-10">
        <div
          className="relative group w-1/4 cursor-pointer"
          onClick={() => setSelectedImage(port1)}
        >
          <img className=" rounded" src={port1} alt="" />
          <div
            className="absolute inset-0 bg-[#22BC9C]/80 opacity-0
           group-hover:opacity-100
           transition-opacity duration-300
           flex items-center justify-center"
          >
            <span className="text-white text-8xl font-semibold">
              <i className="fa-solid fa-plus"></i>
            </span>
          </div>
        </div>
        <div
          className="relative group w-1/4 cursor-pointer"
          onClick={() => setSelectedImage(port2)}
        >
          <img className="rounded" src={port2} alt="" />
          <div
            className="absolute inset-0 bg-[#22BC9C]/80 opacity-0
           group-hover:opacity-100
           transition-opacity duration-300
           flex items-center justify-center"
          >
            <span className="text-white text-8xl font-semibold">
              <i className="fa-solid fa-plus"></i>
            </span>
          </div>
        </div>
        <div
          className="relative group w-1/4 cursor-pointer"
          onClick={() => setSelectedImage(port3)}
        >
          <img className="rounded" src={port3} alt="" />
          <div
            className="absolute inset-0 bg-[#22BC9C]/80 opacity-0
           group-hover:opacity-100
           transition-opacity duration-300
           flex items-center justify-center"
          >
            <span className="text-white text-8xl font-semibold">
              <i className="fa-solid fa-plus"></i>
            </span>
          </div>
        </div>
        <div
          className="relative group w-1/4 cursor-pointer"
          onClick={() => setSelectedImage(port1)}
        >
          <img className="rounded" src={port1} alt="" />
          <div
            className="absolute inset-0 bg-[#22BC9C]/80 opacity-0
           group-hover:opacity-100
           transition-opacity duration-300
           flex items-center justify-center"
          >
            <span className="text-white text-8xl font-semibold">
              <i className="fa-solid fa-plus"></i>
            </span>
          </div>
        </div>
        <div
          className="relative group w-1/4 cursor-pointer"
          onClick={() => setSelectedImage(port2)}
        >
          <img className="rounded" src={port2} alt="" />
          <div
            className="absolute inset-0 bg-[#22BC9C]/80 opacity-0
           group-hover:opacity-100
           transition-opacity duration-300
           flex items-center justify-center"
          >
            <span className="text-white text-8xl font-semibold">
              <i className="fa-solid fa-plus"></i>
            </span>
          </div>
        </div>
        <div
          className="relative group w-1/4 cursor-pointer"
          onClick={() => setSelectedImage(port3)}
        >
          <img className="rounded" src={port3} alt="" />
          <div
            className="absolute inset-0 bg-[#22BC9C]/80 opacity-0
           group-hover:opacity-100
           transition-opacity duration-300
           flex items-center justify-center"
          >
            <span className="text-white text-8xl font-semibold">
              <i className="fa-solid fa-plus"></i>
            </span>
          </div>
        </div>
      </div>
      {selectedImage && (
        <div
          className="fixed inset-0 bg-[#C7DAFF]/70 flex items-center justify-center z-50"
          onClick={() => setSelectedImage(null)}
        >
          <img
            src={selectedImage}
            alt=""
            className="max-w-[50%] max-h-[50%] rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
