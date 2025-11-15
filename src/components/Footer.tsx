import React from 'react';
import { Mountain, Mail, Phone, MapPin, Facebook, Twitter, Instagram } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center mb-4">
              <Mountain className="h-6 w-6 text-indigo-400" />
              <span className="ml-2 text-xl font-bold">Digital Yatra Nepal</span>
            </div>
            <p className="text-gray-400">Your trusted partner for exploring the beauty of Nepal.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-indigo-400">About Us</a></li>
              <li><a href="#" className="hover:text-indigo-400">Destinations</a></li>
              <li><a href="#" className="hover:text-indigo-400">Tours</a></li>
              <li><a href="#" className="hover:text-indigo-400">Contact</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-2 text-gray-400">
              <li className="flex items-center">
                <Mail className="h-4 w-4 mr-2" />
                info@digitalyatranepal.com
              </li>
              <li className="flex items-center">
                <Phone className="h-4 w-4 mr-2" />
                +977-1-4444444
              </li>
              <li className="flex items-center">
                <MapPin className="h-4 w-4 mr-2" />
                Thamel, Kathmandu, Nepal
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-indigo-400">
                <Facebook className="h-6 w-6" />
              </a>
              <a href="#" className="hover:text-indigo-400">
                <Twitter className="h-6 w-6" />
              </a>
              <a href="#" className="hover:text-indigo-400">
                <Instagram className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 pt-8">
          <p className="text-center text-gray-400">
            © {currentYear} Digital Yatra Nepal. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
