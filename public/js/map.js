(() => {
  mapboxgl.accessToken = mapToken;

  const mapElement = document.getElementById("map");
  const coordinates = listing.geometry?.coordinates;

  if (
    !Array.isArray(coordinates) ||
    coordinates.length !== 2 ||
    !coordinates.every(Number.isFinite)
  ) {
    mapElement.innerHTML =
      "<p class='p-4 text-danger'>Location coordinates are unavailable.</p>";
    return;
  }

  // Create map
  const map = new mapboxgl.Map({
    container: "map",
    style: "mapbox://styles/mapbox/streets-v12",
    center: coordinates,
    zoom: 13,
    pitch: 45,
    bearing: -15,
    antialias: true,
  });

  // Navigation controls
  map.addControl(new mapboxgl.NavigationControl(), "top-right");

  // Fullscreen control
  map.addControl(new mapboxgl.FullscreenControl(), "top-right");

  // Current location control
  map.addControl(
    new mapboxgl.GeolocateControl({
      positionOptions: {
        enableHighAccuracy: true,
      },
      trackUserLocation: true,
      showUserHeading: true,
    }),
    "top-right",
  );

  // Scale control
  map.addControl(new mapboxgl.ScaleControl(), "bottom-left");

  // Custom marker
  const markerElement = document.createElement("div");
  markerElement.className = "custom-marker";

  // Popup
  const popupContent = document.createElement("div");

  const title = document.createElement("h6");
  title.className = "fw-bold mb-1";
  title.textContent = listing.title;

  const location = document.createElement("p");
  location.className = "mb-0 text-secondary";
  location.textContent = listing.location;

  popupContent.append(title, location);

  const popup = new mapboxgl.Popup({
    offset: 30,
    closeButton: true,
    closeOnClick: false,
  }).setDOMContent(popupContent);

  // Add marker
  new mapboxgl.Marker(markerElement)
    .setLngLat(coordinates)
    .setPopup(popup)
    .addTo(map);

  // Open popup when map loads
  map.on("load", () => {
    popup.setLngLat(coordinates).addTo(map);
  });

  // Map error handling
  map.on("error", (e) => {
    console.error("Mapbox error:", e.error);
  });
})();
