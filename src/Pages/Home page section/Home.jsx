import React from 'react';
import Slider from './Slider';
import Card from './Card';
import Hero from './Hero';
import WhyChooseUs from './WhyeChooseUs';
import { Helmet } from 'react-helmet';

const Home = () => {
    
    return (
        <div>
            <Helmet>
                <title>Home | Toytopia</title>
            </Helmet>
            <div>
               <Hero></Hero>
            </div>
             <div>
                <Card></Card>
            </div>
            <div className='mt-8'>
                <Slider></Slider>
            </div>
            <div>
                <WhyChooseUs></WhyChooseUs>
            </div>
        </div>
    );
};

export default Home;