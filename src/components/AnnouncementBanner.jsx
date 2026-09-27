import React, { useState } from 'react';

export default function AnnouncementBanner() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="top-banner" id="topBanner">
      <div className="container banner-content">
        <span className="banner-pill">PSWB 02 Core Engine</span>
        <span className="banner-text">Municipal Bureaucracy Path Visualizer · Natural Language to Verified Government Roadmaps</span>
        <button
          className="banner-close-btn"
          id="closeBannerBtn"
          aria-label="Close notification"
          onClick={() => setIsVisible(false)}
        >
          &times;
        </button>
      </div>
    </div>
  );
}
