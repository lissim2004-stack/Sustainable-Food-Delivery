
// Initialize farm map
const map = L.map("farm-map").setView([60.2, 10.6], 10);
const mapStatus = document.querySelector("#map-status");

// Add OpenStreetMap tiles

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 19
}).addTo(map);

// Fetch farm location from Nominatim API

async function fetchFarmLocation() {
    const address = "Oppdalslinna 242, 2740 Roa, Norway";
    const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}`;

    // Use cached location to avoid unnecessary API requests
    const cachedLocation = localStorage.getItem("farmLocation");

    if (cachedLocation) {
        return JSON.parse(cachedLocation);
    }

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Could not fetch farm location.");
    }

    const data = await response.json();

    if (data.length === 0) {
        throw new Error("Farm location not found.");
    }

    const location = {
        lat: Number(data[0].lat),
        lon: Number(data[0].lon)
    };

    localStorage.setItem("farmLocation", JSON.stringify(location));

    return location; 
}


// Display farm location on the map

async function displayFarmLocation() {
    mapStatus.textContent = "Loading farm location...";

    try {
        const location = await fetchFarmLocation();

        L.marker([location.lat, location.lon])
            .addTo(map)
            .bindPopup("Braastad Gaard - example farm location");
        
        map.setView([location.lat, location.lon], 13);

        mapStatus.textContent = "";
    } catch (error) {
        mapStatus.textContent = 
            "Unable to load farm location. Please try again later.";
        
        console.error(error);
    }
}

displayFarmLocation();