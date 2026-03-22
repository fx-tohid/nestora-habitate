import React, { Suspense } from 'react';
import BannerSlider from '../components/BannerSlider';
import { Helmet } from 'react-helmet-async';
import Estates from '../components/Estates';
import { ToastContainer } from 'react-toastify';
import Loading from '../components/Loading';

const Home = () => {
    const promise = fetch('/estatesData.json').then(res => res.json())

    return (
        <div>
            <Helmet>
                <title>Nestora | Home</title>
            </Helmet>
            <BannerSlider />
            {/* this is hero */}
            <Suspense fallback={<Loading/>}>
                <Estates dataPromise={promise} />
            </Suspense>

            {/* Containers */}

            <ToastContainer />
        </div>
    );
};

export default Home;