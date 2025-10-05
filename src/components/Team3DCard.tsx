import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { Football3D } from './Football3D';
import { motion } from 'framer-motion';
import { Card } from './ui/card';

interface Team3DCardProps {
  teamName: string;
  onClick: () => void;
  selected: boolean;
  color?: string;
}

export const Team3DCard = ({ teamName, onClick, selected, color = "#22c55e" }: Team3DCardProps) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card
        className={`relative overflow-hidden cursor-pointer transition-all duration-300 ${
          selected
            ? 'border-primary shadow-lg shadow-primary/50 bg-card'
            : 'border-border hover:border-primary/50 bg-card/50'
        }`}
        onClick={onClick}
      >
        <div className="h-48 w-full">
          <Canvas>
            <PerspectiveCamera makeDefault position={[0, 0, 5]} />
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={1} />
            <spotLight position={[-10, 10, 5]} angle={0.3} penumbra={1} intensity={0.5} />
            <Football3D color={color} />
            <OrbitControls enableZoom={false} enablePan={false} />
          </Canvas>
        </div>
        <div className="p-4 bg-gradient-to-t from-card to-transparent">
          <h3 className="text-lg font-bold text-center text-foreground">{teamName}</h3>
        </div>
        {selected && (
          <div className="absolute inset-0 border-2 border-primary rounded-lg pointer-events-none animate-pulse-glow" />
        )}
      </Card>
    </motion.div>
  );
};
