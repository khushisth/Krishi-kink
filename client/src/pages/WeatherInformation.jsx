import React, { useEffect, useMemo, useState } from 'react';
import { FiAlertTriangle, FiCloudRain, FiDroplet, FiSearch, FiThermometer, FiWind } from 'react-icons/fi';
import { toast } from 'react-toastify';
import weatherService from '../services/weatherService';
import Loader from '../components/common/Loader';

const DEFAULT_LOCATION = {
    name: 'Itahari, Koshi, Nepal',
    latitude: 26.663,
    longitude: 87.2718,
    timezone: 'auto'
};

const formatDate = (dateText) => {
    const date = new Date(dateText);
    return date.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
};

const WeatherInformation = () => {
    const [loading, setLoading] = useState(true);
    const [query, setQuery] = useState('Itahari');
    const [locations, setLocations] = useState([]);
    const [activeLocation, setActiveLocation] = useState(DEFAULT_LOCATION);
    const [weather, setWeather] = useState(null);

    const fetchWeather = async (location) => {
        setLoading(true);
        try {
            const result = await weatherService.getWeatherByCoords(location);
            setWeather(result);
            setActiveLocation(location);
        } catch (error) {
            toast.error('Unable to load weather data right now.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchWeather(DEFAULT_LOCATION);
    }, []);

    const handleSearch = async (e) => {
        e.preventDefault();

        if (!query.trim()) return;

        try {
            const options = await weatherService.searchLocations(query.trim());
            setLocations(options);
            if (options.length === 0) {
                toast.info('No locations found for that search.');
            }
        } catch (error) {
            toast.error('Could not search locations at the moment.');
        }
    };

    const rainfallSummary = useMemo(() => {
        const nextFive = weather?.forecast?.slice(0, 5) || [];
        return nextFive.reduce((sum, day) => sum + (day.rainfall || 0), 0).toFixed(1);
    }, [weather]);

    if (loading && !weather) {
        return <Loader text="Loading weather information..." />;
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4">
            <div className="max-w-6xl mx-auto space-y-6">
                <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 p-6 shadow-sm">
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Weather Information System</h1>
                    <p className="text-gray-600 dark:text-gray-400 mt-2">
                        API-powered weather insights to support crop protection and irrigation planning.
                    </p>

                    <form onSubmit={handleSearch} className="mt-5 flex flex-col md:flex-row gap-3">
                        <div className="relative flex-1">
                            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input
                                type="text"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="Search city or district"
                                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                            />
                        </div>
                        <button type="submit" className="px-5 py-2.5 rounded-lg bg-primary-600 hover:bg-primary-700 text-white font-medium">
                            Search
                        </button>
                    </form>

                    {locations.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-2">
                            {locations.map((item) => (
                                <button
                                    key={item.id}
                                    onClick={() => fetchWeather(item)}
                                    className="px-3 py-1.5 text-sm rounded-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600"
                                >
                                    {item.name}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {loading ? (
                    <Loader text="Refreshing weather data..." />
                ) : (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                            <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-100 dark:border-gray-700">
                                <p className="text-sm text-gray-500 dark:text-gray-400">Location</p>
                                <p className="text-lg font-semibold text-gray-900 dark:text-white mt-1">{activeLocation.name}</p>
                            </div>
                            <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-100 dark:border-gray-700">
                                <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-2"><FiThermometer /> Temperature</p>
                                <p className="text-lg font-semibold text-gray-900 dark:text-white mt-1">{weather?.current?.temperature} deg C</p>
                            </div>
                            <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-100 dark:border-gray-700">
                                <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-2"><FiDroplet /> Humidity</p>
                                <p className="text-lg font-semibold text-gray-900 dark:text-white mt-1">{weather?.current?.humidity}%</p>
                            </div>
                            <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-100 dark:border-gray-700">
                                <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-2"><FiCloudRain /> Rainfall (5 days)</p>
                                <p className="text-lg font-semibold text-gray-900 dark:text-white mt-1">{rainfallSummary} mm</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                            <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl p-5 border border-gray-100 dark:border-gray-700">
                                <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Rainfall Forecast</h2>
                                <div className="overflow-x-auto">
                                    <table className="w-full min-w-[520px]">
                                        <thead>
                                            <tr className="text-left text-sm text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-gray-700">
                                                <th className="py-2">Day</th>
                                                <th className="py-2">Condition</th>
                                                <th className="py-2">Temp (Max/Min)</th>
                                                <th className="py-2">Rainfall</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {(weather?.forecast || []).slice(0, 7).map((day) => (
                                                <tr key={day.date} className="border-b border-gray-100 dark:border-gray-700 text-sm text-gray-700 dark:text-gray-200">
                                                    <td className="py-2.5">{formatDate(day.date)}</td>
                                                    <td className="py-2.5">{day.weatherLabel}</td>
                                                    <td className="py-2.5">{day.maxTemp} / {day.minTemp} deg C</td>
                                                    <td className="py-2.5 font-medium">{day.rainfall} mm</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            <div className="bg-white dark:bg-gray-800 rounded-xl p-5 border border-gray-100 dark:border-gray-700">
                                <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                                    <FiAlertTriangle className="text-amber-500" />
                                    Extreme Weather Warnings
                                </h2>

                                <div className="space-y-2">
                                    {(weather?.warnings || []).map((warning) => (
                                        <div key={warning} className="px-3 py-2 text-sm rounded-lg bg-amber-50 text-amber-800 dark:bg-amber-900/20 dark:text-amber-200">
                                            {warning}
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-4 text-sm text-gray-600 dark:text-gray-400 flex items-start gap-2">
                                    <FiWind className="mt-0.5" />
                                    Current wind speed: <strong className="text-gray-900 dark:text-white">{weather?.current?.windSpeed} km/h</strong>
                                </div>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default WeatherInformation;