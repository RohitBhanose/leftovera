import React, { useState, useMemo } from 'react';
import { Search, Filter, MapPin } from 'lucide-react';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import NgoCard from '../components/features/NgoCard';
import { ngos } from '../data/ngos';

const Directory = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCity, setSelectedCity] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');

    const cities = [...new Set(ngos.map(ngo => ngo.city))];
    const categories = [...new Set(ngos.map(ngo => ngo.category))];

    const filteredNgos = useMemo(() => {
        return ngos.filter(ngo => {
            const matchesSearch = ngo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                ngo.description.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesCity = selectedCity ? ngo.city === selectedCity : true;
            const matchesCategory = selectedCategory ? ngo.category === selectedCategory : true;

            return matchesSearch && matchesCity && matchesCategory;
        });
    }, [searchTerm, selectedCity, selectedCategory]);

    return (
        <div className="bg-gray-50 min-h-screen pb-20">
            {/* Header / Search Section */}
            <div className="bg-white border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                    <h1 className="text-3xl font-bold text-gray-900 mb-4">Find NGOs Near You</h1>
                    <p className="text-gray-500 max-w-2xl mb-8">
                        Browse our verified list of organizations accepting food donations. Filter by location or donation type.
                    </p>

                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="relative flex-grow">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <Input
                                placeholder="Search NGOs by name..."
                                className="pl-10 h-12"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>

                        <div className="flex gap-4 flex-col sm:flex-row">
                            <div className="relative min-w-[180px]">
                                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                                <select
                                    className="flex h-12 w-full items-center justify-between rounded-md border border-gray-300 bg-white px-3 py-2 pl-10 text-sm ring-offset-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 appearance-none"
                                    value={selectedCity}
                                    onChange={(e) => setSelectedCity(e.target.value)}
                                >
                                    <option value="">All Cities</option>
                                    {cities.map(city => (
                                        <option key={city} value={city}>{city}</option>
                                    ))}
                                </select>
                                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                                    <svg className="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                                </div>
                            </div>

                            <div className="relative min-w-[180px]">
                                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                                <select
                                    className="flex h-12 w-full items-center justify-between rounded-md border border-gray-300 bg-white px-3 py-2 pl-10 text-sm ring-offset-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 appearance-none"
                                    value={selectedCategory}
                                    onChange={(e) => setSelectedCategory(e.target.value)}
                                >
                                    <option value="">All Categories</option>
                                    {categories.map(cat => (
                                        <option key={cat} value={cat}>{cat}</option>
                                    ))}
                                </select>
                                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                                    <svg className="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Results Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-lg font-semibold text-gray-900">
                        {filteredNgos.length} Organization{filteredNgos.length !== 1 ? 's' : ''} Found
                    </h2>
                    {(selectedCity || selectedCategory || searchTerm) && (
                        <Button
                            variant="ghost"
                            className="text-red-500 hover:text-red-600 hover:bg-red-50 h-auto py-1 px-3 text-sm"
                            onClick={() => {
                                setSearchTerm('');
                                setSelectedCity('');
                                setSelectedCategory('');
                            }}
                        >
                            Clear Filters
                        </Button>
                    )}
                </div>

                {filteredNgos.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredNgos.map(ngo => (
                            <NgoCard key={ngo.id} ngo={ngo} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 bg-white rounded-xl border border-dashed border-gray-300">
                        <div className="mx-auto h-12 w-12 text-gray-400 mb-4">
                            <Search className="h-12 w-12" />
                        </div>
                        <h3 className="text-lg font-medium text-gray-900">No NGOs found</h3>
                        <p className="mt-1 text-gray-500">Try adjusting your filters or search terms.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Directory;
