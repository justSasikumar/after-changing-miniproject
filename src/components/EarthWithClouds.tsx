import React, { useEffect, useRef } from 'react';
import Globe from 'react-globe.gl';

// This is the new component for your globe
function EarthWithClouds() {
  const globeEl = useRef();

  // These are the URLs for the textures you wanted
  const EARTH_URL = '//unpkg.com/three-globe/example/img/earth-blue-marble.jpg';
  const BUMP_URL = '//unpkg.com/three-globe/example/img/earth-topology.png';
  const CLOUDS_URL = '//unpkg.com/three-globe/example/img/earth-clouds.png'; 

  // This 'useEffect' hook runs once after the component is first rendered
  useEffect(() => {
    // Get the globe's controls
    const controls = globeEl.current.controls();
    
    // Enable auto-rotation
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.35; // You can change this speed

    // Set the initial "zoom" level
    globeEl.current.pointOfView({ altitude: 3.0 }, 1000); 
  }, []); // The empty [] makes this run only once

  // This is what the component will display
  return (
    <Globe
      ref={globeEl}
      
      globeImageUrl={EARTH_URL}      // The main earth picture
      bumpImageUrl={BUMP_URL}        // The mountain/texture map
      cloudsUrl={CLOUDS_URL}         // The cloud layer you liked
      cloudsAltitude={0.008}         // How high the clouds are
      
      atmosphereColor="#5a6680"     // Color of the outer glow
      atmosphereAltitude={0.25}      // How big the glow is
      backgroundColor="rgba(0,0,0,0)" // Makes the background transparent
    />
  );
}

export default EarthWithClouds;