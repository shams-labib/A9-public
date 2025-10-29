import React from 'react';
import useFetchData from '../../Contexts/useFetchData';
import CardDetails from './CardDetails';
import Loader from '../../Loading/Loader';
import { FaLongArrowAltRight } from 'react-icons/fa';
import { Link } from 'react-router';

const Card = () => {
    const {data, loading} = useFetchData();
     
    const sliceData = data.slice(0,6);
    return (
        <div>
            <div className="text-center  my-[70px]">
                <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-800">
                  Upcoming   Popular Toys
                </h2>
                <p className="text-gray-500 mt-4  text-sm sm:text-base">
                    Discover the most loved toys that everyone’s talking about!
                </p>
            </div>
           {
            loading ? <Loader></Loader> : <div className='grid lg:grid-cols-3 md:grid-cols-2 px-4 md:px-0 lg:px-0 gap-7 mt-10'>
             {sliceData.map((toy, idx) => (
            <CardDetails key={toy.toyId} item={toy} idx={idx} />
          ))}
           </div>
           }
           <div className='mt-10 flex items-center justify-center'>
            <Link to={'/toys'} className='flex gap-1 items-center  btn bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold'> See All Toys <FaLongArrowAltRight /></Link>
           </div>
        </div>
    );
};

export default Card;