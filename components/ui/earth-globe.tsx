'use client';

import { useEffect, useRef } from 'react';

export function EarthGlobe() {
  const containerRef = useRef<HTMLDivElement>(null);
  const globeRef = useRef<any>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    let animationId: number;

    const initGlobe = async () => {
      try {
        const { default: GlobeClass } = await import('globe.gl');

        // Create globe instance
        const globe = GlobeClass();

        globe.globeImageUrl('https://vasturiano.github.io/globe.gl/example/img/earth-blue-marble.jpg');
        globe.bumpImageUrl('https://vasturiano.github.io/globe.gl/example/img/earth-topology.png');
        globe.showAtmosphere(true);
        globe.backgroundColor('rgba(0, 0, 0, 0)');
        globe.width(containerRef.current.clientWidth || window.innerWidth);
        globe.height(containerRef.current.clientHeight || window.innerHeight);

        if (containerRef.current && globe.domElement) {
          containerRef.current.appendChild(globe.domElement);
        }
        
        // Add clouds layer using three.js after globe initialization
        if (globe.scene) {
          const THREE = await import('three');
          const textureLoader = new THREE.TextureLoader();
          try {
            const cloudsTexture = await textureLoader.loadAsync('https://vasturiano.github.io/globe.gl/example/img/earth-clouds.png');
            const cloudsGeometry = new THREE.SphereGeometry(101, 40, 40);
            const cloudsMaterial = new THREE.MeshPhongMaterial({
              map: cloudsTexture,
              transparent: true,
              opacity: 0.8,
              depthWrite: false,
            });
            const cloudsMesh = new THREE.Mesh(cloudsGeometry, cloudsMaterial);
            globe.scene.add(cloudsMesh);
            
            // Rotate clouds slightly faster than globe for visual effect
            const rotateCloudsMesh = () => {
              cloudsMesh.rotation.y += 0.0001;
            };
            
            const cloudsAnimationId = setInterval(rotateCloudsMesh, 50);
            
            console.log('[v0] Clouds layer added successfully');
            
            return () => clearInterval(cloudsAnimationId);
          } catch (cloudError) {
            console.warn('[v0] Could not load clouds texture:', cloudError);
          }
        }
        
        globeRef.current = globe;

        console.log('[v0] Globe initialized successfully');

        const autoRotate = () => {
          if (globe && globe.controls) {
            globe.controls.autoRotate = true;
            globe.controls.autoRotateSpeed = 0.5;
          } else {
            // Fallback: rotate via position
            const angle = Date.now() * 0.00005;
            globe.pointOfView({ lat: 0, lng: angle * 180 / Math.PI, altitude: 2 });
          }
          animationId = requestAnimationFrame(autoRotate);
        };

        autoRotate();

        // Handle window resize
        const handleResize = () => {
          if (globeRef.current && containerRef.current) {
            const width = containerRef.current.clientWidth || window.innerWidth;
            const height = containerRef.current.clientHeight || window.innerHeight;
            globeRef.current.width(width);
            globeRef.current.height(height);
          }
        };

        window.addEventListener('resize', handleResize);

        // Cleanup
        return () => {
          window.removeEventListener('resize', handleResize);
          if (animationId) cancelAnimationFrame(animationId);
        };
      } catch (error) {
        console.error('[v0] Error loading Globe.gl:', error);
      }
    };

    initGlobe();

    return () => {
      if (animationId) cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 -z-10 w-full h-full overflow-hidden"
      style={{ background: 'transparent' }}
    />
  );
}
