import React, { useEffect, useState, Suspense } from 'react';
import { useGLTF } from '@react-three/drei';
import ApartmentProceduralScene from './ApartmentProceduralScene';

// Pre-define model path to test
const MODEL_URL = '/models/luxury-apartment.glb';

function LoadedGLB({ url }) {
  const gltf = useGLTF(url);
  return (
    <primitive
      object={gltf.scene}
      scale={1}
      position={[0, 0, 0]}
      receiveShadow
      castShadow
    />
  );
}

export default function GLBModelLoader({ lightingMode, onModelStatusChange }) {
  const [modelExists, setModelExists] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    let isMounted = true;
    // Check if the GLB file actually exists in public/models
    fetch(MODEL_URL, { method: 'HEAD' })
      .then(res => {
        if (!isMounted) return;
        if (res.ok && res.headers.get('content-type')?.includes('octet-stream') || res.status === 200) {
          setModelExists(true);
          if (onModelStatusChange) onModelStatusChange('loaded_glb');
        } else {
          setModelExists(false);
          if (onModelStatusChange) onModelStatusChange('procedural_fallback');
        }
      })
      .catch(() => {
        if (!isMounted) return;
        setModelExists(false);
        if (onModelStatusChange) onModelStatusChange('procedural_fallback');
      })
      .finally(() => {
        if (isMounted) setChecking(false);
      });

    return () => { isMounted = false; };
  }, [onModelStatusChange]);

  if (checking) {
    return null;
  }

  if (modelExists) {
    return (
      <Suspense fallback={<ApartmentProceduralScene lightingMode={lightingMode} />}>
        <LoadedGLB url={MODEL_URL} />
      </Suspense>
    );
  }

  // Fallback to high-detail 8-room procedural luxury architecture
  return <ApartmentProceduralScene lightingMode={lightingMode} />;
}
