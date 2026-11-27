import { useCurrentFrame } from "remotion";
import { fuenteTitulos } from "../../diseno/fuentes";
import { ACERO, type PropsIlustracion, ubicar } from "../estilo";
import { useIdSvg } from "../ids";

type SurtidorProps = PropsIlustracion & {
  /** Color del cartel de arriba. */
  readonly color?: string;
  /** Texto del cartel: "NAFTA", "GASOIL"… */
  readonly rotulo?: string;
  /** Número que muestra la pantalla. */
  readonly litros?: number;
  /**
   * Dónde está el pico de la manguera, en las coordenadas propias del
   * surtidor. Sin valor, la manguera queda colgada.
   */
  readonly pico?: { readonly x: number; readonly y: number };
  /** De qué lado sale la manguera. */
  readonly lado?: "derecha" | "izquierda";
  /** Intensidad del combustible circulando por la manguera, de 0 a 1. */
  readonly flujo?: number;
  readonly colorFlujo?: string;
};

const DESCANSO = { x: 74, y: -150 };

// Surtidor de combustible visto de frente. Unos 150 × 310.
export const Surtidor: React.FC<SurtidorProps> = ({
  x,
  y,
  escala,
  espejo,
  opacidad = 1,
  color = "#2FBF71",
  rotulo,
  litros,
  pico,
  lado = "derecha",
  flujo = 0,
  colorFlujo = "#F2F0EC",
}) => {
  const id = useIdSvg();
  const frame = useCurrentFrame();
  // La manguera se dibuja siempre hacia la derecha y, si hace falta, se espeja.
  const signo = lado === "derecha" ? 1 : -1;
  const punta = pico ? { x: pico.x * signo, y: pico.y } : DESCANSO;
  // La manguera cuelga más cuanto más cerca queda el pico.
  const caida = Math.max(20, 150 - Math.abs(punta.x - 60) * 0.25);
  const manguera = `M 60 -196 C 120 -196 ${60 + (punta.x - 60) * 0.35} ${Math.min(-8, punta.y + caida)} ${punta.x} ${punta.y}`;
  const haciaLaDerecha = punta.x >= 60;

  return (
    <g transform={ubicar(x, y, escala, espejo)} opacity={opacidad}>
      <defs>
        <linearGradient id={`${id}-cuerpo`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={ACERO.brillo} />
          <stop offset="0.6" stopColor={ACERO.claro} />
          <stop offset="1" stopColor={ACERO.medio} />
        </linearGradient>
      </defs>
      <ellipse cx={0} cy={3} rx={96} ry={9} fill="#000000" opacity={0.5} />
      <rect
        x={-72}
        y={-16}
        width={144}
        height={16}
        rx={4}
        fill={ACERO.sombra}
      />
      {/* Cuerpo */}
      <rect
        x={-58}
        y={-252}
        width={116}
        height={238}
        rx={14}
        fill={`url(#${id}-cuerpo)`}
      />
      <rect
        x={-58}
        y={-110}
        width={116}
        height={96}
        fill="#000000"
        opacity={0.12}
      />
      <rect x={-58} y={-118} width={116} height={8} fill={color} />
      {/* Cartel */}
      <rect x={-68} y={-306} width={136} height={62} rx={12} fill={color} />
      <rect
        x={-68}
        y={-306}
        width={136}
        height={20}
        rx={10}
        fill="#FFFFFF"
        opacity={0.18}
      />
      {rotulo ? (
        <text
          x={0}
          y={-265}
          fontFamily={fuenteTitulos}
          fontSize={25}
          fontWeight={800}
          letterSpacing={1}
          fill="#0D0D0C"
          textAnchor="middle"
        >
          {rotulo}
        </text>
      ) : null}
      {/* Pantalla */}
      <rect x={-44} y={-232} width={88} height={64} rx={7} fill="#0E1418" />
      <text
        x={36}
        y={-196}
        fontFamily={fuenteTitulos}
        fontSize={30}
        fontWeight={700}
        fill="#8DF0B0"
        textAnchor="end"
      >
        {litros === undefined ? "00,0" : litros.toFixed(1).replace(".", ",")}
      </text>
      <rect
        x={-36}
        y={-184}
        width={40}
        height={5}
        rx={2}
        fill="#8DF0B0"
        opacity={0.5}
      />
      {/* Botones y logo */}
      <rect x={-44} y={-156} width={24} height={14} rx={4} fill={color} />
      <rect
        x={-12}
        y={-156}
        width={24}
        height={14}
        rx={4}
        fill={ACERO.oscuro}
      />
      <rect x={20} y={-156} width={24} height={14} rx={4} fill={ACERO.oscuro} />
      <path
        d="M 0 -92 C 0 -92 -18 -68 -18 -56 a 18 18 0 0 0 36 0 C 18 -68 0 -92 0 -92 Z"
        fill={color}
        opacity={0.9}
      />
      <g transform={`scale(${signo} 1)`}>
        {/* Soporte del pico */}
        <rect
          x={56}
          y={-176}
          width={22}
          height={64}
          rx={6}
          fill={ACERO.sombra}
        />
        {/* Manguera */}
        <path
          d={manguera}
          fill="none"
          stroke="#111214"
          strokeWidth={11}
          strokeLinecap="round"
        />
        <path
          d={manguera}
          fill="none"
          stroke="#3A3D43"
          strokeWidth={3}
          strokeLinecap="round"
        />
        {flujo > 0 ? (
          <path
            d={manguera}
            fill="none"
            stroke={colorFlujo}
            strokeOpacity={flujo * 0.9}
            strokeWidth={4}
            strokeLinecap="round"
            strokeDasharray="14 20"
            strokeDashoffset={-frame * 4}
          />
        ) : null}
        {/* Pico */}
        <g
          transform={`translate(${punta.x} ${punta.y}) scale(${haciaLaDerecha ? 1 : -1} 1)`}
        >
          <path
            d="M -6 -12 L 16 -12 Q 24 -12 24 -4 L 24 6 L 8 6 L 8 22 Q 8 28 2 28 L -6 28 Z"
            fill={ACERO.sombra}
          />
          <path d="M 22 -8 L 46 -2 L 46 4 L 22 4 Z" fill={ACERO.claro} />
          <rect x={-6} y={-12} width={30} height={6} rx={3} fill={color} />
        </g>
      </g>
    </g>
  );
};
