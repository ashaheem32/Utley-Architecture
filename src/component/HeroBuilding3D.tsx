import React, { useRef } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import * as THREE from 'three';

// This component acts as a "video player" by running a cinematic camera pan 
// over a highly realistic static architectural sketch.
function RealisticSketchScene() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  // Load the highly realistic generated mansion sketch
  const texture = useLoader(THREE.TextureLoader, '/mansion_sketch.png');

  // The generated image is a perfect 1:1 square
  return (
    <mesh ref={meshRef} position={[0, 0, 0]}>
      <planeGeometry args={[10, 10]} />
      {/* We use basic material because it's a sketch (doesn't need 3D lighting) */}
      <meshBasicMaterial map={texture} />
    </mesh>
  );
}

// Cinematic tracking camera to create a "breathing video" effect
function CinematicCamera() {
    useFrame((state) => {
        const time = state.clock.elapsedTime;
        
        // Panning left to right scanning the blueprint
        const panX = Math.sin(time * 0.2) * 1.5; 
        const panY = Math.cos(time * 0.15) * 0.5; // Slight vertical drift
        
        // Slowly zooming in and out
        const zoom = 4 + Math.sin(time * 0.1) * 1.5; 
        
        state.camera.position.set(panX, panY, zoom);
        state.camera.lookAt(panX * 0.5, panY * 0.5, 0); // Focus trails behind the pan slightly for cinematic weight
    });
    
    return null;
}

export default function HeroBuilding3D() {
  return (
    // Wraps the canvas in a frame with a white background and subtle shadow
    <div className="w-full h-[500px] md:h-[600px] lg:h-[700px] rounded-lg overflow-hidden relative shadow-2xl bg-white border border-border">
      <Canvas>
        <CinematicCamera />
        {/* React.Suspense bounds the asynchronous texture loading */}
        <React.Suspense fallback={null}>
            <RealisticSketchScene />
        </React.Suspense>
      </Canvas>
      
      {/* Small UI overlay to sell the "animated 360/render" experience */}
      <div className="absolute top-4 left-4 flex gap-2">
        <div className="px-3 py-1 bg-black/80 text-white text-xs font-medium rounded-full flex items-center gap-2 backdrop-blur-md">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
            LIVE RENDER
        </div>
      </div>
    </div>
  );
}
