import React from "react";
import { Link } from "react-router";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-6 py-12 grid gap-10 md:grid-cols-2 lg:grid-cols-4">

        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">
            <span className="text-secondary underline">Nest</span>ora Habitate
          </h2>
          <p className="text-sm leading-relaxed">
            Discover premium residential properties tailored to your lifestyle.
            We help you find your dream home with trust and excellence.
          </p>

          {/* Social Icons */}
          <div className="flex gap-4 mt-6">
            <a className="p-2 bg-gray-800 rounded-full hover:bg-primary transition">
              <FaFacebookF />
            </a>
            <a className="p-2 bg-gray-800 rounded-full hover:bg-primary transition">
              <FaTwitter />
            </a>
            <a className="p-2 bg-gray-800 rounded-full hover:bg-primary transition">
              <FaInstagram />
            </a>
            <a className="p-2 bg-gray-800 rounded-full hover:bg-primary transition">
              <FaLinkedinIn />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li><Link to="/" className="hover:text-secondary transition hover:underline">Home</Link></li>
            <li><Link to="/services" className="hover:text-secondary transition hover:underline">Services</Link></li>
            <li><Link to="/blogs" className="hover:text-secondary transition hover:underline">Blogs</Link></li>
            <li><Link to="/about" className="hover:text-secondary transition hover:underline">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-secondary transition hover:underline">Contact</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">Contact Us</h3>
          <ul className="space-y-3 text-sm">
            <li>📍 Dhaka, Bangladesh</li>
            <li>📞 +880 1234-567890</li>
            <li>📧 support@nestorahabitate.com</li>
            <li>🕒 Sun - Thu: 9AM - 6PM</li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">Newsletter</h3>
          <p className="text-sm mb-4">
            Subscribe to get latest property updates and offers.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-2">
            <input
              type="email"
              placeholder="Your email"
              className="w-full px-4 py-2 rounded bg-gray-800 text-white outline-none"
            />
            <button className="px-5 py-2 bg-primary hover:bg-secondary cursor-pointer text-white rounded  transition">
              Subscribe
            </button>
          </div>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 text-center py-4 text-sm">
        © {new Date().getFullYear()} Nestora Habitate. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;