import React from 'react';
import Navbar from '../components/Navbar';
import { Outlet } from 'react-router';
import Footer from '../components/Footer';

const Root = () => {
    return (
        <div>
            {/* <h2 className='text-3xl'>Hello world</h2> */}
            <header className=''>
                <Navbar />
            </header>
            <Outlet />
            <footer>
                <Footer/>
            </footer>
        </div>
    );
};

export default Root;