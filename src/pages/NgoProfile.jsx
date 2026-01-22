import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Phone, Mail, Clock, CheckCircle, Share2, AlertCircle } from 'lucide-react';
import { Button } from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import { ngos } from '../data/ngos';

const NgoProfile = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const ngo = ngos.find(n => n.id === parseInt(id));

    if (!ngo) {
        return (
            <div className="min-h-[50vh] flex flex-col items-center justify-center p-4">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">NGO Not Found</h2>
                <p className="text-gray-500 mb-6">The organization you are looking for does not exist or has been removed.</p>
                <Button onClick={() => navigate('/directory')}>Back to Directory</Button>
            </div>
        );
    }

    return (
        <div className="bg-gray-50 min-h-screen pb-12">
            {/* Breadcrumb / Back */}
            <div className="bg-white border-b border-gray-200 sticky top-16 z-30">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <Link to="/directory" className="inline-flex items-center text-sm text-gray-500 hover:text-gray-800 transition-colors">
                        <ArrowLeft className="h-4 w-4 mr-1" /> Back to Directory
                    </Link>
                </div>
            </div>

            {/* Hero Header */}
            <div className="bg-white shadow-sm pb-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="relative h-64 md:h-80 rounded-2xl overflow-hidden mt-6 mb-8">
                        <img src={ngo.image} alt={ngo.name} className="w-full h-full object-cover" />
                        <div className="absolute top-4 right-4 flex gap-2">
                            <button className="bg-white/90 p-2 rounded-full text-gray-700 hover:bg-white shadow-sm transition-all">
                                <Share2 className="h-5 w-5" />
                            </button>
                        </div>
                        {ngo.verified && (
                            <div className="absolute bottom-4 left-4 bg-white/95 px-3 py-1.5 rounded-full flex items-center shadow-lg">
                                <CheckCircle className="h-4 w-4 text-blue-600 mr-1.5" />
                                <span className="text-sm font-semibold text-gray-900">Verified Organization</span>
                            </div>
                        )}
                    </div>

                    <div className="flex flex-col md:flex-row justify-between items-start gap-6">
                        <div>
                            <div className="flex items-center gap-3 mb-2">
                                <h1 className="text-3xl md:text-4xl font-bold text-gray-900">{ngo.name}</h1>
                                <Badge className="text-sm px-3 py-1">{ngo.category}</Badge>
                            </div>
                            <div className="flex items-center text-gray-500 mb-6">
                                <MapPin className="h-5 w-5 mr-1.5 text-gray-400" />
                                <span className="text-lg">{ngo.area}, {ngo.city}</span>
                            </div>
                        </div>

                        <div className="flex gap-3 w-full md:w-auto">
                            <Button size="lg" className="flex-1 md:flex-none" onClick={() => window.open(ngo.website, '_blank')}>
                                Visit Website
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Info */}
                    <div className="lg:col-span-2 space-y-8">
                        <section className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                            <h2 className="text-xl font-bold text-gray-900 mb-4">About the Organization</h2>
                            <p className="text-gray-600 leading-relaxed text-lg">
                                {ngo.description}
                            </p>
                            <p className="text-gray-600 leading-relaxed mt-4">
                                We are committed to ensuring no food goes to waste while there are hungry people in our city.
                                Our team of volunteers works round the clock to collect surplus food and reach the most vulnerable communities.
                            </p>
                        </section>

                        <section className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                            <h2 className="text-xl font-bold text-gray-900 mb-6">Donation Guidelines</h2>

                            <div className="mb-6">
                                <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Accepted Food Items</h3>
                                <div className="flex flex-wrap gap-2">
                                    {ngo.acceptedFood.map((food, i) => (
                                        <Badge key={i} variant="secondary" className="px-3 py-1.5 text-sm bg-green-50 text-green-800 border-green-100">
                                            {food}
                                        </Badge>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-orange-50 rounded-xl p-5 border border-orange-100 flex items-start">
                                <AlertCircle className="h-6 w-6 text-orange-600 mt-0.5 mr-3 shrink-0" />
                                <div>
                                    <h4 className="font-semibold text-orange-900 mb-1">Important Note</h4>
                                    <p className="text-sm text-orange-800">
                                        Food must be fresh and hygienic. Cooked food should be donated within 2 hours of preparation.
                                    </p>
                                </div>
                            </div>
                        </section>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                            <h3 className="text-lg font-bold text-gray-900 mb-4">Logistics</h3>
                            <ul className="space-y-4">
                                <li className="flex items-start">
                                    <div className={`p-2 rounded-lg mr-3 ${ngo.pickupAvailable ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-500'}`}>
                                        <CheckCircle className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <span className="block font-medium text-gray-900">Pickup Available</span>
                                        <span className="text-sm text-gray-500">
                                            {ngo.pickupAvailable ? 'We can pick up from your location.' : 'Please drop off donations.'}
                                        </span>
                                    </div>
                                </li>
                                <li className="flex items-start">
                                    <div className="p-2 rounded-lg bg-blue-100 text-blue-600 mr-3">
                                        <Clock className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <span className="block font-medium text-gray-900">Timings</span>
                                        <span className="text-sm text-gray-500">8:00 AM - 9:00 PM (Daily)</span>
                                    </div>
                                </li>
                            </ul>
                        </div>

                        <div className="bg-primary-50 p-6 rounded-2xl border border-primary-100">
                            <h3 className="text-lg font-bold text-primary-900 mb-2">Want to partner?</h3>
                            <p className="text-primary-700 text-sm mb-4">
                                Restaurants and grocery stores can sign up for recurring donations.
                            </p>
                            <Button className="w-full bg-primary-600 hover:bg-primary-700" onClick={() => window.open(ngo.website, '_blank')}>Partner Request</Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NgoProfile;
