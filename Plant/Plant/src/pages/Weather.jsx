import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  WiThermometer,
  WiHumidity,
  WiStrongWind,
  WiBarometer,
  WiDaySunny,
  WiCloud,
} from 'react-icons/wi';

const WeatherPage = () => {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState(null);
  const [unit, setUnit] = useState('metric');

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user')) || {};
    const location = user.location || localStorage.getItem('location');
    if (!location) {
      setError('Please set your location first.');
      return;
    }

    const API_KEY = 'bd68a957ef67512fb5f05b03d27a2ad0';
    axios
      .get('https://api.openweathermap.org/data/2.5/weather', {
        params: { q: location, appid: API_KEY, units: unit },
      })
      .then((res) => setWeather(res.data))
      .catch(() => setError(`Could not fetch weather for ${location}`));
      console.log(weather);
      
  }, [unit]);

  const toggleUnit = () =>
    setUnit((u) => (u === 'metric' ? 'imperial' : 'metric'));

  if (error)
    return (
      <div className="max-w-md mx-auto mt-12 p-4 bg-red-100 text-red-700 rounded-lg">
        ⚠️ {error}
      </div>
    );
  if (!weather)
    return (
      <div className="text-center p-8">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto" />
        <p className="mt-4 text-gray-600">Fetching weather data...</p>
      </div>
    );

  const { name, main, weather: w, wind, visibility } = weather;
  const tempUnit = unit === 'metric' ? '°C' : '°F';
  const windUnit = unit === 'metric' ? 'm/s' : 'mph';

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-5 ">
      <div className="max-w-lg mx-auto backdrop-blur-lg bg-white/30 rounded-3xl shadow-2xl overflow-hidden transition-shadow hover:shadow-3xl">
        {/* Header */}
        <div className="flex justify-between items-center px-8 py-6">
          <div>
            <h2 className="text-3xl font-bold text-gray-800">{name}</h2>
            <p className="mt-1 text-gray-600">{new Date().toLocaleDateString()}</p>
          </div>
          <button
            onClick={toggleUnit}
            className="bg-white/50 hover:bg-white/70 text-gray-800 px-4 py-2 rounded-full font-medium transition-colors"
          >
            {tempUnit}
          </button>
        </div>

        {/* Main Conditions */}
        <div className="flex items-center justify-between px-8 pb-6">
          <div>
            <p className="text-6xl font-extrabold text-gray-900">
              {Math.round(main.temp)}
              <span className="text-3xl font-medium">{tempUnit}</span>
            </p>
            <p className="capitalize text-xl text-gray-700 mt-1">
              {w[0].description}
            </p>
          </div>
          <img
            src={`https://openweathermap.org/img/wn/${w[0].icon}@4x.png`}
            alt={w[0].description}
            className="w-32 h-32"
          />
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 px-6 pb-8">
          {[
            { Icon: WiThermometer, label: 'Feels like', value: `${Math.round(main.feels_like)}${tempUnit}` },
            { Icon: WiHumidity,    label: 'Humidity',   value: `${main.humidity}%` },
            { Icon: WiStrongWind,  label: 'Wind',       value: `${wind.speed} ${windUnit}` },
            { Icon: WiBarometer,   label: 'Pressure',   value: `${main.pressure} hPa` },
            { Icon: WiDaySunny,    label: 'Visibility', value: `${(visibility / 1000).toFixed(1)} km` },
            { Icon: WiCloud,       label: 'Min/Max',    value: `${Math.round(main.temp_min)}/${Math.round(main.temp_max)}${tempUnit}` },
          ].map(({ Icon, label, value }, i) => (
            <div
              key={i}
              className="flex flex-col items-center bg-white/40 backdrop-blur-sm p-4 rounded-2xl hover:bg-white/60 transition-colors"
            >
              <Icon className="text-3xl text-blue-700 mb-2" />
              <p className="text-sm text-gray-700">{label}</p>
              <p className="mt-1 font-semibold text-gray-900">{value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WeatherPage;
