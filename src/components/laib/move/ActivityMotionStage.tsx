import { useEffect, useRef, useState } from "react";
import type { ActivityType } from "../../../data/activities";

export interface ActivityMotionStageProps {
  activity: ActivityType;
  paused: boolean;
  className?: string;
}

const PHASE_CYCLE_SECONDS: Record<ActivityType, number> = {
  "heel-raises": 2.8,
  "shoulder-relax": 3.4,
  "sit-to-stand": 5.2,
  "arm-stretch": 3.8,
};

function easeInOutSine(t: number): number {
  return -(Math.cos(Math.PI * t) - 1) / 2;
}

function smoothHoldWave(phase: number): number {
  // 0..0.15 hold low, 0.15..0.48 rise, 0.48..0.62 hold high, 0.62..0.95 lower, 0.95..1 hold low
  if (phase < 0.15) return 0;
  if (phase < 0.48) return easeInOutSine((phase - 0.15) / 0.33);
  if (phase < 0.62) return 1;
  if (phase < 0.95) return 1 - easeInOutSine((phase - 0.62) / 0.33);
  return 0;
}

export function ActivityMotionStage({ activity, paused, className = "" }: ActivityMotionStageProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pausedRef = useRef(paused);
  const activityRef = useRef<ActivityType>(activity);
  const elapsedRef = useRef(0);
  const [webglReady, setWebglReady] = useState(true);

  pausedRef.current = paused;

  useEffect(() => {
    activityRef.current = activity;
    elapsedRef.current = 0;
  }, [activity]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let disposed = false;
    let frameId = 0;
    let cleanup: (() => void) | undefined;

    void import("three")
      .then((THREE) => {
        if (disposed || !container) return;

        let renderer: InstanceType<typeof THREE.WebGLRenderer>;
        try {
          renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "high-performance" });
        } catch {
          setWebglReady(false);
          return;
        }

        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(container.clientWidth || 640, container.clientHeight || 360);
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.15;
        container.innerHTML = "";
        container.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0x0b0f19);
        scene.fog = new THREE.Fog(0x0b0f19, 5.5, 11);

        const width = container.clientWidth || 640;
        const height = container.clientHeight || 360;
        const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 30);
        // Consistent three-quarter side viewing angle
        camera.position.set(2.25, 1.48, 2.45);
        camera.lookAt(0, 0.88, 0.08);

        // Consistent 3-point studio lighting
        const ambient = new THREE.AmbientLight(0xcbd5e1, 0.55);
        scene.add(ambient);

        const keyLight = new THREE.DirectionalLight(0xf8fafc, 1.75);
        keyLight.position.set(2.8, 4.5, 3.2);
        keyLight.castShadow = true;
        keyLight.shadow.mapSize.set(1024, 1024);
        keyLight.shadow.camera.near = 0.5;
        keyLight.shadow.camera.far = 12;
        scene.add(keyLight);

        const rimLight = new THREE.DirectionalLight(0xc4f82a, 1.15);
        rimLight.position.set(-2.6, 2.8, -2.2);
        scene.add(rimLight);

        const fillLight = new THREE.PointLight(0x60a5fa, 0.6, 8);
        fillLight.position.set(-1.8, 1.5, 2.0);
        scene.add(fillLight);

        // Studio floor & subtle lime ring
        const floor = new THREE.Mesh(
          new THREE.CircleGeometry(2.8, 48),
          new THREE.MeshStandardMaterial({ color: 0x111726, roughness: 0.85, metalness: 0.15 }),
        );
        floor.rotation.x = -Math.PI / 2;
        floor.receiveShadow = true;
        scene.add(floor);

        const ring = new THREE.Mesh(
          new THREE.RingGeometry(1.12, 1.15, 64),
          new THREE.MeshBasicMaterial({ color: 0xc4f82a, transparent: true, opacity: 0.28, side: THREE.DoubleSide }),
        );
        ring.rotation.x = -Math.PI / 2;
        ring.position.y = 0.004;
        scene.add(ring);

        // Shared materials — consistent athletic character & chair
        const suitMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.55, metalness: 0.15 });
        const suitDarkMat = new THREE.MeshStandardMaterial({ color: 0x131b2b, roughness: 0.65, metalness: 0.18 });
        const skinMat = new THREE.MeshStandardMaterial({ color: 0xd9a882, roughness: 0.6, metalness: 0.04 });
        const limeMat = new THREE.MeshStandardMaterial({
          color: 0xc4f82a,
          emissive: 0xc4f82a,
          emissiveIntensity: 0.35,
          roughness: 0.35,
          metalness: 0.2,
        });
        const chairFrameMat = new THREE.MeshStandardMaterial({ color: 0x2a3449, roughness: 0.4, metalness: 0.65 });
        const chairPadMat = new THREE.MeshStandardMaterial({ color: 0x1a2235, roughness: 0.78, metalness: 0.08 });

        // Stable studio chair (z centered around -0.22)
        const chair = new THREE.Group();
        const seatY = 0.48;
        const seat = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.06, 0.48), chairPadMat);
        seat.position.set(0, seatY, -0.22);
        seat.castShadow = true;
        seat.receiveShadow = true;
        chair.add(seat);

        const backrest = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.44, 0.055), chairPadMat);
        backrest.position.set(0, seatY + 0.36, -0.44);
        backrest.castShadow = true;
        chair.add(backrest);

        const legOffsets: Array<[number, number]> = [
          [-0.22, -0.02],
          [0.22, -0.02],
          [-0.22, -0.42],
          [0.22, -0.42],
        ];
        for (const [lx, lz] of legOffsets) {
          const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, seatY, 12), chairFrameMat);
          leg.position.set(lx, seatY / 2, lz);
          leg.castShadow = true;
          chair.add(leg);
        }
        for (const bx of [-0.18, 0.18]) {
          const post = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.36, 10), chairFrameMat);
          post.position.set(bx, seatY + 0.18, -0.44);
          chair.add(post);
        }
        scene.add(chair);

        // Articulated Human Character Rig
        const character = new THREE.Group();
        scene.add(character);

        // Pelvis root
        const pelvis = new THREE.Group();
        character.add(pelvis);

        const pelvisMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.08, 10, 18), suitDarkMat);
        pelvisMesh.rotation.z = Math.PI / 2;
        pelvisMesh.scale.set(0.85, 1.05, 0.8);
        pelvisMesh.castShadow = true;
        pelvis.add(pelvisMesh);

        // Torso group pivoted at waist
        const torso = new THREE.Group();
        torso.position.set(0, 0.06, 0);
        pelvis.add(torso);

        const chest = new THREE.Mesh(new THREE.CapsuleGeometry(0.155, 0.28, 12, 20), suitMat);
        chest.position.set(0, 0.25, 0);
        chest.scale.set(1.12, 1, 0.72);
        chest.castShadow = true;
        torso.add(chest);

        // Lime-green athletic chest stripe
        const chestStripe = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.022, 0.235), limeMat);
        chestStripe.position.set(0, 0.34, 0);
        torso.add(chestStripe);

        // Neck & Head (kept neutral during shoulder shrugs)
        const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 0.11, 14), skinMat);
        neck.position.set(0, 0.51, 0.01);
        torso.add(neck);

        const headGroup = new THREE.Group();
        headGroup.position.set(0, 0.64, 0.02);
        torso.add(headGroup);

        const head = new THREE.Mesh(new THREE.SphereGeometry(0.125, 22, 20), skinMat);
        head.scale.set(0.92, 1.08, 0.98);
        head.castShadow = true;
        headGroup.add(head);

        const hairCap = new THREE.Mesh(
          new THREE.SphereGeometry(0.129, 22, 16, 0, Math.PI * 2, 0, Math.PI * 0.58),
          suitDarkMat,
        );
        hairCap.scale.set(0.93, 1.09, 1.0);
        hairCap.position.set(0, 0.01, -0.01);
        headGroup.add(hairCap);

        const headband = new THREE.Mesh(new THREE.TorusGeometry(0.122, 0.011, 10, 28), limeMat);
        headband.rotation.x = Math.PI / 2 - 0.18;
        headband.position.set(0, 0.035, 0.005);
        headGroup.add(headband);

        // Helper to build articulated arm
        function buildArm(side: -1 | 1) {
          const shoulderRig = new THREE.Group();
          shoulderRig.position.set(side * 0.22, 0.43, 0);
          torso.add(shoulderRig);

          const shoulderCap = new THREE.Mesh(new THREE.SphereGeometry(0.068, 16, 14), suitMat);
          shoulderCap.castShadow = true;
          shoulderRig.add(shoulderCap);

          const shoulderAccent = new THREE.Mesh(new THREE.TorusGeometry(0.062, 0.009, 8, 20), limeMat);
          shoulderAccent.rotation.y = Math.PI / 2;
          shoulderRig.add(shoulderAccent);

          const upperArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.048, 0.22, 10, 14), suitMat);
          upperArm.position.set(0, -0.15, 0);
          upperArm.castShadow = true;
          shoulderRig.add(upperArm);

          const elbowRig = new THREE.Group();
          elbowRig.position.set(0, -0.29, 0);
          shoulderRig.add(elbowRig);

          const forearm = new THREE.Mesh(new THREE.CapsuleGeometry(0.04, 0.21, 10, 14), skinMat);
          forearm.position.set(0, -0.13, 0);
          forearm.castShadow = true;
          elbowRig.add(forearm);

          const wristBand = new THREE.Mesh(new THREE.CylinderGeometry(0.043, 0.043, 0.035, 14), limeMat);
          wristBand.position.set(0, -0.22, 0);
          elbowRig.add(wristBand);

          const hand = new THREE.Mesh(new THREE.SphereGeometry(0.042, 12, 12), skinMat);
          hand.scale.set(0.8, 1.15, 0.55);
          hand.position.set(0, -0.27, 0.01);
          elbowRig.add(hand);

          return { shoulderRig, elbowRig };
        }

        const leftArm = buildArm(-1);
        const rightArm = buildArm(1);

        // Helper to build articulated leg with forefoot pivot
        const THIGH_LEN = 0.42;
        const SHIN_LEN = 0.42;

        function buildLeg(side: -1 | 1) {
          const hipRig = new THREE.Group();
          hipRig.position.set(side * 0.115, -0.02, 0);
          pelvis.add(hipRig);

          const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.072, 0.3, 10, 16), suitDarkMat);
          thigh.position.set(0, -THIGH_LEN / 2, 0);
          thigh.castShadow = true;
          hipRig.add(thigh);

          const kneeRig = new THREE.Group();
          kneeRig.position.set(0, -THIGH_LEN, 0);
          hipRig.add(kneeRig);

          const kneeJoint = new THREE.Mesh(new THREE.SphereGeometry(0.06, 14, 12), suitDarkMat);
          kneeRig.add(kneeJoint);

          const shin = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.31, 10, 16), suitDarkMat);
          shin.position.set(0, -SHIN_LEN / 2, 0);
          shin.castShadow = true;
          kneeRig.add(shin);

          const ankleRig = new THREE.Group();
          ankleRig.position.set(0, -SHIN_LEN, 0);
          kneeRig.add(ankleRig);

          const shoeUpper = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.075, 0.24), suitMat);
          shoeUpper.position.set(0, -0.025, 0.065);
          shoeUpper.castShadow = true;
          ankleRig.add(shoeUpper);

          const shoeSole = new THREE.Mesh(new THREE.BoxGeometry(0.116, 0.022, 0.25), limeMat);
          shoeSole.position.set(0, -0.065, 0.065);
          ankleRig.add(shoeSole);

          return { hipRig, kneeRig, ankleRig };
        }

        const leftLeg = buildLeg(-1);
        const rightLeg = buildLeg(1);

        // Subtle motion focus indicator halo (moves to target body zone)
        const focusRing = new THREE.Mesh(
          new THREE.TorusGeometry(0.24, 0.008, 10, 40),
          new THREE.MeshBasicMaterial({ color: 0xc4f82a, transparent: true, opacity: 0.55 }),
        );
        focusRing.rotation.x = Math.PI / 2;
        scene.add(focusRing);

        // Exact 2-bone leg pose helper keeping feet grounded
        function setSeatedPose(heelLift: number) {
          // Seated pelvis on chair
          const basePelvisY = 0.56;
          pelvis.position.set(0, basePelvisY, -0.2);
          torso.rotation.set(0.04, 0, 0);
          headGroup.rotation.set(0, 0, 0);

          // Slight knee rise when heels lift
          const kneeRiseRad = heelLift * 0.14;
          const thighAngle = -Math.PI / 2 - 0.05 - kneeRiseRad;
          const kneeBend = Math.PI / 2 + 0.08 + kneeRiseRad * 1.1;
          const anklePitch = heelLift * 0.42;

          for (const leg of [leftLeg, rightLeg]) {
            leg.hipRig.rotation.set(thighAngle, 0, 0);
            leg.kneeRig.rotation.set(kneeBend, 0, 0);
            leg.ankleRig.rotation.set(anklePitch, 0, 0);
          }

          // Neutral resting arms on lap
          leftArm.shoulderRig.position.set(-0.22, 0.43, 0);
          rightArm.shoulderRig.position.set(0.22, 0.43, 0);
          leftArm.shoulderRig.rotation.set(-0.22, 0, 0.08);
          rightArm.shoulderRig.rotation.set(-0.22, 0, -0.08);
          leftArm.elbowRig.rotation.set(-1.15, 0, 0);
          rightArm.elbowRig.rotation.set(-1.15, 0, 0);
        }

        function updatePose(act: ActivityType, phase: number) {
          const wave = smoothHoldWave(phase);
          const breathe = Math.sin(phase * Math.PI * 2) * 0.008;

          if (act === "heel-raises") {
            setSeatedPose(wave);
            torso.position.y = 0.06 + breathe;
            focusRing.position.set(0, 0.07 + wave * 0.04, 0.24);
            focusRing.scale.setScalar(1 + wave * 0.12);
          } else if (act === "shoulder-relax") {
            setSeatedPose(0);
            const shrugY = wave * 0.085;
            leftArm.shoulderRig.position.set(-0.215 + wave * 0.015, 0.43 + shrugY, 0);
            rightArm.shoulderRig.position.set(0.215 - wave * 0.015, 0.43 + shrugY, 0);
            leftArm.shoulderRig.rotation.set(-0.18, 0, 0.12 - wave * 0.06);
            rightArm.shoulderRig.rotation.set(-0.18, 0, -0.12 + wave * 0.06);
            leftArm.elbowRig.rotation.set(-1.05, 0, 0);
            rightArm.elbowRig.rotation.set(-1.05, 0, 0);
            // Keep head/neck completely neutral
            headGroup.rotation.set(0, 0, 0);
            focusRing.position.set(0, 1.03 + shrugY, -0.18);
            focusRing.scale.setScalar(1.35 + wave * 0.12);
          } else if (act === "sit-to-stand") {
            const stand = wave; // 0 seated -> 1 standing
            const lean = Math.sin(stand * Math.PI) * 0.34;
            const pelvisY = 0.56 + stand * 0.38;
            const pelvisZ = -0.2 + stand * 0.36;
            pelvis.position.set(0, pelvisY, pelvisZ);
            torso.rotation.set(0.04 + lean, 0, 0);
            headGroup.rotation.set(-lean * 0.55, 0, 0);

            const thighAngle = (-Math.PI / 2 - 0.05) * (1 - stand) - lean * 0.25;
            const kneeBend = (Math.PI / 2 + 0.08) * (1 - stand) + lean * 0.2;
            const ankleAngle = -lean * 0.15;

            for (const leg of [leftLeg, rightLeg]) {
              leg.hipRig.rotation.set(thighAngle, 0, 0);
              leg.kneeRig.rotation.set(kneeBend, 0, 0);
              leg.ankleRig.rotation.set(ankleAngle, 0, 0);
            }

            // Arms counterbalance slightly forward mid-rise, then relax at sides
            const armForward = -0.22 * (1 - stand) - Math.sin(stand * Math.PI) * 0.45;
            const elbowFlex = -1.15 * (1 - stand) - 0.18 * stand;
            leftArm.shoulderRig.position.set(-0.22, 0.43, 0);
            rightArm.shoulderRig.position.set(0.22, 0.43, 0);
            leftArm.shoulderRig.rotation.set(armForward, 0, 0.08);
            rightArm.shoulderRig.rotation.set(armForward, 0, -0.08);
            leftArm.elbowRig.rotation.set(elbowFlex, 0, 0);
            rightArm.elbowRig.rotation.set(elbowFlex, 0, 0);

            focusRing.position.set(0, pelvisY - 0.02, pelvisZ);
            focusRing.scale.setScalar(1.2 + Math.sin(stand * Math.PI) * 0.18);
          } else {
            // arm-stretch: gentle forward extension of both arms while seated
            setSeatedPose(0);
            const reach = wave;
            const shoulderFlex = -0.22 - reach * 1.28; // lifts smoothly to horizontal forward
            const elbowFlex = -1.15 * (1 - reach) - 0.14 * reach; // soft natural elbow, never locked
            const protractZ = reach * 0.05;

            torso.rotation.set(0.04 + reach * 0.06, 0, 0);
            leftArm.shoulderRig.position.set(-0.22, 0.43, protractZ);
            rightArm.shoulderRig.position.set(0.22, 0.43, protractZ);
            leftArm.shoulderRig.rotation.set(shoulderFlex, -reach * 0.08, 0.08 * (1 - reach));
            rightArm.shoulderRig.rotation.set(shoulderFlex, reach * 0.08, -0.08 * (1 - reach));
            leftArm.elbowRig.rotation.set(elbowFlex, 0, 0);
            rightArm.elbowRig.rotation.set(elbowFlex, 0, 0);

            focusRing.position.set(0, 0.96, 0.08 + reach * 0.32);
            focusRing.scale.setScalar(1.15 + reach * 0.18);
          }
        }

        updatePose(activityRef.current, 0);

        let lastTime = performance.now();
        const renderLoop = (now: number) => {
          if (disposed) return;
          frameId = requestAnimationFrame(renderLoop);
          const dt = Math.min((now - lastTime) / 1000, 0.1);
          lastTime = now;

          if (!pausedRef.current) {
            elapsedRef.current += dt;
          }

          const act = activityRef.current;
          const cycle = PHASE_CYCLE_SECONDS[act];
          const phase = (elapsedRef.current % cycle) / cycle;
          updatePose(act, phase);
          renderer.render(scene, camera);
        };

        frameId = requestAnimationFrame(renderLoop);

        const handleResize = () => {
          if (!container || disposed) return;
          const w = container.clientWidth || 640;
          const h = container.clientHeight || 360;
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        };
        const resizeObserver = new ResizeObserver(handleResize);
        resizeObserver.observe(container);

        cleanup = () => {
          cancelAnimationFrame(frameId);
          resizeObserver.disconnect();
          scene.traverse((obj) => {
            if ("geometry" in obj && obj.geometry) {
              (obj.geometry as { dispose?: () => void }).dispose?.();
            }
            if ("material" in obj && obj.material) {
              const mat = obj.material as { dispose?: () => void } | Array<{ dispose?: () => void }>;
              if (Array.isArray(mat)) mat.forEach((m) => m.dispose?.());
              else mat.dispose?.();
            }
          });
          renderer.dispose();
          if (renderer.domElement.parentNode === container) {
            container.removeChild(renderer.domElement);
          }
        };
      })
      .catch(() => {
        if (!disposed) setWebglReady(false);
      });

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      cleanup?.();
    };
  }, []);

  return (
    <div className={`relative overflow-hidden rounded-2xl border border-border bg-background ${className}`}>
      <div ref={containerRef} className="h-full w-full min-h-[280px]" aria-label="عرض حركي إرشادي" />
      {!webglReady && (
        <div className="absolute inset-0 flex items-center justify-center bg-background/95 p-6 text-center text-sm text-muted-foreground">
          تعذّر تشغيل العرض ثلاثي الأبعاد على هذا المتصفح.
        </div>
      )}
      <div className="pointer-events-none absolute top-3 right-3 flex items-center gap-2 rounded-full border border-border bg-background/75 px-3 py-1 text-xs backdrop-blur-sm">
        <span
          className={`h-2 w-2 rounded-full ${paused ? "bg-muted-foreground" : "bg-move animate-pulse"}`}
        />
        <span className="text-foreground/90">{paused ? "متوقف مؤقتًا" : "عرض تلقائي مستمر"}</span>
      </div>
    </div>
  );
}