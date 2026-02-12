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

async function renderWeather(location) {
    main.textContent = "";

    const data = await fetchWeather(location);

    const mainCard = await createMainCard(data);

    main.append(mainCard);
}

export { renderWeather };
