import React from "react";
import Navbar from "../../globals/components/navbar/Navbar";
import FetchProduct from "../products/FetchProduct";
import Footer from "../../globals/components/footer/Footer";
import Category from "../category/Category";

const LandingPage = () => {
  return (
    <>
      <Navbar />
      <div className="bg-gray-200 flex items-center justify-center px-6 pt-24 pb-16">
        <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          {/* Text Section */}
          <div className="animate-fadeIn">
            <div className="relative inline-block mb-4">
              <span className="text-sm uppercase tracking-wider text-gray-700 font-semibold bg-gray-300 px-3 py-1 rounded-md">
                Welcome to Kmart
              </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 leading-tight mb-6">
              Shop Smarter, <br />
              <span className="text-gray-600">Live Better</span>
            </h1>
            
            <p className="text-gray-600 text-lg mb-8 max-w-lg">
              Discover quality products for every need. From electronics to fashion, 
              we've curated the best selection at competitive prices.
            </p>

            <div className="flex flex-wrap gap-4 mb-8">
              <a 
                href="#categories" 
                className="inline-flex items-center justify-center bg-gray-600 text-white px-6 py-3 rounded-lg text-lg font-medium hover:bg-gray-700 transition duration-200 shadow-md"
              >
                Browse Categories
              </a>
              <a 
                href="#products" 
                className="inline-flex items-center justify-center bg-white text-gray-600 border border-gray-200 px-6 py-3 rounded-lg text-lg font-medium hover:bg-gray-50 transition duration-200 shadow-sm"
              >
                View Products
              </a>
            </div>

            <div className="grid grid-cols-2 gap-4 max-w-md">
              <div className="flex items-center p-3 bg-white rounded-lg shadow-sm border border-gray-200">
                <span className="text-gray-700 font-medium">Free Delivery</span>
              </div>
              <div className="flex items-center p-3 bg-white rounded-lg shadow-sm border border-gray-200">
                <span className="text-gray-700 font-medium">Secure Payment</span>
              </div>
              <div className="flex items-center p-3 bg-white rounded-lg shadow-sm border border-gray-200">
                <span className="text-gray-700 font-medium">Quality Products</span>
              </div>
              <div className="flex items-center p-3 bg-white rounded-lg shadow-sm border border-gray-200">
                <span className="text-gray-700 font-medium">24/7 Support</span>
              </div>
            </div>
          </div>

          {/* Image Section */}
          <div className="w-full flex justify-center p-4">
            <div className="relative overflow-hidden rounded-2xl shadow-lg">
              <img
                src="http://localhost:3000/1754813703505-electronics.jpeg"
                alt="Electronics Shopping"
                className="w-full max-w-lg h-auto object-cover transform hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/40 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-6">
                <span className="px-3 py-1 bg-gray-600 text-white text-xs font-bold rounded-full uppercase tracking-wider">
                  Featured
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
      <div id="categories">
        <Category/>
      </div>
      <div id="products">
        <FetchProduct/>
      </div>
 
    </>
  );
};

export default LandingPage;
