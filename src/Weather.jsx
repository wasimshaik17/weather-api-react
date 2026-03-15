import React, { useState } from "react";
import axios from "axios";

const Weather = () => {

  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const apiKey = "10ae49cd16a44ae74f416cb093997192";

  const handleSubmit = (e) => {
    e.preventDefault();

    if (city === "") {
      setError("Please enter a city name");
      setWeather(null);
      return;
    }

    axios
      .get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
      .then((response) => {
        setWeather(response.data);
        setError("");
      })
      .catch(() => {
        setError("City not found");
        setWeather(null);
      });
  };

  return (
    <div>
      <h1>Weather App</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <button type="submit">Get Weather</button>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {weather && (
        <div>
          <h2>{weather.name}</h2>
          <p>Temperature: {weather.main.temp} °C</p>
          <p>Humidity: {weather.main.humidity}%</p>
          <p>Weather: {weather.weather[0].description}</p>
        </div>
      )}
    </div>
  );
};

export default Weather;