import React from 'react';
import { FaArrowRight } from 'react-icons/fa';
import { Link } from 'react-router';

const Hero = () => {
  return (
    <section data-aos="fade-up"  className=" text-center mt-10 hero bg-gradient-to-r from-purple-500 via-pink-500 to-yellow-500 py-16 md:my-[100px] my-[50px] rounded-lg">
      <div className="hero-content flex flex-col-reverse lg:flex-row items-center gap-10 max-w-6xl mx-auto px-6">
        <img
          src="https://i.ibb.co/1ffmVxVt/image.png"
          alt=""
          className="w-full lg:w-1/2 max-w-lg rounded-lg shadow-2xl"
        />

        <div className="lg:w-1/2">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            Discover Joy, One Toy at a Time! 🎈
          </h1>
          <p className="text-gray-700 mb-6">
            Welcome to <span className="font-semibold">ToyTopia</span>, where imagination comes alive and every toy tells a story! 🌈 We believe childhood should be filled with creativity, laughter, and endless adventures — and that’s exactly what our collection brings to your home. From colorful building blocks to interactive learning toys, every item in our store is carefully chosen to spark curiosity and encourage playful learning.
          </p>
          <Link to={'/contact'} className="btn btn-primary btn-lg">Contact Us <FaArrowRight size={15}></FaArrowRight></Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
