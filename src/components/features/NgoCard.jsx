import React from 'react';
import { MapPin, Phone, CheckCircle, Clock } from 'lucide-react';
import { Button } from '../ui/Button';
import Badge from '../ui/Badge';
import { Link } from 'react-router-dom';

const NgoCard = ({ ngo }) => {
    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-200 flex flex-col h-full">
            <div className="h-48 overflow-hidden relative">
                <img
                    src={ngo.image}
                    alt={ngo.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute top-3 right-3 flex gap-2">
                    {ngo.verified && (
                        <div className="bg-white/90 backdrop-blur-sm p-1.5 rounded-full text-blue-600 shadow-sm" title="Verified NGO">
                            <CheckCircle className="h-4 w-4" />
                        </div>
                    )}
                </div>
                <div className="absolute bottom-3 left-3">
                    <Badge className="bg-white/90 backdrop-blur-sm text-gray-900 shadow-sm border-0 font-semibold">
                        {ngo.category}
                    </Badge>
                </div>
            </div>

            <div className="p-5 flex-1 flex flex-col">
                <h3 className="text-lg font-bold text-gray-900 mb-1">{ngo.name}</h3>
                <div className="flex items-center text-gray-500 text-sm mb-3">
                    <MapPin className="h-3.5 w-3.5 mr-1" />
                    {ngo.area}, {ngo.city}
                </div>

                <p className="text-gray-600 text-sm mb-4 line-clamp-2 flex-grow">
                    {ngo.description}
                </p>

                <div className="space-y-3 mb-5">
                    <div className="flex flex-wrap gap-1.5">
                        {ngo.acceptedFood.slice(0, 3).map((food, i) => (
                            <Badge key={i} variant="secondary" className="text-[10px] uppercase tracking-wide">
                                {food}
                            </Badge>
                        ))}
                        {ngo.acceptedFood.length > 3 && (
                            <Badge variant="secondary" className="text-[10px]">+{ngo.acceptedFood.length - 3}</Badge>
                        )}
                    </div>

                    <div className="flex items-center text-xs text-gray-500 font-medium">
                        {ngo.pickupAvailable ? (
                            <span className="flex items-center text-green-600 bg-green-50 px-2 py-1 rounded-md">
                                <Clock className="h-3 w-3 mr-1" /> Pickup Available
                            </span>
                        ) : (
                            <span className="flex items-center text-orange-600 bg-orange-50 px-2 py-1 rounded-md">
                                <MapPin className="h-3 w-3 mr-1" /> Drop-off Only
                            </span>
                        )}
                    </div>
                </div>

                <div className="flex gap-2 mt-auto">
                    <Button className="w-full" asChild>
                        <Link to={`/directory/${ngo.id}`}>View Details</Link>
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default NgoCard;
