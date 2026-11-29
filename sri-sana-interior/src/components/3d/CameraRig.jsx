import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

export default function CameraRig({ targetPosition, targetLookAt, controlsRef }) {
  const { camera } = useThree();

  const desiredPos = useRef(new THREE.Vector3(...targetPosition));
  const desiredLook = useRef(new THREE.Vector3(...targetLookAt));
  const isTransitioning = useRef(true);

  useEffect(() => {
    desiredPos.current.set(...targetPosition);
    desiredLook.current.set(...targetLookAt);
    isTransitioning.current = true;
  }, [targetPosition, targetLookAt]);

  useFrame((state, delta) => {
    if (!isTransitioning.current) return;

    // Smooth lerp camera position
    const step = Math.min(delta * 2.5, 1);
    camera.position.lerp(desiredPos.current, step);

    if (controlsRef && controlsRef.current) {
      controlsRef.current.target.lerp(desiredLook.current, step);
      controlsRef.current.update();
    }

    // Stop lerp once close enough to give user 100% control
    if (camera.position.distanceTo(desiredPos.current) < 0.05) {
      isTransitioning.current = false;
    }
  });

  return null;
}
