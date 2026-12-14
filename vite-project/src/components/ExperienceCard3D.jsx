import React, { useState, useRef, useEffect } from 'react';
import * as THREE from 'three';
import { Canvas, extend, useThree, useFrame } from '@react-three/fiber';
import { useGLTF, useTexture } from '@react-three/drei';
import { BallCollider, CuboidCollider, Physics, RigidBody, useRopeJoint, useSphericalJoint } from '@react-three/rapier';
import { MeshLineGeometry, MeshLineMaterial } from 'meshline';

extend({ MeshLineGeometry, MeshLineMaterial });

// Reuse the Band logic from Raw.jsx — cards draggable from anywhere in container
function Band({ dragged, dragPos, getCard }) {
  const band = useRef(), fixed = useRef(), j1 = useRef(), j2 = useRef(), j3 = useRef(), card = useRef();
  const vec = new THREE.Vector3(), ang = new THREE.Vector3(), rot = new THREE.Vector3(), dir = new THREE.Vector3();
  const segmentProps = { type: 'dynamic', canSleep: true, colliders: false, angularDamping: 2, linearDamping: 2 };
  const { nodes, materials } = useGLTF('/untitled.glb');
  const texture = useTexture('/SHUBHAMKUMAR.png');
  const { width, height } = useThree((state) => state.size);
  const [curve] = useState(() => new THREE.CatmullRomCurve3([new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()]));

  // Keep ref in sync
  useEffect(() => { if (card.current) getCard.current = card.current; }, [getCard]);

  useRopeJoint(fixed, j1, [[0, 0, 0], [0, 0, 0], 0.5]);
  useRopeJoint(j1, j2, [[0, 0, 0], [0, 0, 0], 0.5]);
  useRopeJoint(j2, j3, [[0, 0, 0], [0, 0, 0], 0.5]);
  useSphericalJoint(j3, card, [[0, 0, 0], [0, 1.45, 0]]);

  useFrame((state, delta) => {
    const { camera } = state;
    if (dragged && dragPos) {
      // dragPos is in pixels relative to the canvas container
      vec.set((dragPos.x / width) * 2 - 1, -(dragPos.y / height) * 2 + 1, 0.5).unproject(camera);
      dir.copy(vec).sub(camera.position).normalize();
      vec.add(dir.multiplyScalar(camera.position.length()));
      card.current?.setNextKinematicTranslation({ x: vec.x, y: vec.y, z: vec.z });
      [j1, j2, j3, fixed].forEach((ref) => ref.current?.wakeUp());
    }
    if (fixed.current) {
      [j1, j2].forEach((ref) => {
        if (!ref.current.lerped) ref.current.lerped = new THREE.Vector3().copy(ref.current.translation());
        const clampedDistance = Math.max(0.1, Math.min(1, ref.current.lerped.distanceTo(ref.current.translation())));
        ref.current.lerped.lerp(ref.current.translation(), delta * (10 + clampedDistance * 40));
      });
      curve.points[0].copy(j3.current.translation());
      curve.points[1].copy(j2.current.lerped);
      curve.points[2].copy(j1.current.lerped);
      curve.points[3].copy(fixed.current.translation());
      band.current.geometry.setPoints(curve.getPoints(32));
      ang.copy(card.current.angvel());
      rot.copy(card.current.rotation());
      card.current.setAngvel({ x: ang.x, y: ang.y - rot.y * 0.25, z: ang.z });
    }
  });

  curve.curveType = 'chordal';
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;

  return (
    <>
      <group position={[0, -2, 0]}>
        <RigidBody ref={fixed} {...segmentProps} type="fixed" />
        <RigidBody position={[0.5, 0, 0]} ref={j1} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[1, 0, 0]} ref={j2} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[1.5, 0, 0]} ref={j3} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[2, 0, 0]} ref={card} {...segmentProps} type={dragged ? 'kinematicPosition' : 'dynamic'}
        linearDamping={6}
        angularDamping={6}
        friction={0.5}>
          <CuboidCollider args={[0.65, 0.9, 0.01]} restitution={0} />
          <group
            scale={1.8}
            position={[0, -1.2, -0.05]}
          >
            <mesh geometry={nodes.card.geometry}>
              <meshPhysicalMaterial map={materials.base.map} map-anisotropy={16} clearcoat={1} clearcoatRoughness={0.15} roughness={0.3} metalness={0.5} />
            </mesh>
            <mesh geometry={nodes.clip.geometry} material={materials.metal} material-roughness={0.3} />
            <mesh geometry={nodes.clamp.geometry} material={materials.metal} />
          </group>
        </RigidBody>
      </group>
      <mesh ref={band}>
        <meshLineGeometry />
        <meshLineMaterial color="white" depthTest={false} resolution={[width, height]} useMap map={texture} repeat={[-3, 1]} lineWidth={1} />
      </mesh>
    </>
  );
}

export default function ExperienceCard3D({ className = "h-full min-h-[500px] w-full" }) {
  const containerRef = useRef(null);
  const getCard = useRef(null);
  const [dragged, setDragged] = useState(false);
  const [dragPos, setDragPos] = useState(null); // {x,y} px relative to container
  const pointerIdRef = useRef(null);

  const updatePos = (clientX, clientY) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setDragPos({ x: clientX - rect.left, y: clientY - rect.top });
  };

  const onPointerDown = (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    pointerIdRef.current = e.pointerId;
    containerRef.current?.setPointerCapture(e.pointerId);
    setDragged(true);
    updatePos(e.clientX, e.clientY);
  };

  const onPointerMove = (e) => {
    if (!dragged) return;
    updatePos(e.clientX, e.clientY);
  };

  const endDrag = (e) => {
    setDragged(false);
    setDragPos(null);
    try { containerRef.current?.releasePointerCapture(e.pointerId); } catch {}
  };

  return (
    <div
      ref={containerRef}
      className={`cursor-grab active:cursor-grabbing select-none ${className}`}
      style={{ touchAction: 'none' }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
    >
        <Canvas camera={{ position: [0, 0, 13], fov: 25 }}
            shadows
            dpr={[1, 2]}
            onCreated={({ gl }) => {
            gl.toneMapping = THREE.ACESFilmicToneMapping;
            gl.outputEncoding = THREE.sRGBEncoding;
            }}
        >
            <ambientLight intensity={Math.PI} />
            <Physics interpolate gravity={[0, -40, 0]} timeStep={1 / 60}>
            <Band dragged={dragged} dragPos={dragPos} getCard={getCard} />
            </Physics>
        </Canvas>
    </div>
  );
}
