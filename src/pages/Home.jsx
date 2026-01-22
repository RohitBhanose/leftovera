import React from 'react';
import { Button } from '../components/ui/Button';
import { ArrowRight, Search, Store, Building2, Leaf, Heart, Globe, RefreshCcw, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="flex flex-col min-h-[calc(100vh-4rem)] bg-earth-50">
            {/* Impact Banner */}
            <div className="bg-primary-50 border-b border-primary-100 py-3 hidden md:block">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-center items-center gap-3 text-sm text-primary-900 font-medium">
                    <Globe className="h-4 w-4" />
                    <span>Did you know? India wastes 68 million tonnes of food annually while millions go hungry.</span>
                </div>
            </div>

            {/* Hero Section */}
            <section className="relative pt-16 pb-20 lg:pt-24 lg:pb-28 overflow-hidden" style={{ backgroundImage: "url('/images/home_bg.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
                <div className="absolute inset-0 bg-white/90"></div> {/* Overlay for readability */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <div className="inline-flex items-center rounded-full px-3 py-1 text-sm font-semibold text-earth-600 bg-earth-100 mb-8 border border-earth-200">
                        <span className="flex h-2 w-2 rounded-full bg-primary-500 mr-2"></span>
                        Good food deserves a second chance
                    </div>

                    <h1 className="text-4xl tracking-tight font-extrabold text-earth-900 sm:text-5xl md:text-6xl lg:text-7xl mb-6">
                        <span className="block">Bridge the Gap Between</span>
                        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-primary-800">
                            Surplus & Scarcity
                        </span>
                    </h1>

                    <p className="mt-6 max-w-2xl mx-auto text-xl text-earth-600 mb-10">
                        Leftovera connects restaurants and stores with trusted NGOs.
                        <br className="hidden md:block" />
                        We are a discovery platform reducing waste, responsibly.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button size="lg" className="gap-2 h-14 text-lg bg-primary-700 hover:bg-primary-800" asChild>
                            <Link to="/directory">
                                <Search className="h-5 w-5" />
                                Find NGOs Near You
                            </Link>
                        </Button>

                        <Button size="lg" variant="outline" className="gap-2 h-14 text-lg" asChild>
                            <Link to="/restaurants">
                                <Store className="h-5 w-5" />
                                For Restaurants
                            </Link>
                        </Button>
                    </div>
                </div>
            </section>

            {/* Connection Section */}
            <section className="py-20 bg-earth-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">
                        <div className="w-full md:w-1/2">
                            <div className="bg-white p-8 rounded-2xl shadow-sm border border-earth-100">
                                <h3 className="text-2xl font-bold text-earth-900 mb-4">
                                    The Paradox of Plenty
                                </h3>

                                <div className="space-y-4">
                                    <div className="flex items-start gap-4">
                                        <div className="bg-red-50 p-2 rounded-lg text-red-600">
                                            <Building2 className="h-5 w-5" />
                                        </div>
                                        <div>
                                            <span className="block font-bold text-earth-800">
                                                40% of food produced
                                            </span>
                                            <span className="text-earth-600 text-sm">
                                                is wasted annually in India.
                                            </span>
                                        </div>
                                    </div>

                                    <div className="w-full h-px bg-earth-100"></div>

                                    <div className="flex items-start gap-4">
                                        <div className="bg-primary-50 p-2 rounded-lg text-primary-600">
                                            <Users className="h-5 w-5" />
                                        </div>
                                        <div>
                                            <span className="block font-bold text-earth-800">
                                                190 Million People
                                            </span>
                                            <span className="text-earth-600 text-sm">
                                                go to bed hungry every night.
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="w-full md:w-1/2">
                            <span className="text-primary-600 font-semibold uppercase text-sm">
                                Our Mission
                            </span>
                            <h2 className="text-3xl font-bold text-earth-900 mt-2 mb-6">
                                Turning Surplus into Sustenance
                            </h2>

                            <p className="text-lg text-earth-600 mb-6">
                                Leftovera helps you find NGOs already redistributing food — responsibly.
                            </p>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-4 bg-white rounded-xl border border-earth-100">
                                    <RefreshCcw className="h-6 w-6 text-primary-600 mb-2" />
                                    <span className="font-semibold">Redistribute</span>
                                </div>

                                <div className="p-4 bg-white rounded-xl border border-earth-100">
                                    <Leaf className="h-6 w-6 text-green-600 mb-2" />
                                    <span className="font-semibold">Compost</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
