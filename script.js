const API_KEY = "YOUR_OPENWEATHER_API_KEY";
// Buraya kendi OpenWeather API anahtarını eklemelisin.
const searchForm = document.getElementById("searchForm");
const cityInput = document.getElementById("cityInput");
const messageBox = document.getElementById("messageBox");
const weatherCard = document.getElementById("weatherCard");

const cityName = document.getElementById("cityName");
const currentDate = document.getElementById("currentDate");
const weatherDesc = document.getElementById("weatherDesc");
const weatherIcon = document.getElementById("weatherIcon");
const temperature = document.getElementById("temperature");

const minTemp = document.getElementById("minTemp");
const maxTemp = document.getElementById("maxTemp");
const pressureValue = document.getElementById("pressureValue");
const coordValue = document.getElementById("coordValue");

const humidityValue = document.getElementById("humidityValue");
const windValue = document.getElementById("windValue");
const feelsLikeValue = document.getElementById("feelsLikeValue");

const savedCitiesList = document.getElementById("savedCitiesList");
const clearSavedBtn = document.getElementById("clearSavedBtn");

let savedCities = JSON.parse(localStorage.getItem("savedWeatherCities")) || [];

function showMessage(text, isError = false) {
  messageBox.textContent = text;
  messageBox.style.color = isError ? "#ef4444" : "#5b7cff";
  messageBox.style.background = isError
    ? "rgba(239, 68, 68, 0.08)"
    : "rgba(91, 124, 255, 0.08)";
  messageBox.style.borderColor = isError
    ? "rgba(239, 68, 68, 0.12)"
    : "rgba(91, 124, 255, 0.1)";
}

function formatToday() {
  return new Date().toLocaleDateString("tr-TR", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric"
  });
}

function capitalizeWords(text) {
  return text.replace(/\b\w/g, char => char.toUpperCase());
}

function renderSavedCities() {
  if (!savedCities.length) {
    savedCitiesList.innerHTML = `
      <li class="empty-saved">Henüz kayıtlı şehir yok.</li>
    `;
    return;
  }

  savedCitiesList.innerHTML = savedCities
    .map(
      city => `
        <li class="saved-city-item">
          <button class="saved-city-btn" type="button" onclick="handleSavedCityClick('${city}')">
            ${city}
          </button>
          <button class="delete-city-btn" type="button" onclick="removeSavedCity('${city}')" aria-label="${city} şehrini sil">
            ×
          </button>
        </li>
      `
    )
    .join("");
}

function saveCity(city) {
  const normalizedCity = city.trim();

  if (!normalizedCity) return;

  if (!savedCities.includes(normalizedCity)) {
    savedCities.unshift(normalizedCity);
    savedCities = savedCities.slice(0, 6);
    localStorage.setItem("savedWeatherCities", JSON.stringify(savedCities));
    renderSavedCities();
  }
}

window.removeSavedCity = function (city) {
  savedCities = savedCities.filter(item => item !== city);
  localStorage.setItem("savedWeatherCities", JSON.stringify(savedCities));
  renderSavedCities();
};

window.handleSavedCityClick = function (city) {
  fetchWeather(city);
};

clearSavedBtn.addEventListener("click", function () {
  savedCities = [];
  localStorage.removeItem("savedWeatherCities");
  renderSavedCities();
});

function updateWeatherUI(data) {
  cityName.textContent = `${data.name}, ${data.sys.country}`;
  currentDate.textContent = formatToday();
  weatherDesc.textContent = capitalizeWords(data.weather[0].description);
  weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
  weatherIcon.alt = data.weather[0].description;

  temperature.textContent = `${Math.round(data.main.temp)}°C`;
  minTemp.textContent = `${Math.round(data.main.temp_min)}°C`;
  maxTemp.textContent = `${Math.round(data.main.temp_max)}°C`;
  pressureValue.textContent = `${data.main.pressure} hPa`;
  coordValue.textContent = `${data.coord.lat.toFixed(2)}, ${data.coord.lon.toFixed(2)}`;

  humidityValue.textContent = `${data.main.humidity}%`;
  windValue.textContent = `${Math.round(data.wind.speed * 3.6)} km/h`;
  feelsLikeValue.textContent = `${Math.round(data.main.feels_like)}°C`;

  weatherCard.classList.remove("hidden");
  showMessage(`${data.name} için hava durumu başarıyla getirildi.`);
}

async function fetchWeather(city) {
  if (!API_KEY || API_KEY === "YOUR_OPENWEATHER_API_KEY") {
    showMessage("Önce script.js içindeki API anahtarını eklemelisin.", true);
    return;
  }

  const cityQuery = city.trim();

  if (!cityQuery) {
    showMessage("Lütfen bir şehir adı gir.", true);
    return;
  }

  showMessage("Hava durumu getiriliyor...");

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(cityQuery)}&appid=${API_KEY}&units=metric&lang=tr`
    );

    if (!response.ok) {
      throw new Error("Şehir bulunamadı.");
    }

    const data = await response.json();
    updateWeatherUI(data);
    saveCity(data.name);
  } catch (error) {
    weatherCard.classList.add("hidden");
    showMessage(error.message || "Bir hata oluştu.", true);
  }
}

searchForm.addEventListener("submit", function (event) {
  event.preventDefault();
  fetchWeather(cityInput.value);
  cityInput.value = "";
});

renderSavedCities();