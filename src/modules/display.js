import { fetchWeather } from "./weatherAPI.js";

const main = document.querySelector("main");

function createDOM(element, nodeClass) {
    const node = document.createElement(element);
    node.className = nodeClass;
    return node;
}

async function createMainCard(data) {
    const mainCard = createDOM("div", "main-card");
    const address = createDOM("h2", "address");
    address.textContent = data.address;

    const mainTemp = createDOM("p", "temp main-temp");
    mainTemp.textContent = data.currentConditions.temp;
    const condition = createDOM("p", "condition");
    condition.textContent = data.currentConditions.conditions;

    const tempCondition = createDOM("div", "temp-cond");
    tempCondition.append(mainTemp, condition);

    const mainIcon = createDOM("img", "main-icon");
    const iconSrc = await import(`../icons/${data.currentConditions.icon}.svg`);
    mainIcon.setAttribute("src", iconSrc.default);
    const minMaxContainer = createDOM("div", "min-max");
    const mainMin = createDOM("p", "temp min");
    mainMin.textContent = data.days[0].tempmin;
    const mainMax = createDOM("p", "temp max");
    mainMax.textContent = data.days[0].tempmax;

    minMaxContainer.append(mainMax, mainMin);

    const detailGrid = createDOM("div", "detail-grid");
    const feels = createDOM("p", "detail");
    feels.innerHTML = `Feels Like: <span class="temp">${data.currentConditions.feelslike}</span>`;
    const prec = createDOM("p", "detail");
    prec.textContent = `Percipitation: ${data.currentConditions.precipprob}%`;
    const humidity = createDOM("p", "detail");
    humidity.textContent = `Humidity: ${data.currentConditions.humidity}%`;
    const wind = createDOM("p", "detail");
    wind.textContent = `Wind Speec: ${data.currentConditions.windspeed} km/h`;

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
    const card = createDOM("div", "week-card");
    const date = createDOM("p", "date");
    date.textContent = day.datetime;

    const temp = createDOM("p", "temp sub-temp");
    temp.textContent = day.temp;

    const icon = createDOM("img", "icon");
    const iconSrc = await import(`../icons/${day.icon}.svg`);
    icon.setAttribute("src", iconSrc.default);
    const minMaxContainer = createDOM("div", "min-max");
    const min = createDOM("p", "temp min");
    min.textContent = day.tempmin;
    const max = createDOM("p", "temp max");
    max.textContent = day.tempmax;

    minMaxContainer.append(max, min);
    card.append(date, temp, icon, minMaxContainer);

    return card;
}

async function renderWeather(location) {
    main.textContent = "";

    const data = await fetchWeather(location);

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
