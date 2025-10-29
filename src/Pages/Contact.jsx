import React from 'react';
import { Helmet } from 'react-helmet';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';
import { IoCallSharp } from 'react-icons/io5';

const Contact = () => {
  return (
    <section data-aos="fade-right" className=" my-[50px] rounded-lg bg-gray-50 min-h-screen flex flex-col items-center justify-center">

    <Helmet>
      <title>Contact | Toytopia</title>
    </Helmet>

      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 flex items-center justify-center gap-4">
            <IoCallSharp /> Contact Us
          </h2>
          <p className="text-gray-500 mt-4 text-sm sm:text-base">
            We'd love to hear from you! Reach out to us anytime and we'll get back to you as soon as possible.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center mb-12">
          <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition duration-300">
            <FaPhoneAlt className="text-blue-500 text-4xl mb-4 mx-auto" />
            <h3 className="font-semibold text-lg mb-2">Phone</h3>
            <p className="text-gray-600">+880 1234 567 890</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition duration-300">
            <FaEnvelope className="text-green-500 text-4xl mb-4 mx-auto" />
            <h3 className="font-semibold text-lg mb-2">Email</h3>
            <p className="text-gray-600">support@toytopia.com</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition duration-300">
            <FaMapMarkerAlt className="text-red-500 text-4xl mb-4 mx-auto" />
            <h3 className="font-semibold text-lg mb-2">Address</h3>
            <p className="text-gray-600">123 Toy Street, Dhaka, Bangladesh</p>
          </div>
        </div>

        <div className="flex justify-center gap-6">
          <a href="#" className="text-blue-600 text-2xl hover:text-blue-800 transition"><FaFacebook /></a>
          <a href="#" className="text-pink-500 text-2xl hover:text-pink-700 transition"><FaInstagram /></a>
          <a href="#" className="text-blue-400 text-2xl hover:text-blue-600 transition"><FaTwitter /></a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
