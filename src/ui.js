const cityInputHtml = document.querySelector('#city-input');
const weatherFormHtml = document.querySelector('form');
const currentCityHtml = document.querySelector('#current-city');
const currentConditionHtml = document.querySelector('#current-condition');
const currentTempHtml = document.querySelector('#current-temp');
const currentHumidityHtml = document.querySelector('#current-humidity');
const currentWindHtml = document.querySelector('#current-wind');
const currentUvHtml = document.querySelector('#current-uv');
const forecastTableHtml = document.querySelector('#forecast');
const loaderHtml = document.querySelector('#loader');

export const DOMElements = {
    cityInputHtml,
    weatherFormHtml,
    currentCityHtml,
    currentConditionHtml,
    currentTempHtml,
    currentHumidityHtml,
    currentWindHtml,
    currentUvHtml,
    forecastTableHtml,
    loaderHtml,
};

export const getCity = () => cityInputHtml.value;

export const updateCurrentCity = (city) => {
    if (city) currentCityHtml.textContent = city;
};

export const updateCurrentCondition = (weatherData) => {
    const currentWeather = weatherData.currentConditions;
    if (currentWeather) {
        const weatherCondition = currentWeather.conditions;
        currentConditionHtml.textContent = weatherCondition;
    }
};

export const updateCurrentTemp = (weatherData) => {
    const currentWeather = weatherData.currentConditions;
    if (currentWeather) {
        const weatherTemp = currentWeather.temp;
        currentTempHtml.textContent = weatherTemp;
    }
};

export const updateCurrentHumidity = (weatherData) => {
    const currentWeather = weatherData.currentConditions;
    if (currentWeather) {
        const weatherHumidity = currentWeather.humidity;
        currentHumidityHtml.textContent = weatherHumidity;
    }
};

export const updateCurrentWind = (weatherData) => {
    const currentWeather = weatherData.currentConditions;
    if (currentWeather) {
        const weatherWind = currentWeather.windspeed;
        currentWindHtml.textContent = weatherWind;
    }
};

export const updateCurrentUv = (weatherData) => {
    const currentWeather = weatherData.currentConditions;

    if (currentWeather) {
        const weatherUv = currentWeather.uvindex;
        currentUvHtml.textContent = weatherUv;
    }
};

export const updateWeather = (weatherData, city) => {
    updateCurrentCity(city);
    updateCurrentCondition(weatherData);
    updateCurrentHumidity(weatherData);
    updateCurrentTemp(weatherData);
    updateCurrentUv(weatherData);
    updateCurrentWind(weatherData);
};

export const showLoader = () => loaderHtml.show();

export const hideLoader = () => loaderHtml.close();
