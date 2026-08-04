
    mapboxgl.accessToken = mapToken;

    const map = new mapboxgl.Map({
        container: 'map',
        style: 'mapbox://styles/mapbox/streets-v12',
        center: listing.geometry.coordinates, // Longitude, Latitude (New Delhi)
        zoom: 9
    });

    
    console.log(listing.geometry.coordinates);

    const marker = new mapboxgl.Marker({ color: "red" })
      .setLngLat(listing.geometry.coordinates) //listing.geomety.coordinates
      .setPopup(
        new mapboxgl.Popup({ offset: 25 }).setHTML(`<h4>${listing.title}</h4><P>Exact location will be provide after booking</p>`),
      )
      .addTo(map);

