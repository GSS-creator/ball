import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Stars } from '@react-three/drei';
import { Stadium3D } from './Stadium3D';
import { NeuralNetwork3D } from './NeuralNetwork3D';

export const Scene3D = () => {
  return (
    <div className="fixed inset-0 -z-10 opacity-30">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 5, 15]} />
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <spotLight position={[0, 20, 0]} angle={0.5} penumbra={1} intensity={0.5} />
        
        {/* Background stars */}
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        
        {/* 3D Neural Network with moving stars */}
        <NeuralNetwork3D />
        
        <Stadium3D />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
      </Canvas>
    </div>
  );
};
