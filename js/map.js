function initMap() {
    const malaysia = { lat: 3.1390, lng: 101.6869 };
    
    const map = new google.maps.Map(document.getElementById("map"), {
        zoom: 10,
        center: malaysia,
        styles: mapStyle 
    });

    const hazards = [
        { lat: 3.1478, lng: 101.6953, type: "Flood", color: "red" },
        { lat: 3.0738, lng: 101.5183, type: "Heavy Rain", color: "yellow" }
    ];

    hazards.forEach(hazard => {
        new google.maps.Circle({
            strokeColor: hazard.color,
            strokeOpacity: 0.8,
            strokeWeight: 2,
            fillColor: hazard.color,
            fillOpacity: 0.35,
            map: map,
            center: { lat: hazard.lat, lng: hazard.lng },
            radius: 2000
        });

        const marker = new google.maps.Marker({
            position: { lat: hazard.lat, lng: hazard.lng },
            map: map,
            title: hazard.type
        });
    });
}

const mapStyle = [
    { "elementType": "geometry", "stylers": [{ "color": "#242f3e" }] },
    { "elementType": "labels.text.fill", "stylers": [{ "color": "#746855" }] },
];