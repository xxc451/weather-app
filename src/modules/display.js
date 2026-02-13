import { currentData, isMetric, toggleIsMetric } from "./state.js";

const main = document.querySelector("main");

const c = document.querySelector("#c");
const f = document.querySelector("#f");

c.addEventListener("click", async () => {
    if (!isMetric) {
        toggleIsMetric();
        c.classList.toggle("active");
        f.classList.toggle("active");
        if (currentData) {
            await renderWeather(currentData);
        }
    }
});

f.addEventListener("click", async () => {
    if (isMetric) {
        toggleIsMetric();
        c.classList.toggle("active");
        f.classList.toggle("active");
        if (currentData) {
            await renderWeather(currentData);
        }
    }
});

function createDOM(element, nodeClass) {
    const node = document.createElement(element);
    node.className = nodeClass;
    return node;
}

function cToF(temp) {
    const result = (temp * 9) / 5 + 32;
    const rounded = Math.round(result * 10) / 10;

    return Number.isInteger(rounded) ? rounded : rounded;
}

function kmToMi(km) {
    const result = km * 0.621371;
    const rounded = Math.round(result * 10) / 10;

    return Number.isInteger(rounded) ? rounded : rounded;
}

async function createMainCard(data) {
    const temp = isMetric
        ? data.currentConditions.temp
        : cToF(data.currentConditions.temp);
    const max = isMetric ? data.days[0].tempmax : cToF(data.days[0].tempmax);
    const min = isMetric ? data.days[0].tempmin : cToF(data.days[0].tempmin);
    const feelTemp = isMetric
        ? data.currentConditions.feelslike
        : cToF(data.currentConditions.feelslike);

    const tempUnit = isMetric ? "°C" : "°F";

    const speed = isMetric
        ? data.currentConditions.windspeed
        : kmToMi(data.currentConditions.windspeed);
    const speedUnit = isMetric ? "km/h" : "mph";

    const mainCard = createDOM("div", "main-card");
    const address = createDOM("h2", "address");
    address.textContent = data.address;

    const mainTemp = createDOM("p", "temp main-temp");
    mainTemp.textContent = temp + tempUnit;
    const condition = createDOM("p", "condition");
    condition.textContent = data.currentConditions.conditions;

    const tempCondition = createDOM("div", "temp-cond");
    tempCondition.append(mainTemp, condition);

    const mainIcon = createDOM("img", "main-icon");
    const iconSrc = await import(`../icons/${data.currentConditions.icon}.svg`);
    mainIcon.setAttribute("src", iconSrc.default);
    const minMaxContainer = createDOM("p", "min-max");
    minMaxContainer.innerHTML = `<span class="temp max">${max + tempUnit}</span><span class="temp min">${min + tempUnit}</span>`;

    const detailGrid = createDOM("div", "detail-grid");
    const feels = createDOM("p", "detail");
    feels.innerHTML = `Feels Like: <span class="temp">${feelTemp + tempUnit}</span>`;
    const prec = createDOM("p", "detail");
    prec.textContent = `Percipitation: ${data.currentConditions.precipprob}%`;
    const humidity = createDOM("p", "detail");
    humidity.textContent = `Humidity: ${data.currentConditions.humidity}%`;
    const wind = createDOM("p", "detail");
    wind.textContent = `Wind Speed: ${speed} ${speedUnit}`;

    detailGrid.append(feels, prec, humidity, wind);

    mainCard.append(
        address,
        tempCondition,
        mainIcon,
        minMaxContainer,
        detailGrid,
    );

    return mainCard;
}

async function createDayForcast(day) {
    const temp = isMetric ? day.temp : cToF(day.temp);
    const max = isMetric ? day.tempmax : cToF(day.tempmax);
    const min = isMetric ? day.tempmin : cToF(day.tempmin);

    const tempUnit = isMetric ? "°C" : "°F";

    const card = createDOM("div", "week-card");
    const date = createDOM("p", "date");
    date.textContent = day.datetime;

    const avgTemp = createDOM("p", "temp sub-temp");
    avgTemp.textContent = temp + tempUnit;

    const icon = createDOM("img", "icon");
    const iconSrc = await import(`../icons/${day.icon}.svg`);
    icon.setAttribute("src", iconSrc.default);
    const minMaxContainer = createDOM("p", "min-max");
    minMaxContainer.innerHTML = `<span class="temp max">${max + tempUnit}</span><span class="temp min">${min + tempUnit}</span>`;

    card.append(date, avgTemp, icon, minMaxContainer);

    return card;
}

async function renderWeather(data) {
    main.textContent = "";

    const mainCard = await createMainCard(data);

    const weekContainer = createDOM("div", "week-container");

    data.days.forEach(async (element, index) => {
        if (index !== 0) {
            const card = await createDayForcast(element);
            weekContainer.append(card);
        }
    });

    main.append(mainCard, weekContainer);
}

function renderError(message) {
    main.textContent = "";
    const error = createDOM("h2", "message error");
    error.textContent = message;
    main.append(error);
}

function renderLoader() {
    main.textContent = "";
    const searchBar = document.querySelector(".search-bar");
    const loaderContainer = createDOM("div", "loader-container");
    const loader = createDOM("div", "loader");
    const message = createDOM("h2", "loader-message");
    message.textContent = "Fetching Data...";
    loaderContainer.append(loader, message);
    searchBar.after(loaderContainer);
}

function removeLoader() {
    const loader = document.querySelector(".loader-container");
    loader.remove();
}

export { renderWeather, renderError, renderLoader, removeLoader };
