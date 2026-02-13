let currentData;

let isMetric = true;

function setCurrentData(data) {
    currentData = data;
}

function toggleIsMetric() {
    isMetric = !isMetric;
}

export { currentData, isMetric, setCurrentData, toggleIsMetric };
