import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <img 
                src="/f7179b4e-eb56-48db-85f4-00276933e9e8.jpeg" 
                alt="S&E Asset Solutions Logo" 
                className="h-10 w-auto"
              />
              <div>
                <h3 className="text-xl font-bold">S&E Asset Solutions</h3>
                <p className="text-pink-400 text-sm font-medium">Professional Asset Finance</p>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Your trusted partner in asset finance, providing professional solutions 
              for all your business equipment and asset funding needs.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Information</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-pink-400" />
                <a 
                  href="mailto:info@seassetsolutions.com.au" 
                  className="text-gray-300 hover:text-pink-400 transition-colors"
                >
                  info@seassetsolutions.com.au
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-pink-400" />
                <a 
                  href="tel:0420273864" 
                  className="text-gray-300 hover:text-pink-400 transition-colors"
                >
                  0420 273 864
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-pink-400" />
                <span className="text-gray-300">Australia</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Our Services</h4>
            <ul className="space-y-2 text-gray-300">
              <li>Asset Finance Solutions</li>
              <li>Equipment Financing</li>
              <li>Commercial Vehicle Finance</li>
              <li>Business Asset Funding</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2025 S&E Asset Solutions. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}