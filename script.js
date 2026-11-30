
/* 1. SOS button functionality */
function showAlert() {
  alert(
    "SOS Demo Activated!\n\n" +
    "This is a demonstration only. " +
    "No emergency alert has been sent."
  );
}


/* 2. Location functionality */
function getLocation() {
  const status = document.getElementById("locationStatus");

  if (!navigator.geolocation) {
    status.innerText =
      "Location is not supported by this browser.";
    return;
  }

  status.innerText = "Requesting location permission...";

  navigator.geolocation.getCurrentPosition(
    function(position) {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;

      status.innerHTML =
        "Location retrieved successfully!<br>" +
        '<a target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps?q=' +
        lat + ',' + lon +
        '">View location on Google Maps</a>';
    },

    function(error) {
      status.innerText =
        "Location access denied or unavailable.";
    }
  );
}
