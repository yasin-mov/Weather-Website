//-----------get data from DB--------------------
let citiesData;
fetch("data.json")
  .then((response) => response.json())
  .then((data) => {
    citiesData = data.cities;
    initAutocomplete();
  });

//-----------------------------start---------------------------------
const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const rightContainer = document.getElementById("rightContainer");
const locationBtn = document.getElementById("locationBtn");

const cityMap = {
  tehran: 0,
  mashhad: 1,
  isfahan: 2,
  shiraz: 3,
  tabriz: 4,
  ahvaz: 5,
};

function getStatusIcon(status) {
  switch (status) {
    case "Sunny":
      return citiesData[1].statusIcon;
    case "Rainy":
      return citiesData[0].statusIcon;
    case "Cloudy":
      return citiesData[2].statusIcon;
    case "Partly Cloudy":
      return citiesData[3].statusIcon;
    default:
      return "";
  }
}

function createDayCard(element) {
  const daysInfo = document.createElement("div");
  daysInfo.className = "days-info";
  rightContainer.append(daysInfo);

  const leftDaysInfo = document.createElement("div");
  leftDaysInfo.className = "left-days-info";
  daysInfo.append(leftDaysInfo);

  const date = document.createElement("div");
  date.className = "date";
  leftDaysInfo.append(date);

  const dayNum = document.createElement("h3");
  dayNum.className = "day";
  dayNum.textContent = element.day;
  date.append(dayNum);

  const daysOfWeek = document.createElement("p");
  daysOfWeek.className = "days-of-week";
  daysOfWeek.textContent = element.daysOfWeek;
  date.append(daysOfWeek);

  const dayStatusImg = document.createElement("img");
  dayStatusImg.className = "day-status-img";
  dayStatusImg.src = getStatusIcon(element.status);
  leftDaysInfo.append(dayStatusImg);

  const dayStatus = document.createElement("h2");
  dayStatus.className = "days-status-weather";
  dayStatus.textContent = element.status;
  leftDaysInfo.append(dayStatus);

  const tempWrapper = document.createElement("div");
  tempWrapper.className = "temp-wrapper";
  daysInfo.append(tempWrapper);

  const maxTemp = document.createElement("h3");
  maxTemp.className = "max-temp";
  maxTemp.textContent = element.high + "°C";
  tempWrapper.append(maxTemp);

  const minTemp = document.createElement("h3");
  minTemp.className = "min-temp";
  minTemp.textContent = element.low + "°C";
  tempWrapper.append(minTemp);
}

function displayCityInfo(cityIndex) {
  const city = citiesData[cityIndex];
  rightContainer.innerHTML = "";

  city.past_temps.forEach(createDayCard);
  city.future_temps.forEach(createDayCard);

  let imageUrl = city.cityImage;
  if (!imageUrl.startsWith("url(")) {
    imageUrl = `url(${imageUrl})`;
  }
  document.body.style.backgroundImage = imageUrl;

  searchBtn.style.backgroundColor = city.btnColorSearch;
  locationBtn.style.backgroundColor = city.btnColorLocation;

  document.getElementById("mainStatus").innerHTML = city.status;
  document.getElementById("mainStatusIcon").src = city.statusIcon;
  document.getElementById("temperatureNow").textContent =
    city.temperatureNow + " °C";
  document.getElementById("cityName").textContent = city.name;
  document.getElementById("pressure").textContent = city.pressure + " hPa";
  document.getElementById("wind_speed").textContent = city.wind_speed + " km/s";
  document.getElementById("humidity").textContent = city.humidity + "%";

  searchInput.value = "";
}

//---------------- Events -----------------
searchBtn.addEventListener("click", () => {
  const cityIndex = cityMap[searchInput.value.toLowerCase()];
  if (cityIndex !== undefined) {
    displayCityInfo(cityIndex);
  }
});

searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") searchBtn.click();
});

//---------------- Autocomplete -----------------
function initAutocomplete() {
  const cityNames = Object.keys(cityMap);
  searchInput.addEventListener("input", function () {
    const inputVal = this.value.toLowerCase();
    const suggestions = cityNames.filter((city) => city.startsWith(inputVal));
    closeAutocomplete();

    if (!inputVal) return false;

    const list = document.createElement("div");
    list.setAttribute("id", this.id + "-autocomplete-list");
    list.setAttribute("class", "autocomplete-items");
    this.parentNode.appendChild(list);

    suggestions.forEach((suggest) => {
      const item = document.createElement("div");
      item.innerHTML = `<strong>${suggest.substr(
        0,
        inputVal.length
      )}</strong>${suggest.substr(inputVal.length)}`;
      item.addEventListener("click", function () {
        searchInput.value = suggest;
        closeAutocomplete();
      });
      list.appendChild(item);
    });
  });

  function closeAutocomplete() {
    const items = document.querySelectorAll(".autocomplete-items");
    items.forEach((item) => item.parentNode.removeChild(item));
  }

  document.addEventListener("click", function (e) {
    closeAutocomplete();
  });
}
