import React from 'react';
import logo from "../../assets/logo.jpeg";
import { Link } from 'react-router';
import { FaFacebookF, FaYoutube } from 'react-icons/fa';
import { IoLogoTwitter } from 'react-icons/io';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 text-white py-10 px-5 md:px-20">
      <div className="flex flex-col md:flex-row md:justify-between gap-10 md:gap-0">
  
        <div className="flex flex-col text-center space-y-2">
          <h6 className="text-lg font-bold mb-2">Services</h6>
          <Link to={'https://www.termsfeed.com/blog/sample-terms-and-conditions-template/'} href="#" className="hover:underline hover:text-blue-200 transition">Terms and Conditions</Link>
          <Link to={'https://policies.google.com/privacy?hl=en-US'} href="#" className="hover:underline hover:text-blue-200 transition">Privacy Policy</Link>
          <a href="#" className="hover:underline hover:text-blue-200 transition">Marketing</a>
        </div>


        <div className="flex flex-col items-center text-center space-y-2">
          <img className="w-20 h-20 rounded-full border-2 border-white" src={logo} alt="ToyTopia Logo" />
          <p className="font-bold">
            TOY TOPIA Industries Ltd.<br />
            Providing reliable tech since 1992
          </p>
          <p className="text-sm">© {new Date().getFullYear()} All rights reserved</p>
        </div>

    
        <div className="flex justify-center md:justify-end items-center space-x-4">
          <Link to={'https://x.com/home'} className="hover:text-blue-200 transition">
            <IoLogoTwitter size={30} />
          </Link>
          <Link to={'https://www.youtube.com/'} className="hover:text-red-400 transition">
            <FaYoutube size={30}></FaYoutube>
          </Link>
          <Link to={'https://www.facebook.com/'} className="hover:text-blue-600 transition">
            <FaFacebookF size={30} />
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
