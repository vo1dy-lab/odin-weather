export const renderForecast = (weatherData, tableContainer) => {
    const weatherDays = weatherData.days.slice(0, 5);
    tableContainer.textContent = '';

    weatherDays.forEach((day) => {
        const tableRow = document.createElement('tr');

        const dayOfWeek = document.createElement('td');
        const weatherCondition = document.createElement('td');
        const weatherHighTemp = document.createElement('td');
        const weatherLowTemp = document.createElement('td');

        dayOfWeek.textContent = getDayOfWeek(new Date(day.datetime));
        weatherCondition.textContent = day.conditions;
        weatherHighTemp.textContent = `${day.tempmax}°F`;
        weatherLowTemp.textContent = `${day.tempmin}°F`;

        tableRow.appendChild(dayOfWeek);
        tableRow.appendChild(weatherCondition);
        tableRow.appendChild(weatherHighTemp);
        tableRow.appendChild(weatherLowTemp);

        tableContainer.appendChild(tableRow);
    });
};

const getDayOfWeek = (date) => {
    const days = [
        'Sunday',
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
    ];

    return days[date.getDay()];
};
