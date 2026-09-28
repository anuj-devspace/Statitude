import React, { useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import L from 'leaflet';
import { ExternalLink, MapPin, Building2, Clock, Navigation } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';

// Compact Leaflet marker icons in Vite
const customIcon = (index) =>
  L.divIcon({
    className: 'custom-map-marker',
    html: `
      <div style="
        background: linear-gradient(135deg, #2563EB, #10B981);
        color: white;
        width: 26px;
        height: 26px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 800;
        font-size: 11px;
        border: 2px solid white;
        box-shadow: 0 2px 6px rgba(0,0,0,0.25);
      ">
        ${index + 1}
      </div>
    `,
    iconSize: [26, 26],
    iconAnchor: [13, 26],
    popupAnchor: [0, -26],
  });

export default function TaskRouteMap({ task, selectedStepId = null }) {
  // Extract all valid physical stops with geo coordinates
  const stops = useMemo(() => {
    if (!task?.steps) return [];
    return task.steps
      .map((s, idx) => ({
        step: s,
        index: idx,
        lat: s.geo?.lat,
        lng: s.geo?.lng,
      }))
      .filter((s) => typeof s.lat === 'number' && typeof s.lng === 'number' && !isNaN(s.lat) && !isNaN(s.lng));
  }, [task]);

  // Center coordinate
  const center = useMemo(() => {
    if (stops.length === 0) return [18.5204, 73.8567]; // Default Pune
    const sumLat = stops.reduce((acc, s) => acc + s.lat, 0);
    const sumLng = stops.reduce((acc, s) => acc + s.lng, 0);
    return [sumLat / stops.length, sumLng / stops.length];
  }, [stops]);

  // Coordinates array for route polyline
  const polylinePositions = useMemo(() => {
    return stops.map((s) => [s.lat, s.lng]);
  }, [stops]);

  // Google Maps directions URL with origin, destination, waypoints
  const googleMapsUrl = useMemo(() => {
    if (stops.length === 0) return 'https://maps.google.com';
    if (stops.length === 1) {
      return `https://www.google.com/maps/search/?api=1&query=${stops[0].lat},${stops[0].lng}`;
    }
    const origin = `${stops[0].lat},${stops[0].lng}`;
    const destination = `${stops[stops.length - 1].lat},${stops[stops.length - 1].lng}`;
    const waypoints = stops
      .slice(1, -1)
      .map((s) => `${s.lat},${s.lng}`)
      .join('|');

    let url = `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}`;
    if (waypoints) {
      url += `&waypoints=${waypoints}`;
    }
    return url;
  }, [stops]);

  if (stops.length === 0) {
    return (
      <div className="card" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
        <MapPin size={28} color="var(--text-light)" style={{ margin: '0 auto 0.75rem' }} />
        <h4 style={{ fontSize: '1rem', marginBottom: '0.25rem' }}>No physical office visits required</h4>
        <p style={{ fontSize: '0.825rem' }}>All steps in this statutory roadmap can be submitted completely online.</p>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {/* Header bar with Google Maps directions button */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
        <div>
          <h4 style={{ fontSize: '0.975rem', marginBottom: '0.15rem' }}>
            Official Statutory Office Route ({stops.length} physical stops)
          </h4>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            Sequential office navigation path for {task.municipality} ({task.city})
          </p>
        </div>

        <a
          href={googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-emerald btn-sm"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
        >
          <Navigation size={13} /> Open Route in Google Maps <ExternalLink size={11} />
        </a>
      </div>

      {/* Leaflet Map */}
      <div style={{ position: 'relative', borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-sm)' }}>
        <MapContainer
          center={center}
          zoom={12}
          scrollWheelZoom={false}
          style={{ height: '360px', width: '100%' }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {/* Polyline Path */}
          {polylinePositions.length > 1 && (
            <Polyline
              positions={polylinePositions}
              color="#2563EB"
              weight={3}
              opacity={0.8}
              dashArray="5, 7"
            />
          )}

          {/* Markers */}
          {stops.map(({ step, index, lat, lng }) => (
            <Marker key={step.stepId} position={[lat, lng]} icon={customIcon(index)}>
              <Popup>
                <div style={{ padding: '2px', maxWidth: '220px', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                  <div style={{ fontSize: '10px', fontWeight: 800, color: '#2563EB', marginBottom: '2px' }}>
                    STOP {index + 1} · {step.stepId}
                  </div>
                  <strong style={{ fontSize: '12px', display: 'block', marginBottom: '3px', color: '#0F172A' }}>
                    {step.officeType}
                  </strong>
                  <div style={{ fontSize: '10.5px', color: '#475569', marginBottom: '4px' }}>
                    {step.address}
                  </div>
                  <div style={{ fontSize: '10.5px', color: '#059669', fontWeight: 600 }}>
                    Fee: {formatCurrency(step.estimatedCost)}
                  </div>
                  <div style={{ fontSize: '9.5px', color: '#64748B' }}>
                    Timings: {step.officeTimings || '10:00 AM – 5:00 PM'}
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      {/* Stops Itinerary List */}
      <div className="grid-3">
        {stops.map(({ step, index }) => (
          <div
            key={step.stepId}
            className="card map-stop-card"
            style={{
              padding: '0.85rem',
              borderLeft: '3px solid var(--primary-600)',
              background: selectedStepId === step.stepId ? 'var(--primary-50)' : 'var(--bg-surface)',
              '--stop-index': index,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', marginBottom: '0.25rem' }}>
              <span style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--primary-700)' }}>
                STOP {index + 1}
              </span>
            </div>
            <strong style={{ fontSize: '0.825rem', color: 'var(--text-main)', display: 'block', marginBottom: '0.25rem' }}>
              {step.officeType}
            </strong>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.4rem', lineHeight: 1.35 }}>
              {step.address}
            </p>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-body)', display: 'flex', alignItems: 'center', gap: '3px' }}>
              <Clock size={11} color="#3b82f6" /> {step.officeTimings || '10:00 AM – 5:00 PM'}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
