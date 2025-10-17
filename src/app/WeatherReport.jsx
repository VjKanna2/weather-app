'use client'
import React, { useEffect, useState } from 'react';
import weatherStyles from '@/styles/Weather.module.css';
import { camelCase } from '@/utils/Functions';

const WeatherReport = ({ location, setLocation, getWeather, userBasedWeather, weatherData }) => {

    const [data, setData] = useState(null);

    useEffect(() => {
        setData(weatherData);
    }, [weatherData]);

    const unixToIST = (unixTimestamp) => {
        return new Intl.DateTimeFormat('en-IN', {
            timeZone: 'Asia/Kolkata',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
        }).format(new Date(unixTimestamp * 1000));
    };

    const windDegreeToDirection = (deg) => {
        const directions = ['North', 'North-East', 'East', 'South-East', 'South', 'South-West', 'West', 'North-West'];
        return directions[Math.round(deg / 45) % 8];
    };

    const fahrenheitToCelsius = (f) => {
        return ((f - 32) * 5 / 9).toFixed(2);
    }

    const celsiusToFahrenheit = (c) => {
        return ((c * 9 / 5) + 32).toFixed(2);
    }

    return (
        // <div className="glass-effect flex flex-wrap items-stretch justify-between w-full p-0 sm:p-4">

        //     <div className="flex items-center justify-between w-full p-6 md:w-[60%] mx-auto sm:mb-4">
        //         <input type="text"
        //             placeholder='Enter Location'
        //             value={location}
        //             className={`${weatherStyles.textBox} w-[60%] py-2 px-4 outline-0`}
        //             onChange={(e) => {
        //                 const value = e.target.value;
        //                 const filtered = value.replace(/[0-9]/g, '');
        //                 setLocation(filtered);
        //             }}
        //         />
        //         <button type='button'
        //             className="w-[25%] p-2 rounded-lg bg-[#0957DE] text-white font-[var(--custom-open-sans)] cursor-pointer"
        //             onClick={() => getWeather()}
        //         >
        //             Search
        //         </button>
        //         <button type='button'
        //             className="w-[10%] p-2 rounded-lg bg-white text-[#0957DE] font-[var(--custom-open-sans)] cursor-pointer"
        //             onClick={() => userBasedWeather()}
        //         >
        //             📍
        //         </button>
        //     </div>

        //     {data && Object.keys(data).length > 0 &&
        //         <div className="p-3 w-full h-full lg:w-2/3">

        //             <div className={`currentWeather ${weatherStyles.gridBox} p-4`}>

        //                 <div className="currentWeather_location">
        //                     <h1 className="text-xl font-bold text-gray-800">📍 {data.location}</h1>
        //                 </div>

        //                 <div className="currentWeather_condition flex flex-col md:flex-row items-center justify-between mb-6">
        //                     <div className="currentWeather_condition-weather flex items-center">
        //                         <img src={`https://openweathermap.org/img/wn/${data.icon}@2x.png`} className='mr-2 w-32' />
        //                         <div className='flex flex-col'>
        //                             <p className="font-semibold text-gray-800 text-3xl">{camelCase(data.weather)}</p>
        //                             <p className="text-md text-gray-700">{camelCase(data.weatherDesc)}</p>
        //                         </div>
        //                     </div>
        //                     <div className="currentWeather_condition-temprature text-center">
        //                         <p className="text-5xl font-bold text-gray-800">{data.temperature}°C</p>
        //                         <p className="text-sm text-gray-700">Feels like {data.feelsLike}°C</p>
        //                         <p className="text-sm text-gray-700">↕ Min/Max: {data.minTemp}°C / {data.maxTemp}°C</p>
        //                     </div>
        //                 </div>

        //                 <div className="flex w-full sm:w-[70%] md:w-[60%] lg:w-[50%] m-auto justify-between items-center mb-6">
        //                     <div className="w-[48%] bg-yellow-100 rounded-lg p-3 hover:bg-yellow-200 transition col-span-1">
        //                         <p className="text-sm text-yellow-700">
        //                             🌅 Sunrise
        //                         </p>
        //                         <p className="text-lg font-medium text-yellow-800">
        //                             {data.sunrise !== undefined ? unixToIST(data.sunrise) : '--:--'}
        //                         </p>
        //                     </div>
        //                     <div className="w-[48%] bg-orange-100 rounded-lg p-3 hover:bg-orange-200 transition col-span-1">
        //                         <p className="text-sm text-orange-700">
        //                             🌇 Sunset
        //                         </p>
        //                         <p className="text-lg font-medium text-orange-800">
        //                             {data.sunset !== undefined ? unixToIST(data.sunset) : '--:--'}
        //                         </p>
        //                     </div>
        //                 </div>

        //                 <div className="text-center text-sm text-gray-800 mt-4">
        //                     ⏰ Last updated: {data.lastUpdated !== undefined ? unixToIST(data.lastUpdated) : '--:--'} IST
        //                 </div>

        //             </div>

        //         </div>
        //     }

        //     {data && Object.keys(data).length > 0 &&
        //         <div className="p-3 w-full lg:w-1/3 font-[var(--font-roboto)]">
        //             <div className={`${weatherStyles.gridBox} p-4`}>
        //                 <div className="flex flex-wrap items-center mb-6">
        //                     <div className="bg-gray-50 rounded-lg p-3 hover:bg-gray-100 transition mr-2 mb-2">
        //                         <p className="text-sm text-gray-600">💧 Humidity</p>
        //                         <p className="text-lg font-medium text-gray-800">{data.humidity}%</p>
        //                     </div>
        //                     <div className="bg-gray-50 rounded-lg p-3 hover:bg-gray-100 transition mr-2 mb-2">
        //                         <p className="text-sm text-gray-600">🔭 Visibility</p>
        //                         <p className="text-lg font-medium text-gray-800">{data.visibility} km</p>
        //                     </div>
        //                     <div className="bg-gray-50 rounded-lg p-3 hover:bg-gray-100 transition mr-2 mb-2">
        //                         <p className="text-sm text-gray-600">📈 Sea Level Pressure</p>
        //                         <p className="text-lg font-medium text-gray-800">{data.seaLevelPressure} hPa</p>
        //                     </div>
        //                     <div className="bg-gray-50 rounded-lg p-3 hover:bg-gray-100 transition mr-2 mb-2">
        //                         <p className="text-sm text-gray-600">📉 Ground Level Pressure</p>
        //                         <p className="text-lg font-medium text-gray-800">{data.groundLevelPressure} hPa</p>
        //                     </div>
        //                     <div className="bg-gray-50 rounded-lg p-3 hover:bg-gray-100 transition mr-2 mb-2">
        //                         <p className="text-sm text-gray-600">💨 Wind</p>
        //                         <p className="text-lg font-medium text-gray-800">
        //                             {`${data.windSpeed} (Gusts: ${data.windGusts})`} from {windDegreeToDirection(data.windDirection)}
        //                         </p>
        //                     </div>
        //                 </div>
        //             </div>
        //         </div>
        //     }

        // </div >

        <div className="relative mx-auto">
            <div className="relative w-full sm:max-w-2xl mx-auto mb-6 sm:mb-8">
                <div className={`flex items-stretch ${weatherStyles.searchBar}`}>
                    <input
                        type="text"
                        placeholder="Search for city or location"
                        value={location}
                        className={`${weatherStyles.searchInput} min-w-0`}
                        onChange={(e) => {
                            const value = e.target.value;
                            const filtered = value.replace(/[0-9]/g, '');
                            setLocation(filtered);
                        }}
                    />
                    <button
                        type="button"
                        className={`${weatherStyles.searchButton} shrink-0`}
                        onClick={() => getWeather()}
                    >
                        Search
                    </button>
                    <button
                        type="button"
                        className={`${weatherStyles.locationButton} shrink-0`}
                        onClick={() => userBasedWeather()}
                        title="Use current location"
                    >
                        📍
                    </button>
                </div>
            </div>
            {data && Object.keys(data).length > 0 && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 lg:items-start">
                    <div className={`lg:col-span-2 ${weatherStyles.mainCard} p-4 md:p-8 overflow-hidden`}>
                        <div className="flex items-center mb-8">
                            <div className={`${weatherStyles.locationIcon} mr-4`}>
                                📍
                            </div>
                            <div>
                                <h2 className={`${weatherStyles.locationName}`}>
                                    {data.location}
                                </h2>
                                <p className={`${weatherStyles.updatedOn}`}>
                                    Updated: {data.lastUpdated !== undefined ? unixToIST(data.lastUpdated) : '--:--'} IST
                                </p>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 items-center mb-8">
                            <div className="flex items-center">
                                <img
                                    src={`https://openweathermap.org/img/wn/${data.icon}@4x.png`}
                                    className={`${weatherStyles.weatherIcon} relative mr-1`}
                                    alt={data.weather}
                                />
                                <div>
                                    <h3 className={weatherStyles.weatherCondition}>
                                        {camelCase(data.weather)}
                                    </h3>
                                    <p className={weatherStyles.weatherDescription}>
                                        {camelCase(data.weatherDesc)}
                                    </p>
                                </div>
                            </div>
                            <div className="text-center lg:text-right">
                                <p className={weatherStyles.temperature}>
                                    {data.temperature}°C
                                </p>
                                <div className={`mt-4 space-y-2 text-sm ${weatherStyles.tempDetails}`}>
                                    <p>Feels like {data.feelsLike}°C</p>
                                    <p className="text-xs">Min {data.minTemp}° / Max {data.maxTemp}°</p>
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-col sm:flex-row w-full sm:w-3/4 md:w-1/2 mx-auto items-center">
                            <div className={`${weatherStyles.timeCard} w-full flex items-center mb-3 sm:mb-0 sm:mr-4`}>
                                <div className={`${weatherStyles.timeIcon} mr-4`}>🌅</div>
                                <div>
                                    <p className={`${weatherStyles.timeLabel}`}>Sunrise</p>
                                    <p className={`${weatherStyles.timeValue}`}>
                                        {data.sunrise !== undefined ? unixToIST(data.sunrise) : '--:--'}
                                    </p>
                                </div>
                            </div>
                            <div className={`${weatherStyles.timeCard} w-full flex items-center justify-end text-right`}>
                                <div className='mr-4'>
                                    <p className={`${weatherStyles.timeLabel}`}>Sunset</p>
                                    <p className={`${weatherStyles.timeValue}`}>
                                        {data.sunset !== undefined ? unixToIST(data.sunset) : '--:--'}
                                    </p>
                                </div>
                                <div className={`${weatherStyles.timeIcon}`}>🌇</div>
                            </div>
                        </div>
                    </div>
                    <div className={`${weatherStyles.detailsCard} p-6`}>
                        <h3 className={weatherStyles.detailsHeader}>Weather Details</h3>
                        <div className="space-y-4 mt-6">
                            {[
                                { icon: '💧', label: 'Humidity', value: `${data.humidity}%` },
                                { icon: '🔭', label: 'Visibility', value: `${data.visibility} km` },
                                { icon: '📈', label: 'Sea Level Pressure', value: `${data.seaLevelPressure} hPa` },
                                { icon: '📉', label: 'Ground Level Pressure', value: `${data.groundLevelPressure} hPa` },
                                { icon: '💨', label: 'Wind Speed', value: `${data.windSpeed} m/s from ${windDegreeToDirection(data.windDirection)}` }
                            ].map((item, index) => (
                                <div className={`flex items-center justify-between py-3 px-4 rounded-lg ${weatherStyles.detailItemBg}`} key={index}>
                                    <div className="flex items-center">
                                        <span className={`${weatherStyles.detailIcon} mr-3`}>{item.icon}</span>
                                        <span className={weatherStyles.detailLabel}>{item.label}</span>
                                    </div>
                                    <span className={weatherStyles.detailValue}>{item.value}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default WeatherReport
