import { useEffect, useRef, useState } from "react";
import { Sparkles } from "lucide-react";

export interface TreasureChest3DProps {
  isOpen: boolean;
  onRequestOpen?: () => void;
  onOpenComplete?: () => void;
  transparentBg?: boolean;
  className?: string;
}

export function TreasureChest3D({
  isOpen,
  onRequestOpen,
  onOpenComplete,
  transparentBg = false,
  className = "",
}: TreasureChest3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isOpenRef = useRef(isOpen);
  const openProgressRef = useRef(isOpen ? 1 : 0);
  const notifiedOpenRef = useRef(isOpen);
  const onOpenCompleteRef = useRef(onOpenComplete);
  const [webglError, setWebglError] = useState(false);

  onOpenCompleteRef.current = onOpenComplete;

  useEffect(() => {
    isOpenRef.current = isOpen;
    if (!isOpen) {
      notifiedOpenRef.current = false;
    }
  }, [isOpen]);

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
          renderer = new THREE.WebGLRenderer({
            antialias: true,
            alpha: transparentBg,
            powerPreference: "high-performance",
          });
        } catch {
          setWebglError(true);
          return;
        }

        const width = container.clientWidth || 560;
        const height = container.clientHeight || 360;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(width, height);
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.22;
        if (transparentBg) {
          renderer.setClearColor(0x000000, 0);
        }
        container.innerHTML = "";
        container.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        if (!transparentBg) {
          scene.background = new THREE.Color(0x0b0f19);
        }

        const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 30);
        camera.position.set(0, 1.75, transparentBg ? 4.8 : 3.45);
        camera.lookAt(0, 0.45, 0);

        // Premium lighting
        const ambient = new THREE.AmbientLight(0xdbeafe, 0.55);
        scene.add(ambient);

        const keyLight = new THREE.DirectionalLight(0xfff7ed, 1.9);
        keyLight.position.set(2.5, 4.2, 3.0);
        keyLight.castShadow = true;
        keyLight.shadow.mapSize.set(1024, 1024);
        scene.add(keyLight);

        const goldRim = new THREE.DirectionalLight(0xfbbf24, 1.35);
        goldRim.position.set(-2.8, 2.4, -2.5);
        scene.add(goldRim);

        const coolFill = new THREE.PointLight(0x60a5fa, 0.65, 8);
        coolFill.position.set(-2.2, 1.6, 2.2);
        scene.add(coolFill);

        // Ground pedestal (subtle in 3D mode)
        if (!transparentBg) {
          const floor = new THREE.Mesh(
            new THREE.CircleGeometry(2.3, 48),
            new THREE.MeshStandardMaterial({ color: 0x111726, roughness: 0.82, metalness: 0.2 }),
          );
          floor.rotation.x = -Math.PI / 2;
          floor.receiveShadow = true;
          scene.add(floor);

          const floorRing = new THREE.Mesh(
            new THREE.RingGeometry(1.18, 1.22, 64),
            new THREE.MeshBasicMaterial({
              color: 0xfbbf24,
              transparent: true,
              opacity: 0.35,
              side: THREE.DoubleSide,
            }),
          );
          floorRing.rotation.x = -Math.PI / 2;
          floorRing.position.y = 0.005;
          scene.add(floorRing);
        }

        // Materials
        const darkWood = new THREE.MeshStandardMaterial({
          color: 0x3b2314,
          roughness: 0.72,
          metalness: 0.08,
        });
        const darkerWood = new THREE.MeshStandardMaterial({
          color: 0x26150b,
          roughness: 0.82,
          metalness: 0.06,
        });
        const goldMetal = new THREE.MeshStandardMaterial({
          color: 0xfbbf24,
          roughness: 0.24,
          metalness: 0.88,
          emissive: 0x78350f,
          emissiveIntensity: 0.12,
        });
        const treasureGlowMat = new THREE.MeshStandardMaterial({
          color: 0xfde68a,
          emissive: 0xfbbf24,
          emissiveIntensity: 1.35,
          roughness: 0.2,
          metalness: 0.7,
        });

        // Root chest group for gentle float & user drag rotation
        const chestRoot = new THREE.Group();
        chestRoot.rotation.y = -0.35;
        scene.add(chestRoot);

        // Base box (outer + inner recess)
        const baseW = 1.44;
        const baseH = 0.62;
        const baseD = 0.92;

        const baseBody = new THREE.Mesh(new THREE.BoxGeometry(baseW, baseH, baseD), darkWood);
        baseBody.position.y = baseH / 2 + 0.04;
        baseBody.castShadow = true;
        baseBody.receiveShadow = true;
        chestRoot.add(baseBody);

        // Subtle plank grooves on front & back
        for (const py of [0.22, 0.44]) {
          const groove = new THREE.Mesh(new THREE.BoxGeometry(baseW + 0.006, 0.015, baseD + 0.006), darkerWood);
          groove.position.y = py;
          chestRoot.add(groove);
        }

        // Gold corner posts & bottom/top trim bands
        const bandPositionsX = [-baseW / 2 + 0.05, -0.26, 0.26, baseW / 2 - 0.05];
        for (const bx of bandPositionsX) {
          const vBand = new THREE.Mesh(new THREE.BoxGeometry(0.08, baseH + 0.02, baseD + 0.03), goldMetal);
          vBand.position.set(bx, baseH / 2 + 0.04, 0);
          vBand.castShadow = true;
          chestRoot.add(vBand);
        }
        const bottomTrim = new THREE.Mesh(new THREE.BoxGeometry(baseW + 0.04, 0.06, baseD + 0.04), goldMetal);
        bottomTrim.position.y = 0.06;
        chestRoot.add(bottomTrim);

        const rimTrim = new THREE.Mesh(new THREE.BoxGeometry(baseW + 0.05, 0.055, baseD + 0.05), goldMetal);
        rimTrim.position.y = baseH + 0.03;
        chestRoot.add(rimTrim);

        // Gold lock plate & clasp on front
        const lockPlate = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.26, 0.05), goldMetal);
        lockPlate.position.set(0, baseH - 0.04, baseD / 2 + 0.03);
        chestRoot.add(lockPlate);

        const keyhole = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.06, 12), darkerWood);
        keyhole.rotation.x = Math.PI / 2;
        keyhole.position.set(0, baseH - 0.04, baseD / 2 + 0.035);
        chestRoot.add(keyhole);

        // Glowing treasure bed inside top of base
        const treasureBed = new THREE.Mesh(new THREE.BoxGeometry(baseW - 0.14, 0.08, baseD - 0.14), treasureGlowMat);
        treasureBed.position.y = baseH + 0.02;
        chestRoot.add(treasureBed);

        // Gold coins & faceted crystal gems mound
        const treasureGroup = new THREE.Group();
        treasureGroup.position.y = baseH + 0.06;
        chestRoot.add(treasureGroup);

        const gemOffsets: Array<[number, number, number, number]> = [
          [-0.36, 0.04, 0.12, 0.11],
          [-0.14, 0.09, -0.08, 0.14],
          [0.08, 0.12, 0.06, 0.15],
          [0.32, 0.06, -0.1, 0.12],
          [0.0, 0.06, 0.22, 0.1],
          [-0.22, 0.05, -0.2, 0.1],
        ];
        for (const [gx, gy, gz, gr] of gemOffsets) {
          const gem = new THREE.Mesh(new THREE.OctahedronGeometry(gr, 0), treasureGlowMat);
          gem.position.set(gx, gy, gz);
          gem.rotation.set(gx * 2, gy * 3, gz);
          treasureGroup.add(gem);
        }

        // Internal golden glow light (brightens when lid opens)
        const treasureLight = new THREE.PointLight(0xfbbf24, 0.4, 4.5);
        treasureLight.position.set(0, baseH + 0.28, 0.05);
        chestRoot.add(treasureLight);

        // Hinged Lid Pivot at the rear top edge
        const lidPivot = new THREE.Group();
        lidPivot.position.set(0, baseH + 0.055, -baseD / 2);
        chestRoot.add(lidPivot);

        // Arched half-cylinder lid built cleanly around hinge
        const lidRadius = baseD / 2;
        const lidGeo = new THREE.CylinderGeometry(
          lidRadius,
          lidRadius,
          baseW,
          24,
          1,
          false,
          0,
          Math.PI,
        );
        lidGeo.rotateZ(Math.PI / 2);
        const lidMesh = new THREE.Mesh(lidGeo, darkWood);
        lidMesh.position.set(0, 0, baseD / 2);
        lidMesh.castShadow = true;
        lidPivot.add(lidMesh);

        // Gold arch bands on the lid
        const archGeo = new THREE.CylinderGeometry(
          lidRadius + 0.018,
          lidRadius + 0.018,
          0.085,
          24,
          1,
          false,
          0,
          Math.PI,
        );
        archGeo.rotateZ(Math.PI / 2);
        for (const bx of bandPositionsX) {
          const arch = new THREE.Mesh(archGeo, goldMetal);
          arch.position.set(bx, 0, baseD / 2);
          lidPivot.add(arch);
        }

        // Gold latch tongue hanging from front of lid
        const latch = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.14, 0.04), goldMetal);
        latch.position.set(0, -0.02, baseD + 0.02);
        lidPivot.add(latch);

        // Pointer drag to orbit horizontally
        let dragging = false;
        let lastPointerX = 0;
        let targetRotY = -0.35;

        const onPointerDown = (e: PointerEvent) => {
          dragging = true;
          lastPointerX = e.clientX;
        };
        const onPointerMove = (e: PointerEvent) => {
          if (!dragging) return;
          const dx = e.clientX - lastPointerX;
          lastPointerX = e.clientX;
          targetRotY += dx * 0.009;
        };
        const onPointerUp = () => {
          dragging = false;
        };

        renderer.domElement.addEventListener("pointerdown", onPointerDown);
        window.addEventListener("pointermove", onPointerMove);
        window.addEventListener("pointerup", onPointerUp);

        let lastTime = performance.now();
        const animate = (now: number) => {
          if (disposed) return;
          frameId = requestAnimationFrame(animate);
          const dt = Math.min((now - lastTime) / 1000, 0.08);
          lastTime = now;

          // Smooth open/close transition
          const targetOpen = isOpenRef.current ? 1 : 0;
          const speed = 2.4;
          if (openProgressRef.current < targetOpen) {
            openProgressRef.current = Math.min(1, openProgressRef.current + dt * speed);
          } else if (openProgressRef.current > targetOpen) {
            openProgressRef.current = Math.max(0, openProgressRef.current - dt * speed);
          }

          const eased = 1 - Math.pow(1 - openProgressRef.current, 3);
          lidPivot.rotation.x = -eased * 1.62;
          treasureLight.intensity = 0.45 + eased * 3.8;
          treasureGroup.position.y = baseH + 0.05 + eased * 0.07 + Math.sin(now * 0.003) * 0.015;

          if (!dragging) {
            targetRotY += dt * 0.18;
          }
          chestRoot.rotation.y += (targetRotY - chestRoot.rotation.y) * Math.min(1, dt * 8);

          if (openProgressRef.current >= 0.98 && isOpenRef.current && !notifiedOpenRef.current) {
            notifiedOpenRef.current = true;
            onOpenCompleteRef.current?.();
          }

          renderer.render(scene, camera);
        };
        frameId = requestAnimationFrame(animate);

        const resizeObserver = new ResizeObserver(() => {
          if (!container || disposed) return;
          const w = container.clientWidth || 560;
          const h = container.clientHeight || 360;
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        });
        resizeObserver.observe(container);

        cleanup = () => {
          cancelAnimationFrame(frameId);
          resizeObserver.disconnect();
          renderer.domElement.removeEventListener("pointerdown", onPointerDown);
          window.removeEventListener("pointermove", onPointerMove);
          window.removeEventListener("pointerup", onPointerUp);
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
        if (!disposed) setWebglError(true);
      });

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      cleanup?.();
    };
  }, [transparentBg]);

  return (
    <div className={`relative overflow-hidden rounded-2xl border border-explore/30 ${className}`}>
      <div
        ref={containerRef}
        className="h-full w-full min-h-[300px] cursor-grab active:cursor-grabbing"
        aria-label="صندوق كنز ثلاثي الأبعاد تفاعلي"
      />

      {webglError && (
        <div className="absolute inset-0 flex items-center justify-center bg-background/95 p-6 text-center text-sm text-muted-foreground">
          تعذّر تشغيل محرك العرض ثلاثي الأبعاد على هذا الجهاز.
        </div>
      )}

      <div className="pointer-events-none absolute top-3 right-3 rounded-full border border-explore/30 bg-background/80 px-3 py-1 text-xs text-explore backdrop-blur-sm">
        اسحب لتدوير الصندوق · 3D
      </div>

      {!isOpen && onRequestOpen && (
        <div className="absolute inset-x-0 bottom-4 flex justify-center">
          <button
            type="button"
            onClick={onRequestOpen}
            className="inline-flex items-center gap-2 rounded-xl bg-explore px-6 py-2.5 text-sm font-bold text-explore-foreground shadow-lg transition-transform hover:scale-[1.03] active:scale-[0.98]"
          >
            <Sparkles className="h-4 w-4" />
            افتح الصندوق واكشف اللغز
          </button>
        </div>
      )}
    </div>
  );
}