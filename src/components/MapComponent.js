// src/MapComponent.jsx
import React, { useState, useCallback } from 'react';
import {
  GoogleMap,
  Marker,
  useLoadScript,
} from '@react-google-maps/api';
import { temples } from './temples';

const libraries = ['places'];
const mapContainerStyle = {
  width: '100vw',
  height: '100vh',
};
const center = {
  lat: 22.9734,
  lng: 78.6569,
};

const darkStyle = [
  { elementType: 'geometry', stylers: [{ color: '#212121' }] },
  { elementType: 'labels.text.stroke', stylers: [{ color: '#212121' }] },
  { elementType: 'labels.text.fill', stylers: [{ color: '#757575' }] },
  {
    featureType: 'administrative',
    elementType: 'geometry',
    stylers: [{ color: '#f5f5f5' }],
  },
  {
    featureType: 'landscape',
    elementType: 'geometry',
    stylers: [{ color: '#000000' }],
  },
  {
    featureType: 'poi',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#757575' }],
  },
  {
    featureType: 'water',
    elementType: 'geometry',
    stylers: [{ color: '#000000' }],
  },
];

const lightStyle = [
  { elementType: 'geometry', stylers: [{ color: '#f5f5f5' }] },
  { elementType: 'labels.text.stroke', stylers: [{ color: '#ffffff' }] },
  { elementType: 'labels.text.fill', stylers: [{ color: '#616161' }] },
  {
    featureType: 'administrative',
    elementType: 'geometry',
    stylers: [{ color: '#d6b370' }],
  },
  {
    featureType: 'landscape',
    elementType: 'geometry',
    stylers: [{ color: '#eaeaea' }],
  },
  {
    featureType: 'poi',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#757575' }],
  },
  {
    featureType: 'water',
    elementType: 'geometry',
    stylers: [{ color: '#c9e6ff' }],
  },
];

const MapComponent = () => {
  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: 'AIzaSyA8Stcpf2LZy4BO0_v03WMyZ7VcaZaCSoA',
    libraries,
  });

  const [filter, setFilter] = useState('All');
  const [isDarkTheme, setIsDarkTheme] = useState(true);

  const filteredTemples =
    filter === 'All'
      ? temples
      : temples.filter((temple) => temple.category === filter);

  const onMapLoad = useCallback((map) => {
    // Load India borders (GeoJSON)
    fetch('/india_outline.geojson')
      .then((res) => res.json())
      .then((data) => {
        map.data.addGeoJson(data);
      });

    fetch('/india_states.geojson')
      .then((res) => res.json())
      .then((data) => {
        map.data.addGeoJson(data);
      });

    map.data.setStyle((feature) => ({
      strokeColor:
        feature.getProperty('type') === 'outline'
          ? '#FFD700' // Bright Gold for India outline
          : '#E6BE8A', // Light Gold for states
      strokeWeight: feature.getProperty('type') === 'outline' ? 3 : 1.5,
      fillOpacity: 0,
    }));
  }, []);

  if (loadError) return <div>Error loading maps</div>;
  if (!isLoaded) return <div>Loading Maps...</div>;

  return (
    <div style={{ transition: 'background 0.5s ease', background: isDarkTheme ? '#212121' : '#ffffff', height: '100vh' }}>
      <div style={{ position: 'absolute', zIndex: 10, padding: '10px', display: 'flex', gap: '10px' }}>
        <select
          onChange={(e) => setFilter(e.target.value)}
          value={filter}
          style={{ padding: '6px', fontSize: '16px' }}
        >
          <option value="All">All</option>
          <option value="Jyotirlinga">Jyotirlinga</option>
          <option value="Pancharama">Pancharama</option>
          <option value="Pancha Bhuta">Pancha Bhuta Lingas</option>
          <option value="Shakti Peetha">Shakti Peetha</option>
          <option value="Ashta Vinayak">Ashta Vinayak</option>
          <option value="Arupadaiveedu">Arupadaiveedu</option>
          <option value="Ashta Veeratta">Ashta Veeratta</option>
          <option value="Char Dham">Char Dham</option>
          <option value="Chhota Char Dham">Chhota Char Dham</option>
        </select>

        <button
  onClick={() => setIsDarkTheme(!isDarkTheme)}
  style={{
    width: '50px',
    height: '50px',
    borderRadius: '50%',
    backgroundColor: 'transparent',
    border: 'none',
    cursor: 'pointer',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    transition: 'all 0.3s ease',
    boxShadow: '0 0 8px rgba(0,0,0,0.2)',
  }}
  onMouseEnter={(e) => {
    e.currentTarget.style.boxShadow = isDarkTheme
      ? '0 0 14px #FFD700'
      : '0 0 14px #fff';
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.boxShadow = '0 0 8px rgba(0,0,0,0.2)';
  }}
>
  <div
    style={{
      width: '30px',
      height: '30px',
      borderRadius: '50%',
      background: isDarkTheme
        ? 'linear-gradient(90deg, #FFD700 50%, #222 50%)'
        : 'linear-gradient(90deg, #222 50%, #FFD700 50%)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      position: 'relative',
      transition: 'transform 0.6s ease',
      transform: isDarkTheme ? 'rotate(180deg)' : 'rotate(0deg)',
    }}
  >
    {/* Sun */}
    <div
      style={{
        width: '10px',
        height: '10px',
        borderRadius: '50%',
        backgroundColor: '#FFD700',
        position: 'absolute',
        left: '6px',
        top: '50%',
        transform: 'translateY(-50%)',
        boxShadow: isDarkTheme
          ? '0 0 0 #FFD700'
          : '0 0 10px 4px rgba(255, 215, 0, 0.8)', // Sun rays
        transition: 'box-shadow 0.6s ease',
      }}
    ></div>

    {/* Moon */}
    <div
      style={{
        width: '10px',
        height: '10px',
        borderRadius: '50%',
        backgroundColor: '#fff',
        position: 'absolute',
        right: '6px',
        top: '50%',
        transform: `translateY(-50%) scale(0.6) translateX(${isDarkTheme ? '0' : '-4px'})`,
        boxShadow: '2px 0 0 2px #222', // Crescent effect
        transition: 'transform 0.6s ease',
      }}
    ></div>
  </div>
</button>

      </div>

      <GoogleMap
        mapContainerStyle={mapContainerStyle}
        zoom={5}
        center={center}
        options={{
          styles: isDarkTheme ? darkStyle : lightStyle,
          mapTypeControl: false,
          fullscreenControl: false,
          streetViewControl: false,
        }}
        onLoad={onMapLoad}
      >
        {filteredTemples.map((temple) => (
          <Marker
            key={temple.id}
            position={temple.location}
            title={temple.name}
          />
        ))}
      </GoogleMap>
    </div>
  );
};

export default MapComponent;
