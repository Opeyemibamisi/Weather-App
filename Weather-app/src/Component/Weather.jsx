import React, { useEffect, useRef } from "react";
import "./Weather.css";

const Weather = () => {
  const [weatherData, setWeatherData] = React.useState({
    humidity: 0,
    windSpeed: 0,
    temperature: 0,
    description: "",
    icon: "",
    location: "",
  });
  const inputRef = useRef();
  const search = async (city) => {
    try {
      if (city === "") {
        alert("Please enter a city name");
        return;
      }
      const apiKey = import.meta.env.VITE_WEATHER_API_KEY;

      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

      const response = await fetch(url);
      const data = await response.json();
      console.log(data);
      setWeatherData({
        humidity: data.main.humidity,
        windSpeed: data.wind.speed,
        temperature: Math.floor(data.main.temp),
        description: data.weather[0].description,
        icon: data.weather[0].icon,
        location: data.name,
      });
    } catch (error) {
      console.error("Error fetching weather data:", error);
    }
  };
  useEffect(() => {
    search("Ibadan");
  }, []);

  return (
    <div className="display-card">
      <div className="searchbar">
        <input ref={inputRef} type="text" placeholder="enter a location" />
        <button onClick={() => search(inputRef.current.value)}>Search</button>
      </div>

      <div className="weather-details">
        <h2>{weatherData.location}</h2>

        <img
          src={
            weatherData.icon
              ? `https://openweathermap.org/img/wn/${weatherData.icon}@2x.png`
              : ""
          }
          alt="Weather Icon"
        />
        <h1>{weatherData.temperature}°C</h1>
        <p>{weatherData.description}</p>
        <div className="humidity">
          <h3>Humidity</h3>
          <p>{weatherData.humidity}%</p>
        </div>
        <div className="wind-speed">
          <h3>Wind Speed</h3>
          <p>{weatherData.windSpeed} m/s</p>
        </div>
      </div>
    </div>
  );
};

export default Weather;
