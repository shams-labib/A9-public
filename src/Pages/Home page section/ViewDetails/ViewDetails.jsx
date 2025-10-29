import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import useFetchData from '../../../Contexts/useFetchData';
import Loader from '../../../Loading/Loader';
import { FaOpencart } from 'react-icons/fa';
import Swal from 'sweetalert2';
import { Helmet } from 'react-helmet';

const ViewDetails = () => {
    const { data, loading } = useFetchData();
    const { id } = useParams();
    const parseIntId = parseInt(id);
    const [filteredData, setFilteredData] = useState(null);

    useEffect(() => {
        const timer = setTimeout(() => {
            const filtered = data.find(item => item.toyId === parseIntId);
            setFilteredData(filtered);
        }, 300);
        return () => clearTimeout(timer);
    }, [data, id]);

    if (loading) {
        return <Loader />;
    }

    if (!filteredData) {
        return <Loader></Loader>
    }

    const {
        toyName,
        sellerName,
        sellerEmail,
        price,
        rating,
        availableQuantity,
        description,
        pictureURL,
        subCategory
    } = filteredData;

    const handleTryNow = (e) => {
  e.preventDefault();
  const name = e.target.name.value;
  const email = e.target.email.value;

  if (!name || !email) {
    Swal.fire({
      icon: 'error',
      title: 'Oops...',
      text: 'Please fill out all fields!',
    });
    return;
  }

  Swal.fire({
    title: `Thanks, ${name}! 🎉`,
    text: `We'll contact you soon at ${email} about trying "${toyName}"`,
    icon: 'success',
    confirmButtonColor: '#6366F1', 
  });

  e.target.reset();
};


    return (
        <div className=''>

            <Helmet>
                <title>Details | Toytopia</title>
            </Helmet>

            <div className="max-w-6xl mx-auto mt-16 p-6 bg-white rounded-2xl shadow-lg flex flex-col md:flex-row gap-8">
            <div className="md:w-1/2 flex justify-center items-center">
                <img
                    src={pictureURL}
                    alt={toyName}
                    className="w-full max-w-sm rounded-xl shadow-md border"
                />
            </div>

            <div className="md:w-1/2 flex flex-col justify-center space-y-3">
                <h1 className="text-3xl font-bold text-gray-800">{toyName}</h1>
                <p className="text-sm text-gray-500 italic">
                    Category: <span className="font-semibold">{subCategory}</span>
                </p>

                <p className="text-lg font-medium text-gray-700">
                    Seller: <span className="text-blue-600">{sellerName}</span>
                </p>
                <p className="text-sm text-gray-500">{sellerEmail}</p>

                <div className="flex items-center gap-5 mt-2">
                    <p className="text-xl font-semibold text-green-600">
                        ${price.toFixed(2)}
                    </p>
                    <p className="text-yellow-500 font-medium">
                        ⭐ {rating} / 5
                    </p>
                </div>

                <p className="text-gray-700 mt-2">
                    Available Quantity:{' '}
                    <span className="font-semibold text-gray-900">
                        {availableQuantity}
                    </span>
                </p>

                <p className="text-gray-600 mt-4 leading-relaxed">{description}</p>

                <button className="mt-6 bg-gradient-to-r from-blue-500 to-purple-500 text-white py-2 px-5 rounded-lg hover:scale-105 transition-transform duration-300 shadow-md flex justify-center items-center gap-4 cursor-pointer">
                    <FaOpencart size={30} /> Add to Cart
                </button>
            </div>
        </div>

        <div className='flex flex-col items-center justify-center  my-[80px]'>
             <form
          onSubmit={handleTryNow}
          className="mt-6 bg-gray-50 p-4 rounded-lg shadow-inner flex flex-col space-y-3 md:w-[30%] lg:w-[30%] w-[80%]"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            type="submit"
            className="bg-gradient-to-r from-blue-500 to-purple-500 text-white py-2 px-5 rounded-lg hover:scale-105 transition-transform duration-300 shadow-md cursor-pointer"
          >
            🚀 Try Now
          </button>
        </form>
        </div>
        </div>

        
    );
};

export default ViewDetails;
