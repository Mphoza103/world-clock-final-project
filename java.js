let userCity = "My Location";
let userTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

if (navigator.geolocation) {
  navigator.geolocation.getCurrentPosition(async (position) => {
    const lat = position.coords.latitude;
    const lon = position.coords.longitude;

    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`
      );
      const data = await response.json();

      userCity =
        data.address.city ||
        data.address.town ||
        data.address.village ||
        "My Location";
    } catch (error) {
      console.log("Could not fetch city name");
    }
  });
}

function formatTime(timeZone) {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: timeZone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(new Date());
}

function updateHomeClocks() {
  document.getElementById("usa").textContent = formatTime("America/New_York");
  document.getElementById("japan").textContent = formatTime("Asia/Tokyo");
}

function updateSelectedClock() {
  const select = document.getElementById("timezoneSelect");
  const value = select.value;

  if (!value) return;

  let timeZone;
  let title;

  if (value === "LOCAL") {
    timeZone = userTimeZone;
    title = `📍 ${userCity}`;
  } else {
    timeZone = value;
    title = select.options[select.selectedIndex].text;
  }

  document.getElementById("selectedTitle").textContent = title;
  document.getElementById("selectedTime").textContent = formatTime(timeZone);

  document.getElementById("selectedClock").style.display = "block";
}

setInterval(() => {
  updateHomeClocks();
  updateSelectedClock();
}, 1000);

updateHomeClocks();

document
  .getElementById("timezoneSelect")
  .addEventListener("change", updateSelectedClock);
