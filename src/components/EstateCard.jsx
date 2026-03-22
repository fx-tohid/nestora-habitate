import React, { useEffect } from 'react';
import { IoCheckmarkDoneSharp, IoLocationOutline, IoResize } from 'react-icons/io5';
import { MdOutlineBathroom, MdOutlineBedroomParent } from 'react-icons/md';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'animate.css';
import Swal from 'sweetalert2'
// import withReactContent from 'sweetalert2-react-content'

const EstateCard = ({ estates }) => {

    // const MySwal = withReactContent(Swal)


    const handleViewDetails = (id) => {

        

        Swal.fire({
            title: 'Something went wrong...',
            text: `You arent logged in, login to access this product '${estates.estate_title}'`,
            icon: 'error',
            confirmButtonText: 'Ahh ok got it!!'
        })
    }

    useEffect(() => {
        AOS.init({
            duration: 1000, // global duration for animations
            once: false, // whether animation should happen only once - while scrolling down
        });
    }, []);


    const { estate_title, segment_name, description, price, status, area, location, image, facilities, bedrooms, bathrooms, id } = estates;

    return (
        <div data-aos="fade-up"
            data-aos-duration="1500"
            data-aos-offset="200"
            data-aos-once="true"
            className="w-full max-w-sm mx-auto my-8 bg-white border border-gray-200 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300">

            {/* Image */}
            <div className="relative">
                <img
                    className="w-full h-70 object-cover"
                    src={image}
                    alt="Luxury Home"
                />
                <span className="absolute top-3 left-3 px-3 py-1 bg-secondary text-white rounded-full text-sm font-semibold shadow">
                    For {status}
                </span>
            </div>

            {/* Content */}
            <div className="p-6">
                {/* Title & Price */}
                <div className="flex animate__fast animate__animated animate__fadeIn animate__delay-1s  justify-between gap-8 items-center mb-2 border-b border-gray-200 pb-2">
                    <h2 className="text-2xl font-bold text-gray-800 ">{estate_title}</h2>
                    <p className="text-lg font-semibold text-primary">{price}</p>
                </div>

                {/* Location */}
                <div className="flex justify-between items-center mt-2">
                    <p className="flex items-center gap-2 text-gray-600 font-medium">
                        <IoLocationOutline size={20} /> {location}
                    </p>
                    <span className="badge badge-md bg-gray-200 text-gray-700 px-3 py-1 rounded-full font-medium shadow-sm">
                        {segment_name}
                    </span>
                </div>

                {/* Features */}
                <div className="flex justify-between items-center mt-4 text-gray-700 font-medium">
                    <p className="flex items-center gap-2"><MdOutlineBathroom size={20} /> {bathrooms} Bathrooms</p>
                    <p className="flex items-center gap-2"><MdOutlineBedroomParent size={20} /> {bedrooms} Bedrooms</p>
                </div>

                <h4 className='mt-4 text-xl font-semibold'>Facilities:</h4>
                <div className="grid grid-cols-2 gap-3 mt-1 text-gray-700">
                    {
                        facilities.map(face => <p className="flex items-center gap-2"><IoCheckmarkDoneSharp size={20} />{face}</p>)
                    }
                </div>

                {/* Button */}
                <button onClick={() => handleViewDetails(id)} className="w-full cursor-pointer mt-6 py-3 bg-primary text-white rounded-2xl font-semibold hover:bg-primary/90 transition">
                    View Property
                </button>
            </div>
        </div>
    );
};

export default EstateCard;