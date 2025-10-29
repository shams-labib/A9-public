import React from 'react';
import { Link } from 'react-router';

const CardDetails = ({item, idx}) => {
     const { pictureURL, toyName, rating, availableQuantity, price, toyId} = item;
    return (
         <div data-aos="zoom-in" 
      data-aos-delay={idx * 100} className="bg-white my-6 md:my-0 rounded-xl shadow-md hover:shadow-xl transition duration-300 border border-gray-100 overflow-hidden"
>
      <figure className="relative">
        <img
          src={pictureURL}
          alt={toyName}
          className="w-full h-60 object-cover"
        />
        <div className="absolute top-2 right-2 bg-yellow-400 text-black text-xs font-bold px-2 py-1 rounded-md shadow-sm">
          ⭐ {rating}
        </div>
      </figure>

      <div className="p-5 flex flex-col justify-between h-[200px]">
        <div>
          <h2 className="text-xl font-semibold mb-2 text-gray-800">
            {toyName}
          </h2>
          <p className="text-gray-600 text-sm">
            Available Quantity: <span className="font-medium">{availableQuantity}</span>
          </p>
          <p className="text-gray-700 font-semibold text-lg mt-1">
            Price: <span className="text-green-600">${price}</span>
          </p>
        </div>

        <div className="mt-4">
          <Link to={`/view/${toyId}`} className="btn btn-primary w-full rounded-lg bg-blue-500 hover:bg-blue-600 text-white font-semibold">
            View More
          </Link>
        </div>
      </div>
    </div>
    );
};

export default CardDetails;