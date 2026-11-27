import { useCurrentFrame } from "remotion";
import { ACERO, MATERIAL, type PropsIlustracion, ubicar } from "../estilo";

type PuertoProps = PropsIlustracion & {
  readonly ancho?: number;
};

// Muelle de descarga de combustibles: plataforma, brazos de carga y defensas.
// El punto de apoyo es el nivel del agua. Unos 300 × 200.
export const Puerto: React.FC<PuertoProps> = ({
  x,
  y,
  escala,
  espejo,
  opacidad = 1,
  ancho = 300,
}) => {
  const mitad = ancho / 2;

  return (
    <g transform={ubicar(x, y, escala, espejo)} opacity={opacidad}>
      {/* Pilotes y plataforma */}
      {[-mitad + 24, -mitad * 0.3, mitad * 0.35, mitad - 24].map((px) => (
        <rect
          key={px}
          x={px - 7}
          y={-40}
          width={14}
          height={70}
          fill={ACERO.sombra}
        />
      ))}
      <rect
        x={-mitad}
        y={-56}
        width={ancho}
        height={20}
        rx={3}
        fill="#5A6470"
      />
      <rect x={-mitad} y={-56} width={ancho} height={6} fill="#7A8592" />
      {[-mitad + 10, mitad - 26].map((px) => (
        <rect
          key={px}
          x={px}
          y={-70}
          width={16}
          height={16}
          rx={4}
          fill="#F2B632"
        />
      ))}
      {/* Brazos de carga articulados */}
      {[-40, 30].map((px) => (
        <g
          key={px}
          stroke={ACERO.claro}
          strokeWidth={7}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        >
          <path
            d={`M ${px} -56 L ${px} -150 L ${px + 70} -186 L ${px + 110} -120`}
          />
          <circle cx={px} cy={-150} r={7} fill={ACERO.oscuro} stroke="none" />
          <circle
            cx={px + 70}
            cy={-186}
            r={7}
            fill={ACERO.oscuro}
            stroke="none"
          />
        </g>
      ))}
      {/* Cañería hacia tierra y caseta */}
      <rect
        x={-mitad}
        y={-76}
        width={mitad + 30}
        height={8}
        rx={4}
        fill={ACERO.medio}
      />
      <rect x={-mitad + 8} y={-112} width={48} height={56} fill="#4A525C" />
      <rect
        x={-mitad + 18}
        y={-102}
        width={14}
        height={14}
        fill={MATERIAL.luz}
        opacity={0.8}
      />
      <rect x={-mitad + 4} y={-118} width={56} height={8} fill="#6B7480" />
    </g>
  );
};

type AguaProps = {
  readonly x?: number;
  /** Nivel de la superficie. */
  readonly y?: number;
  readonly ancho?: number;
  readonly alto?: number;
  readonly color?: string;
};

// Franja de agua con olas suaves que se mueven.
export const Agua: React.FC<AguaProps> = ({
  x = 0,
  y = 0,
  ancho = 1080,
  alto = 160,
  color = MATERIAL.agua,
}) => {
  const frame = useCurrentFrame();
  const ola = (desfase: number, amplitud: number, paso: number) => {
    const puntos = [];
    for (let px = 0; px <= ancho; px += paso) {
      puntos.push(
        `${x + px} ${(y + Math.sin(px / 46 + frame / 14 + desfase) * amplitud).toFixed(1)}`,
      );
    }
    return puntos.join(" L ");
  };

  return (
    <g>
      <path
        d={`M ${ola(0, 5, 24)} L ${x + ancho} ${y + alto} L ${x} ${y + alto} Z`}
        fill={color}
      />
      <path
        d={`M ${ola(1.4, 4, 24)}`}
        transform="translate(0 22)"
        stroke="#FFFFFF"
        strokeOpacity={0.14}
        strokeWidth={4}
        fill="none"
        strokeLinecap="round"
      />
      <path
        d={`M ${ola(3, 4, 24)}`}
        transform="translate(0 52)"
        stroke="#FFFFFF"
        strokeOpacity={0.09}
        strokeWidth={4}
        fill="none"
        strokeLinecap="round"
      />
    </g>
  );
};
