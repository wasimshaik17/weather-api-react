import React, { useState } from 'react';
import axios from 'axios';

const Weather = () => {

  const [city, setCity] = useState('');
  const [weather, setWeather] = useState({});
  const [error, setError] = useState(null);

  // Your API Key
  const apiKey = "5af4a0ad221c0bfeea0323d9b863d33b";

  const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  const handleSubmit = (e) => {
    e.preventDefault();

    axios.get(apiUrl)
      .then((response) => {
        setWeather(response.data);
        setError(null);
      })
      .catch((error) => {
        setError(error.message);
        setWeather({});
      });
  };

  return (
    <div className="weather-app">
      <h1>Weather App</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city name"
        />
        <button type="submit">Get Weather</button>
      </form>

      {error ? (
        <p className="error-message">{error}</p>
      ) : weather.main ? (
        <div className="weather-data">
          <h2>{weather.name}</h2>
          <p>Temperature: {weather.main.temp}°C</p>
          <p>Humidity: {weather.main.humidity}%</p>
          <p>Weather: {weather.weather[0].description}</p>
        </div>
      ) : null}

    </div>
  );
};

export default Weather;