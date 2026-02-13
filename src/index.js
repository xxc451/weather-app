import {
    renderWeather,
    renderError,
    renderLoader,
    removeLoader,
} from "./modules/display.js";
import "./style.css";

const form = document.querySelector("form");
const input = document.querySelector("input");

form.addEventListener("submit", async (e) => {
    renderLoader();
    e.preventDefault();
    const location = input.value;
    form.reset();
    try {
        await renderWeather(location);
    } catch (error) {
        renderError(error.message);
    } finally {
        removeLoader();
    }
});
