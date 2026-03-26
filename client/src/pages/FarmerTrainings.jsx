import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiCalendar, FiMapPin, FiUser, FiClock, FiArrowLeft, FiCheckCircle } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import trainingService from '../services/trainingService';
import Loader from '../components/common/Loader';

const FarmerTrainings = () => {
    const { user } = useAuth();
    const [loading, setLoading] = useState(true);
    const [trainings, setTrainings] = useState([]);
    const [bookedTrainingIds, setBookedTrainingIds] = useState([]);
    const [activeCategory, setActiveCategory] = useState('All');

    useEffect(() => {
        const fetchTrainings = async () => {
            setLoading(true);
            try {
                const [trainingsResponse, bookingsResponse] = await Promise.all([
                    trainingService.getTrainings(),
                    trainingService.getMyBookedTrainingIds(user?.id)
                ]);

                setTrainings(trainingsResponse.data || []);
                setBookedTrainingIds(bookingsResponse.data || []);
            } catch (error) {
                toast.error('Unable to load trainings right now.');
            } finally {
                setLoading(false);
            }
        };

        if (user?.id) {
            fetchTrainings();
        }
    }, [user?.id]);

    const categories = useMemo(() => {
        const unique = new Set(trainings.map((training) => training.category));
        return ['All', ...Array.from(unique)];
    }, [trainings]);

    const filteredTrainings = useMemo(() => {
        if (activeCategory === 'All') return trainings;
        return trainings.filter((training) => training.category === activeCategory);
    }, [activeCategory, trainings]);

    const handleToggleBooking = async (trainingId) => {
        try {
            const response = await trainingService.toggleBooking(user.id, trainingId);
            setBookedTrainingIds(response.data.bookedTrainingIds || []);

            if (response.data.action === 'booked') {
                toast.success('Training booked successfully.');
            } else {
                toast.info('Training booking cancelled.');
            }
        } catch (error) {
            toast.error('Could not update booking. Please try again.');
        }
    };

    if (loading) {
        return <Loader text="Loading trainings..." />;
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4">
            <div className="max-w-6xl mx-auto">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Farmer Trainings & Events</h1>
                        <p className="text-gray-600 dark:text-gray-400 mt-1">Browse upcoming sessions, reserve your seat, and join practical learning events.</p>
                    </div>
                    <Link
                        to="/farmer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800"
                    >
                        <FiArrowLeft /> Back to Dashboard
                    </Link>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700 mb-6">
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Filter by category</p>
                    <div className="flex flex-wrap gap-2">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setActiveCategory(category)}
                                className={`px-3 py-1.5 rounded-full text-sm ${
                                    activeCategory === category
                                        ? 'bg-primary-600 text-white'
                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600'
                                }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {filteredTrainings.map((training) => {
                        const isBooked = bookedTrainingIds.includes(training.id);

                        return (
                            <article
                                key={training.id}
                                className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-5"
                            >
                                <div className="flex items-start justify-between gap-3">
                                    <div>
                                        <p className="text-xs font-semibold uppercase text-primary-600">{training.category}</p>
                                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mt-1">{training.title}</h2>
                                    </div>
                                    {isBooked && (
                                        <span className="inline-flex items-center gap-1 text-xs bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300 px-2 py-1 rounded-full">
                                            <FiCheckCircle /> Booked
                                        </span>
                                    )}
                                </div>

                                <p className="text-sm text-gray-600 dark:text-gray-400 mt-3">{training.description}</p>

                                <div className="mt-4 space-y-2 text-sm text-gray-700 dark:text-gray-300">
                                    <p className="flex items-center gap-2"><FiCalendar className="text-primary-600" /> {training.date}</p>
                                    <p className="flex items-center gap-2"><FiClock className="text-primary-600" /> {training.time}</p>
                                    <p className="flex items-center gap-2"><FiMapPin className="text-primary-600" /> {training.location}</p>
                                    <p className="flex items-center gap-2"><FiUser className="text-primary-600" /> {training.trainer}</p>
                                </div>

                                <div className="mt-5 flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">Seats: <span className="font-medium text-gray-900 dark:text-white">{training.seats}</span></p>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">Fee: <span className="font-medium text-gray-900 dark:text-white">{training.fee}</span></p>
                                    </div>

                                    <button
                                        onClick={() => handleToggleBooking(training.id)}
                                        className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                                            isBooked
                                                ? 'bg-red-100 text-red-700 hover:bg-red-200 dark:bg-red-900/30 dark:text-red-300 dark:hover:bg-red-900/50'
                                                : 'bg-primary-600 text-white hover:bg-primary-700'
                                        }`}
                                    >
                                        {isBooked ? 'Cancel Booking' : 'Book Seat'}
                                    </button>
                                </div>
                            </article>
                        );
                    })}
                </div>

                {filteredTrainings.length === 0 && (
                    <div className="bg-white dark:bg-gray-800 rounded-xl p-10 text-center text-gray-600 dark:text-gray-400 shadow-sm border border-gray-100 dark:border-gray-700">
                        No trainings found in this category.
                    </div>
                )}
            </div>
        </div>
    );
};

export default FarmerTrainings;
