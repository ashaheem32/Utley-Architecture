import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// An undulating topography grid representing landscape mapping in architecture
function TopologyTerrain() {
  const meshRef = useRef<THREE.Mesh>(null);
  const gridHelperRef = useRef<THREE.GridHelper>(null);
  
  // Create a plane geometry with many segments to deform
  const geometry = useMemo(() => {
    // 40x40 units, 60x60 segments
    const geo = new THREE.PlaneGeometry(60, 60, 80, 80);
    geo.rotateX(-Math.PI / 2); // Lay it flat
    return geo;
  }, []);

  useFrame((state) => {
    if (!meshRef.current) return;
    
    const time = state.clock.getElapsedTime();
    const positions = meshRef.current.geometry.attributes.position;
    
    // Animate the vertices to create a rolling topological wave
    for (let i = 0; i < positions.count; i++) {
        const x = positions.getX(i);
        const z = positions.getZ(i);
        
        // Complex noise-like wave pattern
        const wave1 = Math.sin(x * 0.1 + time * 0.2) * Math.cos(z * 0.1 + time * 0.1) * 2.0;
        const wave2 = Math.sin(x * 0.05 - time * 0.1) * Math.cos(z * 0.05 + time * 0.15) * 1.5;
        const y = wave1 + wave2;

        positions.setY(i, y);
    }
    positions.needsUpdate = true;
    
    // Slow cinematic rotation
    meshRef.current.rotation.y = time * 0.05;
  });

  return (
    <mesh ref={meshRef} position={[0, -4, 0]}>
      <primitive object={geometry} attach="geometry" />
      {/* Parametric triangulated structural feel */}
      <meshBasicMaterial 
        color="#2d3748" 
        wireframe={true} 
        transparent={true}
        opacity={0.35} 
      />
    </mesh>
  );
}

export default function ArchitectureBackground() {
  return (
    // Explicit inline styles to ensure the container fully fills its parent hero section
    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 0, overflow: 'hidden', pointerEvents: 'none' }}>
      <Canvas 
        camera={{ position: [0, 3, 12], fov: 50 }} 
        style={{ width: '100%', height: '100%', background: 'transparent' }}
      >
        <TopologyTerrain />
      </Canvas>
    </div>
  );
}
