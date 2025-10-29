import React from 'react';
import { FaHeadset, FaShieldAlt, FaSmile } from 'react-icons/fa';

const WhyChooseUs = () => {

  return (
    <section data-aos="fade-right" className="py-16 bg-blue-300 my-[100px] rounded-lg">
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 relative inline-block">
          🧠 Why Choose Us
        </h2>
        <p className="text-gray-500 mt-4 text-sm sm:text-base">
          Here's why parents and kids love shopping with us!
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
        <div
            className="bg-white shadow-md hover:shadow-xl transition-all duration-300 rounded-2xl p-8 text-center"
          >
            <div className="flex justify-center mb-5"> <FaHeadset className="text-blue-500 text-5xl" /></div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Local Support</h3>
            <p className="text-gray-600 text-sm">Our support team is always here to help you with any questions or issues.</p>
          </div>
        <div
            className="bg-white shadow-md hover:shadow-xl transition-all duration-300 rounded-2xl p-8 text-center"
          >
            <div className="flex justify-center mb-5"> <FaShieldAlt className="text-green-500 text-5xl" /></div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Safe Toys</h3>
            <p className="text-gray-600 text-sm">We only provide toys that meet international safety standards — totally kid-safe!</p>
          </div>
        <div
            className="bg-white shadow-md hover:shadow-xl transition-all duration-300 rounded-2xl p-8 text-center"
          >
            <div className="flex justify-center mb-5"><FaSmile className="text-yellow-500 text-5xl" /></div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Quality Guaranteed</h3>
            <p className="text-gray-600 text-sm">Every product goes through strict quality checks to ensure top performance.</p>
          </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
