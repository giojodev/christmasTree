import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

// --- Star Topper ---
function StarTopper() {
  return (
    <mesh position={[0, 6.6, 0]}>
      <dodecahedronGeometry args={[0.3, 0]} />
      <meshStandardMaterial
        color="#FFD700"
        emissive="#FFD700"
        emissiveIntensity={1}
        metalness={0.8}
        roughness={0.2}
      />
    </mesh>
  );
}

// --- Flickering Ornament ---
function FlickeringOrnament({ position, color, index }) {
  const meshRef = useRef();

  useFrame(({ clock }) => {
    if (meshRef.current) {
      const t = clock.getElapsedTime() + index * 10;
      const flicker = 1 + Math.sin(t * 10) * 0.05;
      meshRef.current.scale.set(flicker, flicker, flicker);
      meshRef.current.rotation.y = t * 0.5;
    }
  });

  return (
    <mesh position={position} ref={meshRef}>
      <sphereGeometry args={[0.2, 16, 16]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.8}
        metalness={0.6}
        roughness={0.3}
      />
    </mesh>
  );
}

// --- Tree Trunk ---
function TreeTrunk() {
  return (
    <mesh position={[0, -0.5, 0]}>
      <cylinderGeometry args={[0.2, 0.2, 1, 32]} />
      <meshStandardMaterial color="#8B4513" />
    </mesh>
  );
}

// --- Frondoso Layered Tree con Luces ---
function LayeredTreeWithLights() {
    const greens = ["#006400", "#007200", "#008000", "#005500"];
    const lightColors = ["#ff0000", "#ffd700", "#00ff00", "#00aaff"]; // rojo, dorado, verde, azul
  
    // Definimos las capas con baseRadius y altura
    const layers = [
      { baseRadius: 2.5, height: 1.5 },
      { baseRadius: 2.2, height: 1.4 },
      { baseRadius: 1.9, height: 1.3 },
      { baseRadius: 1.6, height: 1.2 },
      { baseRadius: 1.3, height: 1.0 },
      { baseRadius: 1.0, height: 0.8 },
    ];
  
    let cumulativeY = 0; // para calcular la posición Y correcta de cada capa
  
    return (
      <group>
        {layers.map((layer, index) => {
          const radius = layer.baseRadius;
          const height = layer.height;
          const rotationY = (Math.random() - 0.5) * 0.3;
          const color = greens[Math.floor(Math.random() * greens.length)];
  
          cumulativeY += height / 2; // posiciona el centro del cono
          const layerY = cumulativeY;
          cumulativeY += height / 2; // acumula para la siguiente capa
  
          // Generar luces para esta capa
          const numLights = 6;
          const lights = Array.from({ length: numLights }).map((_, i) => {
            const angle = Math.random() * Math.PI * 2;
            const r = radius * (0.5 + Math.random() * 0.5);
            const x = Math.cos(angle) * r;
            const z = Math.sin(angle) * r;
            const y = layerY - height / 2 + Math.random() * height * 0.8;
            const lightColor = lightColors[Math.floor(Math.random() * lightColors.length)];
            return { position: [x, y, z], color: lightColor, key: `${index}-${i}` };
          });
  
          return (
            <group key={index} rotation={[0, rotationY, 0]}>
              <mesh position={[0, layerY, 0]}>
                <coneGeometry args={[radius, height, 24]} />
                <meshStandardMaterial color={color} roughness={0.8} />
              </mesh>
  
              {lights.map((light, idx) => (
                <FlickeringOrnament
                  key={light.key}
                  index={idx + index * numLights}
                  position={light.position}
                  color={light.color}
                />
              ))}
            </group>
          );
        })}
      </group>
    );
  }

// --- Ground Plane ---
function GroundPlane() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1, 0]}>
      <planeGeometry args={[50, 50]} />
      <meshStandardMaterial color="#FFFFFF" />
    </mesh>
  );
}

// --- Main Christmas Tree Scene ---
export function ChristmasTree() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} castShadow />

      <TreeTrunk />
      <LayeredTreeWithLights />
      <StarTopper />
      <GroundPlane />
    </>
  );
}
