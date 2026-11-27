import { limitar } from "../../diseno/animacion";
import { ACERO, type PropsIlustracion, ubicar } from "../estilo";

type CronometroProps = PropsIlustracion & {
  /** Vuelta de la aguja, de 0 a 1. El sector recorrido se pinta. */
  readonly avance?: number;
  readonly radio?: number;
  readonly color?: string;
};

// Cronómetro de mano con corona y botones. El punto de apoyo es el centro de
// la esfera.
export const Cronometro: React.FC<CronometroProps> = ({
  x,
  y,
  escala,
  espejo,
  opacidad = 1,
  avance = 0,
  radio = 120,
  color = "#FF4D63",
}) => {
  const a = limitar(avance);
  const angulo = -Math.PI / 2 + a * Math.PI * 2;
  const punta = {
    x: Math.cos(angulo) * radio * 0.78,
    y: Math.sin(angulo) * radio * 0.78,
  };
  const sector =
    a <= 0
      ? ""
      : a >= 0.999
        ? `M 0 ${-radio * 0.82} A ${radio * 0.82} ${radio * 0.82} 0 1 1 0 ${radio * 0.82} A ${radio * 0.82} ${radio * 0.82} 0 1 1 0 ${-radio * 0.82} Z`
        : `M 0 0 L 0 ${-radio * 0.82} A ${radio * 0.82} ${radio * 0.82} 0 ${a > 0.5 ? 1 : 0} 1 ${Math.cos(angulo) * radio * 0.82} ${Math.sin(angulo) * radio * 0.82} Z`;

  return (
    <g transform={ubicar(x, y, escala, espejo)} opacity={opacidad}>
      {/* Corona y botones */}
      <rect
        x={-radio * 0.14}
        y={-radio * 1.32}
        width={radio * 0.28}
        height={radio * 0.2}
        rx={4}
        fill={ACERO.claro}
      />
      <rect
        x={-radio * 0.07}
        y={-radio * 1.16}
        width={radio * 0.14}
        height={radio * 0.2}
        fill={ACERO.medio}
      />
      <rect
        x={-radio * 0.08}
        y={-radio * 1.22}
        width={radio * 0.16}
        height={radio * 0.18}
        rx={3}
        fill={ACERO.claro}
        transform={`rotate(42) translate(0 ${-radio * 0.02})`}
      />
      {/* Caja y esfera */}
      <circle r={radio * 1.06} fill={ACERO.medio} />
      <circle
        r={radio * 1.06}
        fill="none"
        stroke={ACERO.brillo}
        strokeWidth={4}
        opacity={0.5}
      />
      <circle r={radio * 0.94} fill="#F2F0EC" />
      {sector ? <path d={sector} fill={color} opacity={0.28} /> : null}
      {new Array(12).fill(null).map((_, i) => (
        <rect
          key={i}
          x={-3}
          y={-radio * 0.9}
          width={6}
          height={i % 3 === 0 ? radio * 0.16 : radio * 0.09}
          rx={2}
          fill="#2B2A28"
          transform={`rotate(${i * 30})`}
        />
      ))}
      <path
        d={`M 0 0 L ${punta.x} ${punta.y}`}
        stroke={color}
        strokeWidth={7}
        strokeLinecap="round"
      />
      <circle r={radio * 0.08} fill="#2B2A28" />
    </g>
  );
};
