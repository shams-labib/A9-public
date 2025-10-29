import React from 'react';
import useFetchData from '../Contexts/useFetchData';
import CardDetails from './Home page section/CardDetails';
import Loader from '../Loading/Loader';
import { Helmet } from 'react-helmet';

const Toys = () => {

    const {data, loading} = useFetchData();

    return (
        <div className='md:my-[80px] space-y-[60px] mt-10 '>

         <Helmet>
          <title>Available | Toytopia</title>
         </Helmet>

            <div className="text-center">
  <h2 className="text-4xl md:text-5xl font-extrabold text-purple-600">
    Toytopia Awaits!
  </h2>
  <p className="text-lg md:text-xl text-gray-700 mt-3">
    Dive into a world of fun, imagination, and endless adventures!
  </p>
</div>
       {
        loading ? <Loader></Loader> :  <div className='grid lg:grid-cols-3 md:grid-cols-2 px-4 md:px-0 lg:px-0 gap-7 mt-10'>
            {
                data.map(item => <CardDetails item={item} key={item.toyId}></CardDetails>)
            }
        </div>
       }
        </div>
    );
};

export default Toys;