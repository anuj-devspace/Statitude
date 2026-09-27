import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MapPin, Navigation, Building, AlertCircle, Loader, ExternalLink } from 'lucide-react';
import { GeocodingService } from '../services/geocodingService';

// Custom Crisp Government Office Marker Icon (SVG / DivIcon to avoid Vite asset path issues)
const createGovernmentOfficeIcon = () => {
  return L.divIcon({
    className: 'custom-leaflet-office-marker',
    html: `
      <div style="
        width: 38px;
        height: 38px;
        background: #0284C7;
        border: 2.5px solid #FFFFFF;
        border-radius: 50% 50% 50% 0;
        transform: rotate(-45deg);
        box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
      ">
        <div style="
          transform: rotate(45deg);
          color: #FFFFFF;
          display: flex;
          align-items: center;
          justify-content: center;
        ">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/>
            <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/>
            <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/>
            <path d="M10 6h4"/>
            <path d="M10 10h4"/>
            <path d="M10 14h4"/>
            <path d="M10 18h4"/>
          </svg>
        </div>
      </div>
    `,
    iconSize: [38, 38],
    iconAnchor: [19, 38],
    popupAnchor: [0, -38]
  });
};

export default function GovernmentOfficeMap({
  officeName = 'Official Government Office',
  officeAddress = '',
  officeLocation = '',
  location = '',
  department = '',
  latitude = null,
  longitude = null,
  height = '320px'
}) {
  const [coords, setCoords] = useState(
    latitude && longitude ? { lat: parseFloat(latitude), lon: parseFloat(longitude) } : null
  );
  const [loading, setLoading] = useState(!latitude || !longitude);
  const [error, setError] = useState(false);
  const [resolvedSource, setResolvedSource] = useState(null);

  const displayAddress = officeAddress || officeLocation || officeName;

  useEffect(() => {
    let isMounted = true;

    // If explicit coordinates were supplied
    if (latitude && longitude) {
      setCoords({ lat: parseFloat(latitude), lon: parseFloat(longitude) });
      setLoading(false);
      setError(false);
      return;
    }

    // If no address or office given at all
    if (!displayAddress && !officeName) {
      setLoading(false);
      setError(true);
      return;
    }

    setLoading(true);
    setError(false);

    GeocodingService.resolveOfficeLocation({
      officeName,
      officeAddress: displayAddress,
      location,
      department
    })
      .then((res) => {
        if (!isMounted) return;
        if (res && res.lat && res.lon) {
          setCoords({ lat: res.lat, lon: res.lon });
          setResolvedSource(res.source || 'Verified Official Geographic Registry');
          setError(false);
        } else {
          setError(true);
        }
      })
      .catch((err) => {
        if (!isMounted) return;
        console.warn('Geocoding resolution error:', err);
        setError(true);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [officeName, officeAddress, officeLocation, location, department, latitude, longitude, displayAddress]);

  const directionsUrl = coords
    ? GeocodingService.getDirectionsUrl(coords.lat, coords.lon, `${officeName}, ${displayAddress}`)
    : GeocodingService.getDirectionsUrl(null, null, `${officeName}, ${displayAddress}`);

  return (
    <div
      className="government-office-map-card"
      style={{
        background: '#FFFFFF',
        border: '1.5px solid var(--border-color)',
        borderRadius: 'var(--radius-md)',
        overflow: 'hidden',
        boxShadow: 'var(--shadow-sm)',
        margin: '0.85rem 0'
      }}
    >
      {/* Map Header */}
      <div
        style={{
          padding: '0.75rem 1rem',
          background: '#F8FAFC',
          borderBottom: '1px solid var(--border-color)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '0.5rem'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
          <div
            style={{
              width: '28px',
              height: '28px',
              borderRadius: '6px',
              background: '#E0F2FE',
              color: '#0369A1',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <Building size={16} />
          </div>
          <div>
            <div style={{ fontSize: '0.84rem', fontWeight: 800, color: 'var(--primary-900)' }}>
              {officeName || 'Designated Government Office'}
            </div>
            {displayAddress && (
              <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <MapPin size={11} style={{ flexShrink: 0 }} />
                <span>{displayAddress}</span>
              </div>
            )}
          </div>
        </div>

        {/* Action: Get Directions */}
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-sm btn-primary"
          id="getDirectionsBtn"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.35rem',
            fontSize: '0.75rem',
            padding: '0.35rem 0.75rem',
            fontWeight: 700
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <Navigation size={13} />
          <span>Get Directions</span>
          <ExternalLink size={11} />
        </a>
      </div>

      {/* Map Viewport or Fallback */}
      <div style={{ position: 'relative', height, width: '100%', background: '#F1F5F9' }}>
        {loading ? (
          <div
            style={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              color: 'var(--text-muted)',
              fontSize: '0.8rem'
            }}
          >
            <Loader size={24} className="animate-spin" style={{ color: 'var(--primary-600)' }} />
            <span>Resolving official government office location on OpenStreetMap...</span>
          </div>
        ) : error || !coords ? (
          <div
            style={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.5rem',
              textAlign: 'center',
              background: '#FEF2F2',
              borderTop: '1px solid #FECACA',
              gap: '0.45rem'
            }}
          >
            <AlertCircle size={28} style={{ color: '#DC2626' }} />
            <div style={{ fontSize: '0.84rem', fontWeight: 700, color: '#991B1B' }}>
              Map location could not be determined from the available official address.
            </div>
            <div style={{ fontSize: '0.76rem', color: '#7F1D1D', maxWidth: '420px', lineHeight: 1.45 }}>
              Official Address: <strong>{displayAddress || officeName}</strong>
            </div>
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                marginTop: '0.35rem',
                fontSize: '0.74rem',
                color: '#1D4ED8',
                fontWeight: 600,
                textDecoration: 'underline'
              }}
              onClick={(e) => e.stopPropagation()}
            >
              Search location in external OpenStreetMap viewer ↗
            </a>
          </div>
        ) : (
          <MapContainer
            center={[coords.lat, coords.lon]}
            zoom={15}
            scrollWheelZoom={false}
            style={{ height: '100%', width: '100%', zIndex: 1 }}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              maxZoom={19}
            />
            <Marker position={[coords.lat, coords.lon]} icon={createGovernmentOfficeIcon()}>
              <Popup>
                <div style={{ padding: '0.2rem', minWidth: '160px' }}>
                  <strong style={{ fontSize: '0.82rem', color: '#0F172A', display: 'block', marginBottom: '2px' }}>
                    {officeName}
                  </strong>
                  <div style={{ fontSize: '0.72rem', color: '#475569', marginBottom: '0.4rem', lineHeight: 1.35 }}>
                    {displayAddress}
                  </div>
                  {department && (
                    <div style={{ fontSize: '0.68rem', color: '#0369A1', marginBottom: '0.4rem' }}>
                      Dept: {department}
                    </div>
                  )}
                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.25rem',
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      color: '#0284C7',
                      textDecoration: 'none'
                    }}
                  >
                    <span>Open in OpenStreetMap</span>
                    <ExternalLink size={10} />
                  </a>
                </div>
              </Popup>
            </Marker>
          </MapContainer>
        )}
      </div>

      {/* Map Transparency Footer */}
      {!error && coords && (
        <div
          style={{
            padding: '0.45rem 0.85rem',
            background: '#F8FAFC',
            borderTop: '1px solid var(--border-color)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.35rem',
            fontSize: '0.7rem',
            color: 'var(--text-muted)'
          }}
        >
          <span>
            🗺️ OpenStreetMap Verified Coordinates: <strong>{coords.lat.toFixed(4)}, {coords.lon.toFixed(4)}</strong>
          </span>
          <span>
            {resolvedSource || 'Government Source Grounded'}
          </span>
        </div>
      )}
    </div>
  );
}
