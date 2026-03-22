import React, { use } from 'react';

import EstateCard from './EstateCard';
import { Link } from 'react-router';

const Estates = ({ dataPromise }) => {

    const datas = use(dataPromise)
    console.log(datas)

    return (
        <div className='w-10/12 mx-auto'>
            {/* This is hello world */}
            <div className="flex justify-between items-center mt-9 mb-6">
                {/* Section Title */}
                <h2 className="text-4xl md:text-5xl font-bold text-gray-800">
                    <span className="text-primary">Dream Homes</span> for You
                </h2>

                {/* View All Link / Button */}
                <Link
                to={'/services'}
                    href="#all-homes"
                    className="text-primary font-semibold hover:underline text-lg md:text-xl"
                >
                    View All Homes
                </Link>
            </div>
            <div className='grid grid-cols-4 gap-2'>
                {
                    datas.slice(0, 4).map(data => <EstateCard estates={data} />)
                }
            </div>
        </div>
    );
};

export default Estates;