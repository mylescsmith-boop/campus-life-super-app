// Sample campus events and dining details used for the project demo.
// Replace these arrays with an official campus data source when one is available.
const events = [
  {title:"Campus Welcome Meetup",date:"Today",time:"4:00 PM",place:"Student Center",category:"Social",description:"Meet other students and connect with campus groups."},
  {title:"Abbey Basketball Game",date:"This week",time:"7:00 PM",place:"Athletic Center",category:"Sports",description:"Come support the team and enjoy a night of basketball."},
  {title:"Study Break Social",date:"This week",time:"6:30 PM",place:"Library Lawn",category:"Campus",description:"Take a break, meet classmates, and recharge."},
  {title:"Student Organization Fair",date:"This week",time:"12:00 PM",place:"Campus Green",category:"Social",description:"Explore student clubs and find ways to get involved."}
];

const dining = [
  {name:"Abbey Café",hours:"8:00 AM – 6:00 PM",status:"Hours are sample information",menu:"Coffee, sandwiches, and snacks"},
  {name:"Campus Dining Hall",hours:"7:00 AM – 8:00 PM",status:"Hours are sample information",menu:"Daily meals and dining options"},
  {name:"Student Center Grill",hours:"11:00 AM – 9:00 PM",status:"Hours are sample information",menu:"Grill favorites and quick meals"}
];

// Build consistent Bootstrap cards for event and dining summaries.
function eventMarkup(item){
  return `<div class="col-md-6"><article class="event-card"><div class="event-date">${item.date} · ${item.category}</div><h3 class="mt-2">${item.title}</h3><p>${item.description}</p><div class="small fw-semibold">${item.time} · ${item.place}</div></article></div>`;
}

function diningMarkup(item){
  return `<div class="col-md-6"><article class="dining-card h-100"><div class="d-flex justify-content-between gap-2 align-items-start"><h3>${item.name}</h3><span class="status">Sample</span></div><p><strong>Hours:</strong> ${item.hours}</p><p>${item.menu}</p><small class="text-secondary">${item.status}</small></article></div>`;
}

// Populate the home page only when its matching sections exist.
const homeEvents = document.querySelector("#homeEvents");
if(homeEvents) homeEvents.innerHTML = events.slice(0,2).map(eventMarkup).join("");

const homeDining = document.querySelector("#homeDining");
if(homeDining) homeDining.innerHTML = dining.slice(0,3).map(diningMarkup).join("");

// Filter the events list whenever the search text or category changes.
const eventList = document.querySelector("#eventList");

function renderEvents(){
  if(!eventList) return;
  const q = (document.querySelector("#eventSearch")?.value || "").toLowerCase();
  const f = document.querySelector("#eventFilter")?.value || "all";
  const filtered = events.filter(e =>
    (f === "all" || e.date === f || e.category === f) &&
    `${e.title} ${e.place} ${e.category} ${e.description}`.toLowerCase().includes(q)
  );
  eventList.innerHTML = filtered.length
    ? filtered.map(eventMarkup).join("")
    : '<div class="col-12"><div class="info-card">No events match your search. Try another word or filter.</div></div>';
  const count = document.querySelector("#eventCount");
  if(count) count.textContent = `${filtered.length} events`;
}

if(eventList){
  renderEvents();
  document.querySelector("#eventSearch").addEventListener("input", renderEvents);
  document.querySelector("#eventFilter").addEventListener("change", renderEvents);
}

// Search the sample dining list by location name or menu description.
const diningList = document.querySelector("#diningList");
if(diningList){
  const renderDining = () => {
    const q = document.querySelector("#diningSearch").value.toLowerCase();
    const filtered = dining.filter(d => `${d.name} ${d.menu}`.toLowerCase().includes(q));
    diningList.innerHTML = filtered.length
      ? filtered.map(d => `<article class="dining-card"><div class="d-flex justify-content-between gap-2"><h3>${d.name}</h3><span class="status">Sample</span></div><p><strong>Hours:</strong> ${d.hours}</p><p>${d.menu}</p><small class="text-secondary">Hours are placeholders, not live dining data.</small></article>`).join("")
      : '<p class="text-secondary">No dining locations found.</p>';
  };
  renderDining();
  document.querySelector("#diningSearch").addEventListener("input", renderDining);
}

// Show a short explanation when a visitor selects a sample campus map pin.
const buildingResult = document.querySelector("#buildingResult");

function showBuilding(name){
  if(buildingResult) buildingResult.textContent = `${name}: This is a sample map location. Live directions are not connected yet.`;
}

document.querySelectorAll(".map-pin").forEach(pin => {
  pin.addEventListener("click", () => showBuilding(pin.dataset.building));
});

// Match a typed building name to one of the three sample map locations.
const findButton = document.querySelector("#findBuilding");
if(findButton){
  findButton.addEventListener("click", () => {
    const q = document.querySelector("#buildingSearch").value.trim().toLowerCase();
    const match = ["Library","Student Center","Athletic Center"].find(n => n.toLowerCase().includes(q));
    if(match) showBuilding(match);
    else if(buildingResult) buildingResult.textContent = "Building not found. Try Library, Student Center, or Athletic Center.";
  });
}

// Convert Open-Meteo weather codes into plain-language descriptions.
function describeWeather(code){
  if(code === 0) return "Clear sky";
  if([1,2,3].includes(code)) return "Partly cloudy";
  if([45,48].includes(code)) return "Foggy";
  if([51,53,55,56,57].includes(code)) return "Drizzle";
  if([61,63,65,66,67,80,81,82].includes(code)) return "Rain";
  if([71,73,75,77,85,86].includes(code)) return "Snow";
  if([95,96,99].includes(code)) return "Thunderstorms";
  return "Conditions unavailable";
}

// Request current weather for the Belmont, North Carolina area from a free API.
async function loadCurrentWeather(){
  const weatherInfo = document.querySelector("#weatherInfo");
  if(!weatherInfo) return;

  const apiUrl = "https://api.open-meteo.com/v1/forecast?latitude=35.2429&longitude=-81.0373&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&temperature_unit=fahrenheit&wind_speed_unit=mph&timezone=America%2FNew_York";

  try{
    const response = await fetch(apiUrl);
    if(!response.ok) throw new Error("Weather service returned an error.");
    const data = await response.json();
    const current = data.current;
    if(!current) throw new Error("Current weather data is missing.");

    weatherInfo.innerHTML = `
      <div class="weather-temperature">${Math.round(current.temperature_2m)}°F</div>
      <div>
        <p class="weather-condition mb-1">${describeWeather(current.weather_code)}</p>
        <p class="mb-1">Humidity: ${current.relative_humidity_2m}%</p>
        <p class="mb-0">Wind: ${Math.round(current.wind_speed_10m)} mph</p>
      </div>`;
  }catch(error){
    // Keep the rest of the dashboard usable if the external API is unavailable.
    weatherInfo.textContent = "Current weather is unavailable right now. Please try again later.";
    console.error("Unable to load current weather:", error);
  }
}

loadCurrentWeather();
