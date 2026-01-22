import React from 'react';
import { Check, Info, AlertTriangle, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';

const ForRestaurants = () => {
    return (
        <div className="bg-white min-h-screen pb-12">
            <div className="bg-primary-50 py-16 md:py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl mb-6">
                        Partner for a Purpose
                    </h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
                        Turn your surplus inventory into social impact. Join hundreds of restaurants and grocery stores fighting hunger.
                    </p>
                    <Button size="lg" asChild>
                        <Link to="/directory">Find an NGO Near You</Link>
                    </Button>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
                    <div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-6">Why Donate?</h2>
                        <div className="space-y-6">
                            <div className="flex gap-4">
                                <div className="bg-green-100 p-2 rounded-full h-10 w-10 flex items-center justify-center text-green-600 shrink-0">
                                    <Check className="h-6 w-6" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-900 text-lg">Reduce Disposal Costs</h3>
                                    <p className="text-gray-500">Save money on waste management and landfill fees by donating edible food.</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="bg-green-100 p-2 rounded-full h-10 w-10 flex items-center justify-center text-green-600 shrink-0">
                                    <Check className="h-6 w-6" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-900 text-lg">Tax Benefits</h3>
                                    <p className="text-gray-500">Donations to registered charities are often eligible for tax deductions (80G).</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="bg-green-100 p-2 rounded-full h-10 w-10 flex items-center justify-center text-green-600 shrink-0">
                                    <Check className="h-6 w-6" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-900 text-lg">Corporate Social Responsibility</h3>
                                    <p className="text-gray-500">Enhance your brand image and connect with your community values.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="bg-gray-100 rounded-2xl h-96 flex items-center justify-center">
                        <img
                            src="https://images.unsplash.com/photo-1577563908411-5077b6dc7624?auto=format&fit=crop&q=80&w=1000"
                            alt="Restaurant Staff"
                            className="w-full h-full object-cover rounded-2xl opacity-90 hover:opacity-100 transition-opacity"
                        />
                    </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Simple Hygiene Checklist</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <div className=" p-4 bg-gray-50 rounded-lg border border-gray-100">
                            <h3 className="font-semibold flex items-center gap-2 mb-2">
                                <Info className="h-4 w-4 text-blue-500" /> Food Temperature
                            </h3>
                            <p className="text-sm text-gray-600">Hot food must be kept above 60°C and cold food below 5°C until pickup.</p>
                        </div>
                        <div className=" p-4 bg-gray-50 rounded-lg border border-gray-100">
                            <h3 className="font-semibold flex items-center gap-2 mb-2">
                                <Info className="h-4 w-4 text-blue-500" /> Packaging
                            </h3>
                            <p className="text-sm text-gray-600">Use clean, food-grade containers. Avoid glass if possible to prevent breakage.</p>
                        </div>
                        <div className=" p-4 bg-gray-50 rounded-lg border border-gray-100">
                            <h3 className="font-semibold flex items-center gap-2 mb-2">
                                <AlertTriangle className="h-4 w-4 text-orange-500" /> Shelf Life
                            </h3>
                            <p className="text-sm text-gray-600">Do not donate food that has passed its expiry date or looks spoiled.</p>
                        </div>
                    </div>

                    <div className="mt-8 text-center">
                        <p className="text-gray-500 mb-4">Ready to start?</p>
                        <Button asChild>
                            <Link to="/directory">Find Nearby NGOs <ArrowRight className="h-4 w-4 ml-2" /></Link>
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ForRestaurants;
