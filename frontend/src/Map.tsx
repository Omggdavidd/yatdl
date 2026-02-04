import React, { useEffect, useState, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './Map.css';
import 'leaflet.markercluster';
import 'leaflet.markercluster/dist/MarkerCluster.css';
import 'leaflet.markercluster/dist/MarkerCluster.Default.css';

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

const COLOR_PALETTE = [
  '#E6194B', '#3CB44B', '#FFE119', '#4363D8', '#F58231',
  '#911EB4', '#42D4F4', '#F032E6', '#BCEE68', '#FABEBE',
  '#008080', '#E6BEFF', '#9A6324', '#FFFAC8', '#800000',
  '#AAFFC3', '#808080'
];

interface Location {
  Facility_Name: string;
  Latitude: string;
  Longitude: string;
  ODRSF_facility_type: string;
  [key: string]: string;
}

type Props = {
  filter?: string;
  setFilter?: (v: string) => void;
};

function loadLocations(setLocations: (l: Location[]) => void) {
  fetch('/api/locations')
    .then(res => res.json())
    .then((data: Location[]) => setLocations(data))
    .catch(err => console.error('Error fetching locations:', err));
}

const getFacilityColorMap = (locations: Location[]): Record<string, string> => {
  const uniqueTypes = Array.from(
    new Set(locations.map(l => l.ODRSF_facility_type).filter(Boolean))
  ).sort();
  const colorMap: Record<string, string> = {};
  uniqueTypes.forEach((type, index) => {
    colorMap[type] = COLOR_PALETTE[index % COLOR_PALETTE.length];
  });
  return colorMap;
};

function createMap(): L.Map {
  const map = L.map('map').setView([56.1304, -106.3468], 4);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors',
  }).addTo(map);

  return map;
}

function createMarkerCluster(): any {
  return (L as any).markerClusterGroup();
}

function filterLocations(locations: Location[], filter: string) {
  return filter === 'All'
    ? locations
    : locations.filter(loc => loc.ODRSF_facility_type === filter);
}

const createMarkers = (
  locations: Location[],
  colorMap: Record<string, string>
): L.LayerGroup => {
  const markers = (L as any).markerClusterGroup();
  locations.forEach(loc => {
    const lat = parseFloat(loc.Latitude);
    const lng = parseFloat(loc.Longitude);
    const name = loc.Facility_Name || 'No name';
    const type = loc.ODRSF_facility_type;
    const color = colorMap[type] || '#808080';

    if (!isNaN(lat) && !isNaN(lng)) {
      const icon = L.divIcon({
        className: 'custom-marker-dot',
        html: `<div style="background-color:${color}; width:100%; height:100%; border-radius:50%"></div>`,
        iconSize: [18, 18],
        iconAnchor: [9, 9],
        popupAnchor: [0, -9]
      });
      const marker = L.marker([lat, lng], { icon }).bindPopup(`<strong>${name}</strong><br>${type}`);
      markers.addLayer(marker);
    }
  });
  return markers;
};

const createLegend = (
  map: L.Map,
  colorMap: Record<string, string>
): L.Control => {
  const legend = new L.Control({ position: 'bottomleft' });

  legend.onAdd = () => {
    const container = L.DomUtil.create('div', 'legend-wrapper');
    const itemsHtml = Object.keys(colorMap)
      .map(key => {
        const color = colorMap[key];
        return `<div class="legend-item">
          <span class="legend-color" style="background:${color}; border-color:${color}"></span>
          <span class="legend-text">${key}</span>
        </div>`;
      })
      .join("");
    container.innerHTML = `
      <button class="legend-toggle">Legend ▼</button>
      <div class="legend-container">${itemsHtml}</div>
    `;

    const btn = container.querySelector('.legend-toggle') as HTMLElement;
    const content = container.querySelector('.legend-container') as HTMLElement;

    btn.addEventListener('click', () => {
      const hidden = content.style.display === 'none';
      content.style.display = hidden ? 'block' : 'none';
      btn.innerHTML = hidden ? 'Legend ▼' : 'Legend ▲';
    });

    return container;
  };

  legend.addTo(map);
  return legend;
};

function getFacilityTypes(locations: Location[]) {
  return Array.from(
    new Set(locations.map(l => l.ODRSF_facility_type).filter(Boolean))
  );
}

const Map: React.FC<Props> = ({ filter: filterProp, setFilter: setFilterProp }) => {
  const [locations, setLocations] = useState<Location[]>([]);
  const filter = filterProp ?? 'All';

  const mapRef = useRef<L.Map | null>(null);
  const clusterGroupRef = useRef<L.LayerGroup | null>(null);
  const legendRef = useRef<L.Control | null>(null);

  
  useEffect(() => {
    fetch('/api/locations')
      .then(res => res.json())
      .then((data: Location[]) => setLocations(data))
      .catch(err => console.error('Error fetching locations:', err));
  }, []);

  
  useEffect(() => {
    if (!mapRef.current) {
      mapRef.current = createMap();
    }
    const map = mapRef.current;

    const filteredLocations =
      filter === 'All'
        ? locations
        : locations.filter(l => l.ODRSF_facility_type === filter);

    const colorMap = getFacilityColorMap(locations);

    
    if (clusterGroupRef.current) {
      map.removeLayer(clusterGroupRef.current);
    }
    const markers = createMarkers(filteredLocations, colorMap);
    markers.addTo(map);
    clusterGroupRef.current = markers;

    
    if (legendRef.current) {
      map.removeControl(legendRef.current);
    }
    const legend = createLegend(map, colorMap);
    legendRef.current = legend;

    return () => {
      if (clusterGroupRef.current) map.removeLayer(clusterGroupRef.current);
      if (legendRef.current) map.removeControl(legendRef.current);
    };

    legend.addTo(map);
    legendRef.current = legend;

    return () => {
      if (clusterGroupRef.current) {
        map.removeLayer(clusterGroupRef.current);
      }
      if (legendRef.current) {
        map.removeControl(legendRef.current);
      }
    };

  }, [locations, filter]);

  const facilityTypes = Array.from(
    new Set(locations.map(l => l.ODRSF_facility_type).filter(Boolean))
  );

  return (
    <div>
      <select
        value={filter}
        onChange={e => setFilterProp?.(e.target.value)}
        style={{ marginBottom: '10px' }}
      >
        <option value="All">All</option>
        {facilityTypes.map(type => (
          <option key={type} value={type}>{type}</option>
        ))}
      </select>

      <div id="map" className="map" style={{ height: '600px' }}></div>
    </div>
  );
};

export default Map;
