"use client";

import { Suspense, useEffect, useRef, type MutableRefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useGLTF, useAnimations } from "@react-three/drei";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";

gsap.registerPlugin(ScrollTrigger);

type Waypoint = { x: number; y: number };

// Screen-space fractions (0 = left/top, 1 = right/bottom) the character
// travels between as the page scrolls: hero -> work -> studio -> footer.
const WAYPOINTS: Waypoint[] = [
  { x: 0.82, y: 1.55 },
  { x: 0.15, y: 1.68 },
  { x: 0.85, y: 1.8 },
  { x: 0.2, y: 1.93 },
  { x: 0.5, y: 2.05 },
];

type ScrollState = { segments: number[]; t: number };

function getVisibleSize(camera: THREE.PerspectiveCamera, z = 0) {
  const distance = camera.position.z - z;
  const vFov = (camera.fov * Math.PI) / 180;
  const height = 2 * Math.tan(vFov / 2) * distance;
  const width = height * camera.aspect;
  return { width, height };
}

function Character({
  scrollState,
}: {
  scrollState: MutableRefObject<ScrollState>;
}) {
  const group = useRef<THREE.Group>(null);
  const { scene, animations } = useGLTF("/models/character.glb");
  const { actions, mixer } = useAnimations(animations, group);
  const { camera } = useThree();
  const target = useRef(new THREE.Vector3());
  const facing = useRef(0);

  useEffect(() => {
    const action = actions["mixamo.com"];
    // Scrub the clip manually from scroll progress instead of looping it on
    // its own clock: play() activates it, then paused freezes auto-advance.
    action?.reset().play();
    if (action) action.paused = true;
    return () => {
      if (action) action.paused = false;
      action?.fadeOut(0.3);
    };
  }, [actions]);

  useFrame(() => {
    if (!group.current) return;
    const { segments, t } = scrollState.current;

    const action = actions["mixamo.com"];
    if (action) {
      const duration = action.getClip().duration;
      action.time = THREE.MathUtils.clamp(t, 0, 1) * duration;
      mixer.update(0);
    }

    let segIndex = segments.length - 2;
    for (let i = 0; i < segments.length - 1; i++) {
      if (t >= segments[i] && t <= segments[i + 1]) {
        segIndex = i;
        break;
      }
    }

    const segStart = segments[segIndex];
    const segEnd = segments[segIndex + 1];
    const localT = segEnd > segStart ? (t - segStart) / (segEnd - segStart) : 0;

    const wpStart = WAYPOINTS[segIndex];
    const wpEnd = WAYPOINTS[segIndex + 1];
    const fx = THREE.MathUtils.lerp(wpStart.x, wpEnd.x, localT);
    const fy = THREE.MathUtils.lerp(wpStart.y, wpEnd.y, localT);

    const { width, height } = getVisibleSize(camera as THREE.PerspectiveCamera, 0);
    target.current.set((fx - 0.5) * width, (0.5 - fy) * height, 0);
    group.current.position.lerp(target.current, 0.12);

    const dx = wpEnd.x - wpStart.x;
    if (Math.abs(dx) > 0.001) {
      facing.current = (dx > 0 ? -Math.PI / 2 : Math.PI / 2) - Math.PI / 2;
    }
    group.current.rotation.y = THREE.MathUtils.lerp(
      group.current.rotation.y,
      facing.current,
      0.1
    );
  });

  return <primitive ref={group} object={scene} scale={3.6} />;
}

useGLTF.preload("/models/character.glb");

export default function ScrollCharacter() {
  const scrollState = useRef<ScrollState>({ segments: [0, 0.25, 0.5, 0.75, 1], t: 0 });

  useEffect(() => {
    const compute = () => {
      const work = document.getElementById("work");
      const studio = document.getElementById("about");
      const contact = document.getElementById("contact");
      if (!work || !studio || !contact) return;

      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) return;

      const b1 = Math.min(work.offsetTop / scrollable, 0.97);
      const b2 = Math.min(Math.max(studio.offsetTop / scrollable, b1 + 0.01), 0.98);
      const b3 = Math.min(Math.max(contact.offsetTop / scrollable, b2 + 0.01), 0.99);
      scrollState.current.segments = [0, b1, b2, b3, 1];
    };

    compute();

    const trigger = ScrollTrigger.create({
      trigger: document.body,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        scrollState.current.t = self.progress;
      },
    });

    window.addEventListener("resize", compute);
    ScrollTrigger.addEventListener("refresh", compute);

    return () => {
      trigger.kill();
      window.removeEventListener("resize", compute);
      ScrollTrigger.removeEventListener("refresh", compute);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-30 hidden md:block">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ alpha: true }}
        style={{ pointerEvents: "none" }}
      >
        <ambientLight intensity={0.9} />
        <directionalLight position={[3, 5, 4]} intensity={1.2} />
        <Suspense fallback={null}>
          <Character scrollState={scrollState} />
        </Suspense>
      </Canvas>
    </div>
  );
}
