import {
    renderWeather,
    renderError,
    renderLoader,
    removeLoader,
} from "./modules/display.js";
import { setCurrentData } from "./modules/state.js";
import { fetchWeather } from "./modules/weatherAPI.js";
import "./style.css";

const form = document.querySelector("form");
const input = document.querySelector("input");

form.addEventListener("submit", async (e) => {
    renderLoader();
    e.preventDefault();
    const location = input.value;
    form.reset();
    try {
        const data = await fetchWeather(location);
        setCurrentData(data);
        await renderWeather(data);
    } catch (error) {
        renderError(error.message);
    } finally {
        removeLoader();
    }
});
