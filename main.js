var map = L.map('map').setView([22, 95], 6);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
 attribution: '© OpenStreetMap contributors'
}).addTo(map);

// plane icon
var planeIcon = L.icon({
 iconUrl: 'icons/plane.png',
 iconSize: [40,40],
 iconAnchor: [20,20]
});

// rotated marker (initial heading 90°)
var marker = L.marker([22,95], {icon: planeIcon, rotationAngle: 90}).addTo(map);

marker.bindPopup("Y12 Aircraft").openPopup();