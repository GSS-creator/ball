import { useRef, useMemo } from 'react';
import { Sphere, Line } from '@react-three/drei';
import { Vector3 } from 'three';

export const NeuralNetwork3D = () => {
  const groupRef = useRef<any>();

  // Neural network layers configuration
  const layers = useMemo(() => [
    { nodes: 8, color: '#00ff00', position: [-6, 0, 0], name: 'Input' },    // Green - Input features
    { nodes: 12, color: '#0080ff', position: [-3, 0, 0], name: 'Hidden1' },  // Blue - Hidden layer 1
    { nodes: 8, color: '#8000ff', position: [0, 0, 0], name: 'Hidden2' },    // Purple - Hidden layer 2
    { nodes: 3, color: '#ff0000', position: [3, 0, 0], name: 'Output' }      // Red - Output (Win/Draw/Loss)
  ], []);

  // Create connections between layers
  const connections = useMemo(() => {
    const lines: Array<{ start: Vector3; end: Vector3 }> = [];
    
    for (let i = 0; i < layers.length - 1; i++) {
      const currentLayer = layers[i];
      const nextLayer = layers[i + 1];
      
      for (let j = 0; j < currentLayer.nodes; j++) {
        for (let k = 0; k < nextLayer.nodes; k++) {
          lines.push({
            start: new Vector3(
              currentLayer.position[0],
              (j - currentLayer.nodes / 2) * 0.8,
              currentLayer.position[2]
            ),
            end: new Vector3(
              nextLayer.position[0],
              (k - nextLayer.nodes / 2) * 0.8,
              nextLayer.position[2]
            )
          });
        }
      }
    }
    return lines;
  }, [layers]);

  // Moving stars component
  const MovingStars = () => {
    const starsRef = useRef<any>();
    
    const starPositions = useMemo(() => {
      const positions = [];
      for (let i = 0; i < 150; i++) {
        positions.push([
          (Math.random() - 0.5) * 50,
          (Math.random() - 0.5) * 50,
          (Math.random() - 0.5) * 50
        ]);
      }
      return positions;
    }, []);

    return (
      <group ref={starsRef}>
        {starPositions.map((position, index) => (
          <Sphere
            key={index}
            position={position as [number, number, number]}
            args={[0.05, 8, 8]}
          >
            <meshStandardMaterial
              color={index % 4 === 0 ? '#ffffff' : index % 4 === 1 ? '#ffd700' : index % 4 === 2 ? '#00ffff' : '#ff69b4'}
              emissive={index % 4 === 0 ? '#ffffff' : index % 4 === 1 ? '#ffd700' : index % 4 === 2 ? '#00ffff' : '#ff69b4'}
              emissiveIntensity={0.5}
            />
          </Sphere>
        ))}
      </group>
    );
  };

  return (
    <group ref={groupRef}>
      {/* Neural Network Layers */}
      {layers.map((layer, layerIndex) => (
        <group key={layer.name} position={layer.position}>
          {Array.from({ length: layer.nodes }).map((_, nodeIndex) => (
            <Sphere
              key={`${layer.name}-${nodeIndex}`}
              position={[
                0,
                (nodeIndex - layer.nodes / 2) * 0.8,
                0
              ]}
              args={[0.1, 16, 16]}
            >
              <meshStandardMaterial
                color={layer.color}
                emissive={layer.color}
                emissiveIntensity={0.3}
              />
            </Sphere>
          ))}
        </group>
      ))}

      {/* Connections between layers */}
      {connections.map((connection, index) => (
        <Line
          key={index}
          points={[connection.start, connection.end]}
          color="#ffffff"
          lineWidth={1}
          opacity={0.3}
          transparent
        />
      ))}

      {/* Moving Stars */}
      <MovingStars />
    </group>
  );
};