// alert("JS FILE IS CONNECTED!")
console.log("script.js is connected")

const countriesContainer = document.getElementById("countries");
let allCountries = [];

function displayCountries(countries) {
  countriesContainer.innerHTML = "";

  if (countries.length === 0) {
    countriesContainer.textContent = "No countries found.";
    return;
  }

  countries.forEach((country) => {
    const article = document.createElement("article");
    const link = document.createElement("a");
    link.href = `./detail.html?code=${country.alpha3Code}`;

    const flag = document.createElement("img");
    flag.src = country.flags.png;
    flag.alt = `${country.name} flag`;

    const name = document.createElement("h2");
    name.textContent = country.name;

    const list = document.createElement("ul");
    const details = [
      ["Population", country.population.toLocaleString()],
      ["Region", country.region],
      ["Capital", country.capital || "N/A"],
    ];
    details.forEach(([label, value]) => {
      const item = document.createElement("li");
      item.textContent = `${label}: ${value}`;
      list.appendChild(item);
    });

    link.append(flag, name, list);
    article.appendChild(link);
    countriesContainer.appendChild(article);
  });
}

async function getCountries() {
  try {
    const response = await fetch("./data.json");
    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }
    allCountries = await response.json();
    displayCountries(allCountries);
  } catch (error) {
    console.error(error);
    countriesContainer.textContent =
      "Could not load countries. Please try again later.";
  }
}

getCountries();

const searchInput = document.getElementById("search");
const regionFilter = document.getElementById("filter");

function applyFilters() {
  const searchText = searchInput.value.trim().toLowerCase();
  const region = regionFilter.value;

  const filtered = allCountries.filter((country) => {
    const matchesName = country.name.toLowerCase().includes(searchText);
    const matchesRegion = region === "" || country.region === region;
    return matchesName && matchesRegion;
  });

  displayCountries(filtered);
}

searchInput.addEventListener("input", applyFilters);
regionFilter.addEventListener("change", applyFilters);