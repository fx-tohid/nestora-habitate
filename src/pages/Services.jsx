import React from 'react';
import { useLoaderData, useParams } from 'react-router';
import EstateCard from '../components/EstateCard';
import { Helmet } from 'react-helmet-async';

const Services = () => {
    const datas = useLoaderData()
    return (

        <div className='w-10/12 mx-auto'>
            <Helmet>
                <title>Nestora | All Services</title>
            </Helmet>
            {/* This is hello world */}
            <div className="flex justify-between items-center mt-9 mb-6">
                {/* Section Title */}
                <h2 className="text-4xl md:text-5xl font-bold text-gray-800">
                    All your <span className="text-primary">dream homes</span>
                </h2>

            </div>
            <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-2'>
                {
                    datas.map(data => <EstateCard key={data.id} estates={data} />)
                }
            </div>
        </div>
    );
};

export default Services;