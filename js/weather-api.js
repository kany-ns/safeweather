const API_KEY = "1d3157dfde962f1362a3d100078a8e10";

async function getWeather() {
    const statusDesc = document.getElementById('weather-desc');
    statusDesc.innerText = "Updating...";

    const city = "Kuala Lumpur"; 
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        // Update UI
        document.getElementById('temp').innerText = Math.round(data.main.temp) + "°C";
        document.getElementById('wind-val').innerText = data.wind.speed + " km/h";
        document.getElementById('hum-val').innerText = data.main.humidity + "%";
        
        const weatherCondition = data.weather[0].main;
        document.getElementById('weather-desc').innerText = weatherCondition;

        // Logic Alert System (Proposal Section 5.2.2)
        const badge = document.getElementById('risk-badge');
        if(weatherCondition === "Rain" || weatherCondition === "Thunderstorm") {
            badge.innerText = "High Risk / Bahaya";
            badge.className = "badge-red";
        } else {
            badge.innerText = "Safe / Selamat";
            badge.className = "badge-green";
        }

    } catch (error) {
        console.error("Error fetching weather:", error);
        statusDesc.innerText = "Error loading data.";
    }
}

getWeather();