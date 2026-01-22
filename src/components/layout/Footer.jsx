import React from 'react';
import { Heart, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-gray-50 border-t border-gray-200">
            <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center gap-2 mb-4">
                            <img src="/logo.png" alt="Leftovera" className="h-8 w-auto" />
                            <span className="font-bold text-lg text-earth-900">Leftovera</span>
                        </div>
                        <p className="text-earth-500 text-sm">
                            Connecting surplus food with those in need. Bridging the gap between abundance and hunger in India.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase mb-4">Platform</h3>
                        <ul className="space-y-3">
                            <li><Link to="/directory" className="text-gray-500 hover:text-primary-600 text-sm">Find NGOs</Link></li>
                            <li><Link to="/restaurants" className="text-gray-500 hover:text-primary-600 text-sm">For Donors</Link></li>
                            <li><Link to="/for-ngos" className="text-gray-500 hover:text-primary-600 text-sm">List Organization</Link></li>
                            <li><Link to="/about" className="text-gray-500 hover:text-primary-600 text-sm">About Us</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase mb-4">Connect</h3>
                        <ul className="space-y-3">
                            <li className="flex items-start gap-3">
                                <Mail className="h-5 w-5 text-earth-400 mt-0.5" />
                                <span className="text-earth-500 text-sm">rohit.bhanose@gmail.com</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <MapPin className="h-5 w-5 text-gray-400 mt-0.5" />
                                <span className="text-gray-500 text-sm">Pune, India</span>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase mb-4">Student Initiative</h3>
                        <p className="text-gray-500 text-sm mb-4">
                            This is a non-profit student initiative project to reduce food waste.
                        </p>
                    </div>
                </div>
            </div>
            <div className="mt-8 border-t border-gray-200 pt-8">
                <p className="text-xs text-earth-400 mb-2">
                    NGO names and logos are used for identification purposes only. Leftovera does not claim formal partnerships unless explicitly stated.
                </p>
                <div className="flex items-center justify-between">
                    <p className="text-base text-earth-400">
                        &copy; {new Date().getFullYear()} Leftovera. Open Source Social Impact.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
