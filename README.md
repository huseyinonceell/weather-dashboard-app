# Weather Dashboard App

A modern **Weather Dashboard** built using **Semantic HTML, CSS and Vanilla JavaScript**.

This application allows users to search for any city and instantly view the current weather information. Previously searched cities are stored using **localStorage** so they can be accessed again easily.

## Features

* Search weather by city name
* Display current temperature
* Weather description and icon
* Humidity information
* Wind speed
* Feels like temperature
* Minimum and maximum temperature
* Pressure and location coordinates
* Save previously searched cities
* Remove saved cities
* Bright and responsive UI
* Built with **Semantic HTML structure**

## Technologies Used

* HTML5 (Semantic HTML)
* CSS3
* Vanilla JavaScript
* OpenWeather API
* LocalStorage

## Project Structure

index.html
style.css
script.js
README.md

## API Setup

This project uses the **OpenWeather API** to retrieve weather data.

To run the project you need your own API key.

1. Create a free account at:
   https://openweathermap.org

2. Generate your API key from the **API Keys** section.

3. Open the `script.js` file and find the following line:

```javascript
const API_KEY = "YOUR_OPENWEATHER_API_KEY";
```

4. Replace it with your own API key:

```javascript
const API_KEY = "YOUR_API_KEY";
```

After adding your API key the weather data will be fetched successfully.

## How to Run

1. Download or clone the repository
2. Add your OpenWeather API key in `script.js`
3. Open `index.html` in your browser

## Notes

Searched cities are stored in **localStorage**, so they remain available even after refreshing the page.

## Future Improvements

* 5 day weather forecast
* Dark / Light mode
* Geolocation support
* Hourly weather data
