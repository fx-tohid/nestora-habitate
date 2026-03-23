import React, { use } from 'react';
import { Link, NavLink } from 'react-router';
import '../styles/Navbar.css';
import { AuthContext } from '../provider/AuthProvider';

const Navbar = () => {


    const { user } = use(AuthContext);

    return (
        <header className="bg-white shadow-sm sticky top-0 z-50">
            <div className="w-10/12 mx-auto flex items-center justify-between px-3 lg:px-6 py-5 lg:py-6">
                {/* Logo */}
                <Link
                    to="/"
                    className="text-2xl lg:text-3xl font-bold text-gray-900 hover:text-primary transition"
                >
                    <span className="text-primary underline">Nest</span>ora Habitate
                </Link>

                {/* Desktop Menu */}
                <nav className="hidden lg:flex items-center gap-4">
                    <NavLink to="/" className="px-4 py-2 text-xl font-medium text-gray-700 hover:text-primary hover:bg-gray-50 rounded-xl active">
                        Home
                    </NavLink>
                    <NavLink to="/services" className="px-4 py-2 text-xl font-medium text-gray-700 hover:text-primary hover:bg-gray-50 rounded-xl active">
                        Services
                    </NavLink>
                    <NavLink to="/profile" className="px-4 py-2 text-xl font-medium text-gray-700 hover:text-primary hover:bg-gray-50 rounded-xl active">
                        Profile
                    </NavLink>
                    <NavLink to="/blogs" className="px-4 py-2 text-xl font-medium text-gray-700 hover:text-primary hover:bg-gray-50 rounded-xl active">
                        Blogs
                    </NavLink>
                    <NavLink to="/about" className="px-4 py-2 text-xl font-medium text-gray-700 hover:text-primary hover:bg-gray-50 rounded-xl active">
                        About
                    </NavLink>
                    <NavLink to="/contact" className="px-4 py-2 text-xl font-medium text-gray-700 hover:text-primary hover:bg-gray-50 rounded-xl active">
                        Contact
                    </NavLink>

                    {/* Login Button */}

                    {
                        !user ? <Link to="/login" className="ml-4 px-10 btn py-6 btn-primary text-xl text-white rounded-lg font-semibold shadow-md hover:shadow-lg transition">Login</Link> : <div className="relative group w-fit cursor-pointer">

                            <img
                                src={user.photoURL}
                                alt="profile"
                                className="w-10 h-10 md:w-12 md:h-12 rounded-full p-0.5 object-cover border-2 border-primary shadow-sm"
                            />

                            <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 bg-black text-white text-sm px-3 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition duration-300 whitespace-nowrap pointer-events-none">
                                {user.displayName}
                            </div>

                        </div>

                    }
                </nav>

                {/* Mobile Menu */}
                <div className="lg:hidden dropdown dropdown-end">
                    <button tabIndex={0} className="btn btn-ghost p-2">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-6 w-6 text-gray-900"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                    <ul
                        tabIndex={0}
                        className="dropdown-content menu p-4 shadow-lg bg-white rounded-xl mt-2 w-52"
                    >
                        <li><NavLink to="/" className="active">Home</NavLink></li>
                        <li><NavLink to="/services" className="active">Services</NavLink></li>
                        <li><NavLink to="/profile" className="active">Profile</NavLink></li>
                        <li><NavLink to="/blogs" className="active">Blogs</NavLink></li>
                        <li><NavLink to="/about" className="active">About</NavLink></li>
                        <li><NavLink to="/contact" className="active">Contact</NavLink></li>
                        {
                            !user ? <li><Link to="/login" className="btn btn-primary w-full mt-2">Login</Link></li> : <h2>Test</h2>
                        }

                    </ul>
                </div>
            </div>
        </header>
    );
};

export default Navbar;