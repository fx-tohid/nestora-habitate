import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { IoLocationOutline } from 'react-icons/io5';
import { MdOutlineBathroom, MdOutlineBedroomParent } from 'react-icons/md';
import { useLoaderData, useParams } from 'react-router';

const EstateDetails = () => {

    const datas = useLoaderData();
    const { id } = useParams()
    const [estate, setEstate] = useState([])
    const { facilities } = estate;

    useEffect(() => {
        const filteredData = datas.find(data => data.id == id);
        console.log(filteredData);
        setEstate(filteredData);
    }, [datas, id])
    // console.log(datas)
    return (
        <section className="bg-gray-50 min-h-screen">

            <Helmet>
                <title>{`Nestora | ${estate.estate_title}`}</title>
            </Helmet>

            {/* HERO */}
            <div className="relative h-70 md:h-130">
                <img src={estate.image} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/60" />

                <div className="absolute bottom-6 left-6 md:left-12 text-white">
                    <h1 className="text-3xl md:text-5xl font-bold mb-2">
                        {estate.estate_title}
                    </h1>
                    <p className="flex items-center gap-2 text-lg opacity-90">
                        <IoLocationOutline /> {estate.location}
                    </p>
                </div>
            </div>

            {/* MAIN CONTAINER */}
            <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 grid grid-cols-1 lg:grid-cols-3 gap-10">

                {/* LEFT CONTENT */}
                <div className="lg:col-span-2 space-y-10">

                    {/* PRICE + STATUS */}
                    <div className="flex justify-between items-center border-b pb-6">
                        <h2 className="text-3xl font-bold text-primary">
                            {estate.price}
                        </h2>

                        <span className="px-5 py-2 bg-secondary text-white rounded-full text-sm font-medium capitalize">
                            For {estate.status}
                        </span>
                    </div>

                    {/* QUICK INFO */}
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">

                        <div className="bg-white p-5 rounded-2xl shadow-sm text-center">
                            <MdOutlineBedroomParent size={28} className="mx-auto mb-2" />
                            <p className="font-semibold">{estate.bedrooms} Bedrooms</p>
                        </div>

                        <div className="bg-white p-5 rounded-2xl shadow-sm text-center">
                            <MdOutlineBathroom size={28} className="mx-auto mb-2" />
                            <p className="font-semibold">{estate.bathrooms} Bathrooms</p>
                        </div>

                        <div className="bg-white p-5 rounded-2xl shadow-sm text-center">
                            
                            <p className="text-xl font-bold">{estate.area}</p>
                            <p className="text-sm text-gray-500 mt-1">Area</p>
                        </div>

                    </div>

                    {/* DESCRIPTION */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm">
                        <h3 className="text-2xl font-semibold mb-4">
                            Description
                        </h3>
                        <p className="text-gray-600 leading-relaxed">
                            {estate.description}
                        </p>
                    </div>

                    {/* FACILITIES */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm">
                        <h3 className="text-2xl font-semibold mb-5">
                            Facilities & Amenities
                        </h3>

                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {
                                facilities?.map((face, idx) => <div
                                    key={idx}
                                    className="border rounded-xl px-4 py-3 text-center font-medium hover:bg-primary hover:text-white transition"
                                >
                                    {face}
                                </div>)
                            }
                        </div>
                    </div>

                </div>

                {/* RIGHT SIDEBAR */}
                <div className="lg:sticky lg:top-24 h-fit">

                    <div className="bg-white p-6 rounded-2xl shadow-lg border space-y-4">

                        <h3 className="text-xl font-bold">
                            Contact Agent
                        </h3>

                        <input
                            type="text"
                            placeholder="Your Name"
                            className="input input-bordered w-full"
                        />

                        <input
                            type="email"
                            placeholder="Your Email"
                            className="input input-bordered w-full"
                        />

                        <textarea
                            placeholder="Message"
                            className="textarea textarea-bordered w-full"
                        />

                        <button className="w-full py-3 bg-primary text-white rounded-xl font-semibold hover:bg-primary/90 transition">
                            Send Inquiry
                        </button>

                        <button className="w-full py-3 bg-secondary text-white rounded-xl font-semibold hover:bg-secondary/90 transition">
                            Book Visit
                        </button>
                    </div>

                </div>

            </div>
        </section>
    );
};

export default EstateDetails;