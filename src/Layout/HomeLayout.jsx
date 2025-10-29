import React from 'react';
import Navber from '../components/MainLayout/Navber';
import { Outlet } from 'react-router';
import Footer from '../components/MainLayout/Footer';

const HomeLayout = () => {
    return (
        <div>
            <nav className='container mx-auto mt-10 md:px-3 md:px-0 lg:px-0'>
                <Navber></Navber>
            </nav>
            <main className=' container mx-auto'>
                <Outlet>

                </Outlet>
            </main>

            <footer>
                <Footer>

                </Footer>
            </footer>
        </div>
    );
};

export default HomeLayout;