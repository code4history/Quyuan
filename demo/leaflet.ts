import 'leaflet/dist/leaflet.css';
import L, { LatLngTuple } from 'leaflet';
import result from './quyuan';

console.log('[leaflet.ts] Script loaded');

const main = async () => {
  console.log('[leaflet.ts] main function called');
  const latLng:LatLngTuple = [36.23569, 139.53341];
  const zoom = 14;
  const minZoom = 5;
  const maxZoom = 21;

  const mymap = L.map("map", {
    maxZoom
  }).setView(latLng, zoom);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors',
    maxZoom,
    minZoom
  }).addTo(mymap);

  console.log('[leaflet.ts] Calling result function');
  const data = await result();
  console.log('[leaflet.ts] Data received:', data);
  
  const markers: L.Marker[] = [];
  data.features.forEach((feature:any, index: number) => {
    console.log(`[leaflet.ts] Feature ${index}:`, {
      name: feature.properties.name,
      type: feature.properties.type,
      icon: feature.result.icon,
      geometry: feature.geometry
    });
    
    if (feature.geometry) {
      const marker = L.marker(
        [...feature.geometry.coordinates].reverse() as LatLngTuple,
        {
          icon: L.icon({
            iconUrl: feature.result.icon,
            iconSize: [32, 32],
            iconAnchor: [16, 32],
            popupAnchor: [0, -32]
          })
        }
      ).bindPopup(feature.result.html);
      marker.addTo(mymap);
      markers.push(marker);
    }
  });
  // 試験（e2e）から n 番目の地点のポップアップを開くための入口。地図の画素を当てずに開ける
  (window as any).quyuanDemo = { map: mymap, openPopup: (i: number) => markers[i]?.openPopup() };
};

main().catch(error => {
  console.error('Failed to initialize map:', error);
});