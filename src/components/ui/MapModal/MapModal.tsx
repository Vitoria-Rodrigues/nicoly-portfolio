import React, { useRef, useEffect, Suspense, type ComponentRef } from "react";
import { Canvas, useThree, type ThreeEvent } from "@react-three/fiber";
import { useTexture, MapControls } from "@react-three/drei";
import * as THREE from "three";
import classes from "./MapModal.module.css";

type MapControlsInstance = ComponentRef<typeof MapControls>;

interface MapSceneProps {
  imageUrl: string;
  controlsRef: React.RefObject<MapControlsInstance | null>;
}

interface ImageDimensionSource {
  width: number;
  height: number;
}

const MapScene: React.FC<MapSceneProps> = ({ imageUrl, controlsRef }) => {
  const texture = useTexture(imageUrl, (loadedTexture) => {
    const singleTexture = Array.isArray(loadedTexture) ? loadedTexture[0] : loadedTexture;
    if (singleTexture instanceof THREE.Texture) {
      singleTexture.colorSpace = THREE.SRGBColorSpace;
      singleTexture.anisotropy = 16;
      singleTexture.minFilter = THREE.LinearMipmapLinearFilter;
      singleTexture.magFilter = THREE.LinearFilter;
      singleTexture.needsUpdate = true;
    }
  });
  const { camera } = useThree();

  const imageSource = texture.image as ImageDimensionSource | undefined;
  const aspect =
    imageSource && imageSource.width && imageSource.height
      ? imageSource.width / imageSource.height
      : 16 / 9;

  const planeHeight = 5;
  const planeWidth = planeHeight * aspect;

  const handleMapClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    if (event.delta > 5) return;

    if (controlsRef.current) {
      controlsRef.current.target.set(event.point.x, event.point.y, 0);
      const targetZ = camera.position.z > 2.5 ? 2.2 : camera.position.z;
      camera.position.set(event.point.x, event.point.y, targetZ);
      controlsRef.current.update();
    }
  };

  return (
    <>
      <MapControls
        ref={controlsRef}
        enableRotate={false}
        enableDamping={true}
        screenSpacePanning={true}
        minDistance={1}
        maxDistance={12}
      />
      <mesh onClick={handleMapClick}>
        <planeGeometry args={[planeWidth, planeHeight]} />
        <meshBasicMaterial map={texture} />
      </mesh>
    </>
  );
};

export interface MapModalProps {
  isOpen: boolean;
  imageUrl: string;
  title?: string;
  onClose: () => void;
}

export const MapModal: React.FC<MapModalProps> = ({
  isOpen,
  imageUrl,
  title,
  onClose,
}) => {
  const controlsRef = useRef<MapControlsInstance | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleZoomIn = () => {
    if (!controlsRef.current) return;
    const camera = controlsRef.current.object;
    camera.position.z = Math.max(1, camera.position.z - 1.2);
    controlsRef.current.update();
  };

  const handleZoomOut = () => {
    if (!controlsRef.current) return;
    const camera = controlsRef.current.object;
    camera.position.z = Math.min(12, camera.position.z + 1.2);
    controlsRef.current.update();
  };

  const handleReset = () => {
    if (!controlsRef.current) return;
    const camera = controlsRef.current.object;
    controlsRef.current.target.set(0, 0, 0);
    camera.position.set(0, 0, 6);
    controlsRef.current.update();
  };

  return (
    <div className={classes.fullscreen_overlay} role="dialog" aria-modal="true">
      <div className={classes.fullscreen_header}>
        <span className={classes.header_title}>{title || "Visualizacao do Mapa"}</span>
        <button onClick={onClose} className={classes.close_btn} aria-label="Fechar mapa">
          Fechar
        </button>
      </div>

      <div className={classes.canvas_wrapper}>
        <Canvas camera={{ position: [0, 0, 6], fov: 45 }} dpr={[1, 2]}>
          <Suspense fallback={null}>
            <MapScene imageUrl={imageUrl} controlsRef={controlsRef} />
          </Suspense>
        </Canvas>
      </div>

      <div className={classes.zoom_controls}>
        <button onClick={handleZoomIn} title="Aumentar Zoom" aria-label="Aumentar Zoom">+</button>
        <button onClick={handleZoomOut} title="Diminuir Zoom" aria-label="Diminuir Zoom">-</button>
        <button onClick={handleReset} title="Resetar posicao" aria-label="Resetar posicao">Reset</button>
      </div>
    </div>
  );
};

export default MapModal