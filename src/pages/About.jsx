import React from 'react';
import { Target, Users, TrendingUp, Heart, Globe, Leaf } from 'lucide-react';

const About = () => {
    return (
        <div className="bg-earth-50 min-h-screen">
            {/* Hero */}
            <div className="text-center py-20 px-4 bg-white border-b border-earth-100">
                <h1 className="text-4xl font-extrabold text-earth-900 mb-6">About Us</h1>
                <p className="max-w-2xl mx-auto text-xl text-earth-600 leading-relaxed">
                    Leftovera is a student-made initiative focused on addressing two connected challenges:
                    <span className="font-semibold text-primary-700"> food wastage</span> and
                    <span className="font-semibold text-primary-700"> hunger</span>.
                </p>
            </div>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                {/* Mission Statement */}
                <div className="prose prose-lg prose-earth mx-auto text-earth-700 mb-16">
                    <p className="mb-6">
                        Every day, large quantities of edible food are discarded by restaurants, grocery stores, and food establishments,
                        while many individuals and communities struggle with food insecurity. In many cases, the problem is not unwillingness,
                        but the lack of awareness about whom to contact and how to donate safely.
                    </p>
                    <p className="mb-8">
                        <span className="font-bold text-earth-900">Leftovera</span> bridges this gap by serving as a curated directory
                        of NGOs and non-profits that actively redistribute surplus and leftover food. Instead of creating a new logistics system,
                        Leftovera helps food businesses discover existing organizations that already work on food recovery, redistribution,
                        animal feed, and composting.
                    </p>

                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-earth-200 my-10">
                        <h3 className="text-xl font-bold text-earth-900 mb-4 flex items-center gap-2">
                            <Target className="h-6 w-6 text-primary-600" />
                            Our Goal is Simple:
                        </h3>
                        <ul className="space-y-3 list-none pl-0">
                            <li className="flex items-start gap-3">
                                <span className="h-2 w-2 rounded-full bg-primary-500 mt-2.5"></span>
                                <span>Reduce avoidable food waste</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="h-2 w-2 rounded-full bg-primary-500 mt-2.5"></span>
                                <span>Improve access to food for people and animals in need</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="h-2 w-2 rounded-full bg-primary-500 mt-2.5"></span>
                                <span>Encourage responsible and informed food redistribution</span>
                            </li>
                        </ul>
                    </div>

                    <p>
                        Leftovera is built as an awareness-driven, research-backed platform, designed to support sustainable practices
                        and strengthen connections between food businesses and impact-focused organizations.
                    </p>
                </div>

                {/* Future Scope */}
                <div className="border-t border-earth-200 pt-16">
                    <h2 className="text-3xl font-bold text-center text-earth-900 mb-12">Future Scope</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-earth-100 hover:border-primary-200 transition-colors">
                            <div className="h-12 w-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-4">
                                <Globe className="h-6 w-6" />
                            </div>
                            <h3 className="text-lg font-bold text-earth-900 mb-2">Verified Badges</h3>
                            <p className="text-sm text-earth-600">
                                Strict verification with site visits to ensure legitimacy and hygiene.
                            </p>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-earth-100 hover:border-primary-200 transition-colors">
                            <div className="h-12 w-12 bg-green-50 text-green-600 rounded-full flex items-center justify-center mb-4">
                                <TrendingUp className="h-6 w-6" />
                            </div>
                            <h3 className="text-lg font-bold text-earth-900 mb-2">City Expansion</h3>
                            <p className="text-sm text-earth-600">
                                Expanding to Tier-2 and Tier-3 cities to support unorganized distribution networks.
                            </p>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-earth-100 hover:border-primary-200 transition-colors">
                            <div className="h-12 w-12 bg-purple-50 text-purple-600 rounded-full flex items-center justify-center mb-4">
                                <Users className="h-6 w-6" />
                            </div>
                            <h3 className="text-lg font-bold text-earth-900 mb-2">Awareness Campaigns</h3>
                            <p className="text-sm text-earth-600">
                                Partnering with colleges to run drives about food waste and volunteering.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
