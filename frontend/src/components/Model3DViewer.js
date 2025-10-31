import React, { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment } from '@react-three/drei';
import * as THREE from 'three';

// 3D Garment Model Component
const GarmentModel = ({ type, color = '#ff69b4' }) => {
  const meshRef = useRef();

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.002;
    }
  });

  // Create different garment shapes based on type
  const createGarmentGeometry = () => {
    switch (type) {
      case 'kamees':
        return <KameesModel color={color} ref={meshRef} />;
      case 'kurti':
        return <KurtiModel color={color} ref={meshRef} />;
      case 'shalwar':
        return <ShalwarModel color={color} ref={meshRef} />;
      case 'bellbottom':
        return <BellBottomModel color={color} ref={meshRef} />;
      case 'trouser':
        return <TrouserModel color={color} ref={meshRef} />;
      default:
        return <KameesModel color={color} ref={meshRef} />;
    }
  };

  return <>{createGarmentGeometry()}</>;
};

// Kamees/Shirt Model
const KameesModel = React.forwardRef(({ color }, ref) => {
  return (
    <group ref={ref}>
      {/* Body */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.5, 2, 0.3]} />
        <meshStandardMaterial color={color} roughness={0.5} metalness={0.1} />
      </mesh>
      {/* Left Sleeve */}
      <mesh position={[-1, 0.5, 0]} rotation={[0, 0, Math.PI / 6]}>
        <cylinderGeometry args={[0.15, 0.12, 1, 16]} />
        <meshStandardMaterial color={color} roughness={0.5} metalness={0.1} />
      </mesh>
      {/* Right Sleeve */}
      <mesh position={[1, 0.5, 0]} rotation={[0, 0, -Math.PI / 6]}>
        <cylinderGeometry args={[0.15, 0.12, 1, 16]} />
        <meshStandardMaterial color={color} roughness={0.5} metalness={0.1} />
      </mesh>
      {/* Collar */}
      <mesh position={[0, 1.2, 0.15]}>
        <boxGeometry args={[0.6, 0.2, 0.1]} />
        <meshStandardMaterial color={new THREE.Color(color).offsetHSL(0, 0, -0.2)} roughness={0.5} />
      </mesh>
    </group>
  );
});

// Kurti Model (Half Sleeves)
const KurtiModel = React.forwardRef(({ color }, ref) => {
  return (
    <group ref={ref}>
      {/* Body */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.5, 1.8, 0.3]} />
        <meshStandardMaterial color={color} roughness={0.5} metalness={0.1} />
      </mesh>
      {/* Left Half Sleeve */}
      <mesh position={[-0.85, 0.5, 0]}>
        <cylinderGeometry args={[0.15, 0.13, 0.5, 16]} />
        <meshStandardMaterial color={color} roughness={0.5} metalness={0.1} />
      </mesh>
      {/* Right Half Sleeve */}
      <mesh position={[0.85, 0.5, 0]}>
        <cylinderGeometry args={[0.15, 0.13, 0.5, 16]} />
        <meshStandardMaterial color={color} roughness={0.5} metalness={0.1} />
      </mesh>
    </group>
  );
});

// Shalwar Model
const ShalwarModel = React.forwardRef(({ color }, ref) => {
  return (
    <group ref={ref}>
      {/* Left Leg */}
      <mesh position={[-0.3, -0.5, 0]}>
        <cylinderGeometry args={[0.35, 0.25, 2, 16]} />
        <meshStandardMaterial color={color} roughness={0.6} metalness={0.05} />
      </mesh>
      {/* Right Leg */}
      <mesh position={[0.3, -0.5, 0]}>
        <cylinderGeometry args={[0.35, 0.25, 2, 16]} />
        <meshStandardMaterial color={color} roughness={0.6} metalness={0.05} />
      </mesh>
      {/* Waist */}
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[0.8, 0.2, 0.3]} />
        <meshStandardMaterial color={new THREE.Color(color).offsetHSL(0, 0, -0.1)} roughness={0.6} />
      </mesh>
    </group>
  );
});

// Bell Bottom Model
const BellBottomModel = React.forwardRef(({ color }, ref) => {
  return (
    <group ref={ref}>
      {/* Left Leg */}
      <mesh position={[-0.3, -0.5, 0]}>
        <cylinderGeometry args={[0.4, 0.2, 2, 16]} />
        <meshStandardMaterial color={color} roughness={0.5} metalness={0.1} />
      </mesh>
      {/* Right Leg */}
      <mesh position={[0.3, -0.5, 0]}>
        <cylinderGeometry args={[0.4, 0.2, 2, 16]} />
        <meshStandardMaterial color={color} roughness={0.5} metalness={0.1} />
      </mesh>
      {/* Waist */}
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[0.7, 0.15, 0.3]} />
        <meshStandardMaterial color={new THREE.Color(color).offsetHSL(0, 0, -0.1)} roughness={0.5} />
      </mesh>
    </group>
  );
});

// Trouser Model
const TrouserModel = React.forwardRef(({ color }, ref) => {
  return (
    <group ref={ref}>
      {/* Left Leg */}
      <mesh position={[-0.25, -0.5, 0]}>
        <cylinderGeometry args={[0.22, 0.2, 2, 16]} />
        <meshStandardMaterial color={color} roughness={0.4} metalness={0.2} />
      </mesh>
      {/* Right Leg */}
      <mesh position={[0.25, -0.5, 0]}>
        <cylinderGeometry args={[0.22, 0.2, 2, 16]} />
        <meshStandardMaterial color={color} roughness={0.4} metalness={0.2} />
      </mesh>
      {/* Waist */}
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[0.65, 0.15, 0.25]} />
        <meshStandardMaterial color={new THREE.Color(color).offsetHSL(0, 0, -0.15)} roughness={0.4} />
      </mesh>
    </group>
  );
});

// Main 3D Viewer Component
const Model3DViewer = ({ garmentType, garmentColor = '#ff69b4' }) => {
  return (
    <div className="w-full h-[500px] bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl overflow-hidden shadow-lg border border-gray-200">
      <Canvas shadows>
        <PerspectiveCamera makeDefault position={[0, 0, 5]} />
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
          <pointLight position={[-10, -10, -5]} intensity={0.5} />
          <spotLight position={[0, 10, 0]} angle={0.3} penumbra={1} intensity={0.5} castShadow />
          
          <GarmentModel type={garmentType} color={garmentColor} />
          
          <Environment preset="studio" />
          <OrbitControls
            enablePan={true}
            enableZoom={true}
            enableRotate={true}
            minDistance={2}
            maxDistance={10}
          />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default Model3DViewer;
