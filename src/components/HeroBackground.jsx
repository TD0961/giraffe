import React, { useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, RoundedBox, PerspectiveCamera, Environment } from '@react-three/drei';

const StylizedGiraffe = ({ position = [0, 0, 0], scale = 1 }) => {
  const group = useRef();
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    group.current.position.y = position[1] + Math.sin(t * 1.5) * 0.1;
    group.current.rotation.y = Math.sin(t * 0.5) * 0.1 - 0.4; // Slight angle
    group.current.rotation.z = Math.sin(t * 0.8) * 0.05;
  });

  const materialProps = {
    color: "#8B5CF6", // Violet
    roughness: 0.2,
    metalness: 0.8,
    clearcoat: 1,
    clearcoatRoughness: 0.2,
    envMapIntensity: 2,
  };

  const accentMaterialProps = {
    ...materialProps,
    color: "#c4b5fd", // Lighter violet for spots/accents
  };

  return (
    <group ref={group} position={position} scale={scale}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        {/* Body */}
        <RoundedBox args={[1.6, 0.8, 0.9]} radius={0.15} position={[0, 0, 0]} castShadow receiveShadow>
          <meshPhysicalMaterial {...materialProps} />
        </RoundedBox>
        
        {/* Neck */}
        <RoundedBox args={[0.35, 2.2, 0.35]} radius={0.1} position={[0.7, 1.3, 0]} rotation={[0, 0, -0.2]} castShadow>
          <meshPhysicalMaterial {...materialProps} />
        </RoundedBox>
        
        {/* Head */}
        <RoundedBox args={[0.8, 0.4, 0.4]} radius={0.1} position={[1.1, 2.4, 0]} rotation={[0, 0, 0.1]} castShadow>
          <meshPhysicalMaterial {...materialProps} />
        </RoundedBox>

        {/* Ears */}
        <RoundedBox args={[0.15, 0.3, 0.1]} radius={0.05} position={[0.8, 2.6, 0.25]} rotation={[-0.2, 0, -0.2]} castShadow>
          <meshPhysicalMaterial {...materialProps} />
        </RoundedBox>
        <RoundedBox args={[0.15, 0.3, 0.1]} radius={0.05} position={[0.8, 2.6, -0.25]} rotation={[0.2, 0, -0.2]} castShadow>
          <meshPhysicalMaterial {...materialProps} />
        </RoundedBox>

        {/* Ossicones (Horns) */}
        <RoundedBox args={[0.08, 0.4, 0.08]} radius={0.04} position={[0.9, 2.7, 0.1]} castShadow>
          <meshPhysicalMaterial {...accentMaterialProps} />
        </RoundedBox>
        <RoundedBox args={[0.08, 0.4, 0.08]} radius={0.04} position={[0.9, 2.7, -0.1]} castShadow>
          <meshPhysicalMaterial {...accentMaterialProps} />
        </RoundedBox>

        {/* Tail */}
        <RoundedBox args={[0.1, 0.8, 0.1]} radius={0.05} position={[-0.8, 0.1, 0]} rotation={[0, 0, 0.4]} castShadow>
          <meshPhysicalMaterial {...materialProps} />
        </RoundedBox>

        {/* Legs */}
        {/* Front Right */}
        <RoundedBox args={[0.2, 1.6, 0.2]} radius={0.05} position={[0.6, -1.0, 0.3]} castShadow>
          <meshPhysicalMaterial {...materialProps} />
        </RoundedBox>
        {/* Front Left */}
        <RoundedBox args={[0.2, 1.6, 0.2]} radius={0.05} position={[0.6, -1.0, -0.3]} castShadow>
          <meshPhysicalMaterial {...materialProps} />
        </RoundedBox>
        {/* Back Right */}
        <RoundedBox args={[0.2, 1.6, 0.2]} radius={0.05} position={[-0.6, -1.0, 0.3]} castShadow>
          <meshPhysicalMaterial {...materialProps} />
        </RoundedBox>
        {/* Back Left */}
        <RoundedBox args={[0.2, 1.6, 0.2]} radius={0.05} position={[-0.6, -1.0, -0.3]} castShadow>
          <meshPhysicalMaterial {...materialProps} />
        </RoundedBox>
      </Float>
    </group>
  );
};

const AbstractShapes = ({ isMobile }) => {
  return (
    <>
      <Float speed={1} rotationIntensity={1} floatIntensity={2}>
        <RoundedBox args={[1, 1, 1]} radius={0.2} position={isMobile ? [-1.5, 3, -4] : [-4, 2, -2]} rotation={[0.5, 0.5, 0]}>
           <meshPhysicalMaterial color="#4c1d95" roughness={0.1} transmission={0.9} thickness={0.5} />
        </RoundedBox>
      </Float>
      <Float speed={1.5} rotationIntensity={2} floatIntensity={1.5}>
        <RoundedBox args={[0.8, 0.8, 0.8]} radius={0.4} position={isMobile ? [1.5, -2, -3] : [3, -2, -1]}>
           <meshPhysicalMaterial color="#3b0764" roughness={0} transmission={1} thickness={1} />
        </RoundedBox>
      </Float>
    </>
  );
};

const ResponsiveScene = () => {
  const { viewport } = useThree();
  const isMobile = viewport.width < 5;
  
  const giraffePos = isMobile ? [0, -1.0, -2] : [1.5, -0.5, 0];
  const giraffeScale = isMobile ? 0.6 : 0.9;
  
  return (
    <>
      <StylizedGiraffe position={giraffePos} scale={giraffeScale} />
      <AbstractShapes isMobile={isMobile} />
      <Environment preset="city" />
    </>
  );
};

export const HeroBackground = () => {
  return (
    <div className="absolute inset-0 z-0 bg-transparent overflow-hidden">
      {/* Background radial gradient */}
      <div className="absolute top-1/2 left-[60%] -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand/20 rounded-full blur-[120px] opacity-60 pointer-events-none" />
      
      <Canvas shadows>
        <PerspectiveCamera makeDefault position={[0, 0, 9]} fov={45} />
        <fog attach="fog" args={["#030014", 5, 18]} />
        
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={1.5} color="#c4b5fd" castShadow />
        <spotLight position={[-5, 5, 5]} angle={0.3} penumbra={1} intensity={2} color="#8B5CF6" castShadow />
        
        <ResponsiveScene />
      </Canvas>
    </div>
  );
};
