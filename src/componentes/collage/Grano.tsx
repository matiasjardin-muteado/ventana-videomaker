import type React from "react";
import { AbsoluteFill, Img, random, staticFile, useCurrentFrame } from "remotion";

type GranoProps = {
  readonly opacidad?: number;
};

// Grano de papel impreso sobre toda la imagen. Cambia de lugar cada dos
// cuadros, como el grano de una animación hecha a mano.
export const Grano: React.FC<GranoProps> = ({ opacidad = 0.14 }) => {
  const frame = useCurrentFrame();
  const paso = Math.floor(frame / 2);
  const x = Math.round(random(`grano-x-${paso}`) * 300);
  const y = Math.round(random(`grano-y-${paso}`) * 300);
  return (
    <AbsoluteFill style={{ overflow: "hidden", pointerEvents: "none" }}>
      <Img
        src={staticFile("texturas/grano.webp")}
        style={{
          position: "absolute",
          left: -x,
          top: -y,
          width: 2400,
          height: 2400,
          mixBlendMode: "overlay",
          opacity: opacidad,
        }}
      />
    </AbsoluteFill>
  );
};
