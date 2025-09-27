import { renderForecast } from './forecastRenderer';
import './styles.css';
import * as ui from './ui';

async function weatherFetch(city) {
    const response = await fetch(
        `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}?unitGroup=us&key=3XEKADRL3S7FLXT9MCQTZ227L`
    );

    if (!response.ok) throw new Error('Cannot get weather data');

    const data = await response.json();
    return data;
}

async function handleCityInput(e) {
    const city = ui.getCity();
    ui.showLoader();
    if (city) e.preventDefault();
    else return;

    try {
        const weatherData = await weatherFetch(city);
        ui.updateWeather(weatherData, city);
        renderForecast(weatherData, ui.DOMElements.forecastTableHtml);
    } catch (error) {
        console.log(`Something went wrong: ${error}`);
        alert('Error while fetching weather data!');
    } finally {
        ui.hideLoader();
    }
}

async function init() {
    const defaultCity = 'Sunnyvale';
    ui.showLoader();
    try {
        const weatherData = await weatherFetch(defaultCity);
        ui.updateWeather(weatherData, defaultCity);
        renderForecast(weatherData, ui.DOMElements.forecastTableHtml);
    } catch (error) {
        console.log(`Something went wrong: ${error}`);
        alert('Error while fetching weather data!');
    } finally {
        ui.hideLoader();
    }

    ui.DOMElements.weatherFormHtml.addEventListener('submit', handleCityInput);
}

init();
