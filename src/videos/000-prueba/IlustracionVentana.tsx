import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Trazo } from "../../componentes/Trazo";
import { COLOR } from "../../diseno/tema";

const MARCO =
  "M 66 30 H 334 A 36 36 0 0 1 370 66 V 334 A 36 36 0 0 1 334 370 H 66 A 36 36 0 0 1 30 334 V 66 A 36 36 0 0 1 66 30 Z";

type IlustracionVentanaProps = {
  readonly tamano?: number;
  /** Frame de la escena en que empieza a dibujarse. */
  readonly inicio?: number;
};

// Ilustración propia de este video: una ventana que se dibuja y amanece.
export const IlustracionVentana: React.FC<IlustracionVentanaProps> = ({
  tamano = 430,
  inicio = 0,
}) => {
  const frame = useCurrentFrame() - inicio;
  const { fps } = useVideoConfig();

  return (
    <svg
      width={tamano}
      height={tamano}
      viewBox="0 0 400 400"
      style={{ flexShrink: 0, overflow: "visible" }}
    >
      <defs>
        <clipPath id="ventana-recorte">
          <path d={MARCO} />
        </clipPath>
      </defs>
      <g clipPath="url(#ventana-recorte)">
        <rect
          x={30}
          y={30}
          width={340}
          height={340}
          fill="#CFE4F7"
          opacity={interpolate(frame, [0.6 * fps, 1.1 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        />
        <circle
          cx={266}
          cy={interpolate(frame, [1 * fps, 2.1 * fps], [430, 138], {
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
          r={48}
          fill={COLOR.amarillo}
        />
        <path
          d="M 30 292 Q 120 204 220 272 T 370 248 V 370 H 30 Z"
          fill="#62B38F"
          style={{
            translate: interpolate(
              frame,
              [0.75 * fps, 1.5 * fps],
              ["0px 170px", "0px 0px"],
              {
                easing: Easing.bezier(0.16, 1, 0.3, 1),
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              },
            ),
          }}
        />
        <path
          d="M 30 334 Q 140 256 250 322 T 370 302 V 370 H 30 Z"
          fill={COLOR.verde}
          style={{
            translate: interpolate(
              frame,
              [0.9 * fps, 1.65 * fps],
              ["0px 130px", "0px 0px"],
              {
                easing: Easing.bezier(0.16, 1, 0.3, 1),
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              },
            ),
          }}
        />
      </g>
      <Trazo d="M 200 30 V 370" inicio={inicio + 0.7 * fps} grosor={12} />
      <Trazo d="M 30 200 H 370" inicio={inicio + 0.85 * fps} grosor={12} />
      <Trazo d={MARCO} inicio={inicio} duracion={0.9 * fps} grosor={16} />
    </svg>
  );
};
