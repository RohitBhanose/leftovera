import React from 'react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

const ForNgos = () => {
    return (
        <div className="bg-white min-h-screen py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">List Your Organization</h1>
                    <p className="mt-4 text-lg text-gray-500">
                        Join our network to connect with local food donors and receive surplus food for your cause.
                    </p>
                </div>

                <div className="bg-gray-50 py-8 px-6 shadow-sm rounded-xl border border-gray-100">
                    <form className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="orgName" className="block text-sm font-medium text-gray-700">Organization Name</label>
                                <Input id="orgName" placeholder="e.g. Feeding India" className="mt-1" />
                            </div>
                            <div>
                                <label htmlFor="regNo" className="block text-sm font-medium text-gray-700">Registration Number</label>
                                <Input id="regNo" placeholder="Optional" className="mt-1" />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="contactName" className="block text-sm font-medium text-gray-700">Contact Person</label>
                                <Input id="contactName" placeholder="Full Name" className="mt-1" />
                            </div>
                            <div>
                                <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone Number</label>
                                <Input id="phone" placeholder="+91 98765 43210" className="mt-1" />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
                            <Input id="email" type="email" placeholder="contact@ngo.org" className="mt-1" />
                        </div>

                        <div>
                            <label htmlFor="address" className="block text-sm font-medium text-gray-700">Address / Area</label>
                            <textarea
                                id="address"
                                rows={3}
                                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-primary-500 focus:ring-primary-500 outline-none transition-colors"
                                placeholder="Where are you located?"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Food Accepted (Select all that apply)</label>
                            <div className="space-y-2">
                                <div className="flex items-center">
                                    <input id="cooked" type="checkbox" className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded" />
                                    <label htmlFor="cooked" className="ml-2 block text-sm text-gray-900">Cooked Food (Same Day)</label>
                                </div>
                                <div className="flex items-center">
                                    <input id="packaged" type="checkbox" className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded" />
                                    <label htmlFor="packaged" className="ml-2 block text-sm text-gray-900">Packaged / Dry Rations</label>
                                </div>
                                <div className="flex items-center">
                                    <input id="raw" type="checkbox" className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded" />
                                    <label htmlFor="raw" className="ml-2 block text-sm text-gray-900">Raw Ingredients (Vegetables, Grains)</label>
                                </div>
                            </div>
                        </div>

                        <div className="pt-4">
                            <Button className="w-full h-12 text-lg">Submit Application</Button>
                            <p className="mt-2 text-xs text-center text-gray-500">
                                By submitting, you agree to our terms of service and hygiene guidelines.
                            </p>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ForNgos;
