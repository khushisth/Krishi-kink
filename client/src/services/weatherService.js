import axios from 'axios';

const GEO_API = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_API = 'https://api.open-meteo.com/v1/forecast';

const WEATHER_CODE_LABELS = {
    0: 'Clear sky',
    1: 'Mainly clear',
    2: 'Partly cloudy',
    3: 'Overcast',
    45: 'Fog',
    48: 'Depositing rime fog',
    51: 'Light drizzle',
    53: 'Moderate drizzle',
    55: 'Dense drizzle',
    56: 'Light freezing drizzle',
    57: 'Dense freezing drizzle',
    61: 'Slight rain',
    63: 'Moderate rain',
    65: 'Heavy rain',
    66: 'Light freezing rain',
    67: 'Heavy freezing rain',
    71: 'Slight snowfall',
    73: 'Moderate snowfall',
    75: 'Heavy snowfall',
    77: 'Snow grains',
    80: 'Slight rain showers',
    81: 'Moderate rain showers',
    82: 'Violent rain showers',
    85: 'Slight snow showers',
    86: 'Heavy snow showers',
    95: 'Thunderstorm',
    96: 'Thunderstorm with slight hail',
    99: 'Thunderstorm with heavy hail'
};

const getWarnings = ({ current, daily }) => {
    const warnings = [];

    if (current.temperature_2m >= 35) {
        warnings.push('Heat warning: very high daytime temperatures expected.');
    }

    if (current.wind_speed_10m >= 40) {
        warnings.push('Strong wind warning: protect weak crops and coverings.');
    }

    const maxDailyRain = Math.max(...(daily.precipitation_sum || [0]));
    if (maxDailyRain >= 40) {
        warnings.push('Heavy rainfall warning: ensure drainage and protect stored inputs.');
    }

    const severeCodes = new Set([65, 67, 75, 82, 86, 95, 96, 99]);
    const hasSevereCode = (daily.weather_code || []).some((code) => severeCodes.has(code));
    if (hasSevereCode) {
        warnings.push('Extreme weather alert: severe rain, storm, or snow conditions likely.');
    }

    if (warnings.length === 0) {
        warnings.push('No major extreme weather warnings for the selected period.');
    }

    return warnings;
};

const weatherService = {
    searchLocations: async (query) => {
        const response = await axios.get(GEO_API, {
            params: {
                name: query,
                count: 6,
                language: 'en',
                format: 'json'
            }
        });

        return (response.data?.results || []).map((item) => ({
            id: `${item.latitude},${item.longitude}`,
            name: `${item.name}${item.admin1 ? `, ${item.admin1}` : ''}, ${item.country}`,
            latitude: item.latitude,
            longitude: item.longitude,
            timezone: item.timezone || 'auto'
        }));
    },

    getWeatherByCoords: async ({ latitude, longitude, timezone = 'auto' }) => {
        const response = await axios.get(FORECAST_API, {
            params: {
                latitude,
                longitude,
                timezone,
                current: 'temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m',
                daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum',
                forecast_days: 7
            }
        });

        const payload = response.data || {};
        const current = payload.current || {};
        const daily = payload.daily || {};

        const dailyForecast = (daily.time || []).map((date, idx) => ({
            date,
            weatherCode: daily.weather_code?.[idx],
            weatherLabel: WEATHER_CODE_LABELS[daily.weather_code?.[idx]] || 'Unknown',
            maxTemp: daily.temperature_2m_max?.[idx],
            minTemp: daily.temperature_2m_min?.[idx],
            rainfall: daily.precipitation_sum?.[idx] ?? 0
        }));

        return {
            current: {
                temperature: current.temperature_2m,
                humidity: current.relative_humidity_2m,
                rainfall: current.precipitation,
                windSpeed: current.wind_speed_10m,
                weatherCode: current.weather_code,
                weatherLabel: WEATHER_CODE_LABELS[current.weather_code] || 'Unknown'
            },
            forecast: dailyForecast,
            warnings: getWarnings({ current, daily })
        };
    }
};

export default weatherService;