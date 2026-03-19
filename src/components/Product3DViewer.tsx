'use client';

import { useState, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows, Float } from '@react-three/drei';

type MaterialType = 'walnut' | 'oak' | 'matte';

const MATERIAL_COLORS = {
  walnut: '#3d2b1f',
  oak: '#d2b48c',
  matte: '#1a1a1a',
};

function StylizedTable({ materialType }: { materialType: MaterialType }) {
  const color = MATERIAL_COLORS[materialType];

  return (
    <group position={[0, -1, 0]}>
      {/* Table Top */}
      <mesh position={[0, 1.9, 0]} castShadow>
        <boxGeometry args={[4, 0.2, 2.5]} />
        <meshStandardMaterial color={color} roughness={0.7} metalness={0.1} />
      </mesh>
      
      {/* Legs */}
      <mesh position={[-1.8, 0.95, -1.05]} castShadow>
        <cylinderGeometry args={[0.08, 0.05, 1.9, 16]} />
        <meshStandardMaterial color="#222" roughness={0.4} metalness={0.8} />
      </mesh>
      <mesh position={[1.8, 0.95, -1.05]} castShadow>
        <cylinderGeometry args={[0.08, 0.05, 1.9, 16]} />
        <meshStandardMaterial color="#222" roughness={0.4} metalness={0.8} />
      </mesh>
      <mesh position={[-1.8, 0.95, 1.05]} castShadow>
        <cylinderGeometry args={[0.08, 0.05, 1.9, 16]} />
        <meshStandardMaterial color="#222" roughness={0.4} metalness={0.8} />
      </mesh>
      <mesh position={[1.8, 0.95, 1.05]} castShadow>
        <cylinderGeometry args={[0.08, 0.05, 1.9, 16]} />
        <meshStandardMaterial color="#222" roughness={0.4} metalness={0.8} />
      </mesh>
      
      {/* Structural Support under table */}
      <mesh position={[0, 1.75, 0]} castShadow>
        <boxGeometry args={[3.2, 0.1, 1.8]} />
        <meshStandardMaterial color="#111" roughness={0.5} metalness={0.5} />
      </mesh>
    </group>
  );
}

export default function Product3DViewer() {
  const [activeMaterial, setActiveMaterial] = useState<MaterialType>('walnut');

  return (
    <section className="py-24 bg-matte-900 border-t border-white/5 relative overflow-hidden" id="interactive-3d">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] max-w-3xl max-h-3xl bg-wood-500/10 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          
          {/* Text Content & Controls */}
          <div className="w-full md:w-1/3">
            <span className="text-gold-400 font-medium tracking-widest uppercase text-sm mb-4 block">
              Interactive Design
            </span>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-white mb-6">
              Examine the Craft.
            </h2>
            <p className="text-white/50 text-lg mb-10">
              Interact with our signature &quot;Shreem Executive Desk&quot;. Rotate, zoom, and explore different material configurations in real-time.
            </p>

            <div className="space-y-4">
              <h4 className="text-white uppercase tracking-widest text-xs font-semibold mb-4 border-b border-white/10 pb-2">Surface Material</h4>
              
              <button
                onClick={() => setActiveMaterial('walnut')}
                className={`w-full flex items-center gap-4 p-4 border rounded-xl transition-all ${
                  activeMaterial === 'walnut' 
                  ? 'border-wood-400 bg-wood-400/10' 
                  : 'border-white/10 hover:border-white/20 hover:bg-white/5'
                }`}
              >
                <div className="w-6 h-6 rounded-full bg-[#3d2b1f] shadow-inner" />
                <span className={`font-medium ${activeMaterial === 'walnut' ? 'text-white' : 'text-white/60'}`}>American Walnut</span>
              </button>
              
              <button
                onClick={() => setActiveMaterial('oak')}
                className={`w-full flex items-center gap-4 p-4 border rounded-xl transition-all ${
                  activeMaterial === 'oak' 
                  ? 'border-wood-400 bg-wood-400/10' 
                  : 'border-white/10 hover:border-white/20 hover:bg-white/5'
                }`}
              >
                <div className="w-6 h-6 rounded-full bg-[#d2b48c] shadow-inner" />
                <span className={`font-medium ${activeMaterial === 'oak' ? 'text-white' : 'text-white/60'}`}>White Oak</span>
              </button>

              <button
                onClick={() => setActiveMaterial('matte')}
                className={`w-full flex items-center gap-4 p-4 border rounded-xl transition-all ${
                  activeMaterial === 'matte' 
                  ? 'border-wood-400 bg-wood-400/10' 
                  : 'border-white/10 hover:border-white/20 hover:bg-white/5'
                }`}
              >
                <div className="w-6 h-6 rounded-full bg-[#1a1a1a] shadow-inner" />
                <span className={`font-medium ${activeMaterial === 'matte' ? 'text-white' : 'text-white/60'}`}>Matte Black</span>
              </button>
            </div>
            
            <p className="text-white/30 text-sm mt-8 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-gold-500 animate-pulse" />
              Base structure features blackened steel
            </p>
          </div>

          {/* 3D Canvas */}
          <div className="w-full md:w-2/3 h-[500px] md:h-[600px] bg-matte-800/30 rounded-3xl border border-white/10 relative overflow-hidden cursor-move shadow-2xl">
            <div className="absolute top-6 left-6 z-10 pointer-events-none">
              <span className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 text-white/70 text-sm flex items-center gap-2">
                Drag to rotate, scroll to zoom
              </span>
            </div>
            
            <Canvas camera={{ position: [5, 3, 5], fov: 45 }}>
              <ambientLight intensity={0.5} />
              <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
              
              <Suspense fallback={null}>
                <Environment preset="city" />
                <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
                  <StylizedTable materialType={activeMaterial} />
                </Float>
                <ContactShadows position={[0, -1.5, 0]} opacity={0.4} scale={10} blur={2} far={4} />
              </Suspense>
              
              <OrbitControls 
                enablePan={false} 
                minPolarAngle={Math.PI / 6} 
                maxPolarAngle={Math.PI / 2} 
                minDistance={3}
                maxDistance={10}
              />
            </Canvas>
          </div>
          
        </div>
      </div>
    </section>
  );
}
