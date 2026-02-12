async function fetchWeather(location) {
    location = location.trim();
    if (!location) {
        throw new Error("Location is required.");
    }

    const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}/next7days?unitGroup=metric&elements=remove%3Acloudcover%2Cremove%3Ahumidity%2Cremove%3Amoonphase%2Cremove%3Apressure%2Cremove%3Asevererisk%2Cremove%3Asolarenergy%2Cremove%3Asolarradiation%2Cremove%3Asunrise%2Cremove%3Asunset%2Cremove%3Auvindex%2Cremove%3Avisibility%2Cremove%3Awinddir%2Cremove%3Awindgust%2Cremove%3Awindspeed&include=days%2Ccurrent%2Calerts&key=FFBQNCLKZD233KVVSYSLG2C3T&contentType=json`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Location not found.");
    }

    const data = await response.json();

    return data;
}

export { fetchWeather };
