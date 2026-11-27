import { useCurrentFrame } from "remotion";
import { ACERO, MATERIAL, type PropsIlustracion, ubicar } from "../estilo";
import { useIdSvg } from "../ids";
import { LineaFlujo } from "../simbolos/LineaFlujo";
import { TanqueIndustrial } from "./TanqueIndustrial";

type PlantaIndustrialProps = PropsIlustracion & {
  /** Color del producto: franjas de los tanques y líquido de las cañerías. */
  readonly color?: string;
  /** Texto sobre el tanque principal. */
  readonly rotulo?: string;
  /** Cuánta actividad muestra (humo, cañerías, luces), de 0 a 1. */
  readonly actividad?: number;
  /** Nivel de los tanques, de 0 a 1. */
  readonly nivel?: number;
};

// Planta industrial de biocombustibles: silos, nave de proceso, torres de
// destilación, chimeneas, cañerías y tanques. Unos 780 × 380.
export const PlantaIndustrial: React.FC<PlantaIndustrialProps> = ({
  x,
  y,
  escala,
  espejo,
  opacidad = 1,
  color = "#2FBF71",
  rotulo,
  actividad = 1,
  nivel = 0.7,
}) => {
  const id = useIdSvg();
  const frame = useCurrentFrame();

  const humo = (origenX: number, origenY: number, desfase: number) =>
    [0, 1, 2, 3].map((i) => {
      const t = ((frame + desfase + i * 22) % 88) / 88;
      return (
        <circle
          key={i}
          cx={origenX + t * 34 + Math.sin(t * 5 + i) * 6}
          cy={origenY - t * 90}
          r={9 + t * 20}
          fill="#C9CED6"
          opacity={(1 - t) * 0.3 * actividad}
        />
      );
    });

  return (
    <g transform={ubicar(x, y, escala, espejo)} opacity={opacidad}>
      <defs>
        <linearGradient id={`${id}-torre`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={ACERO.oscuro} />
          <stop offset="0.3" stopColor={ACERO.brillo} />
          <stop offset="1" stopColor={ACERO.sombra} />
        </linearGradient>
        <linearGradient id={`${id}-nave`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#59626E" />
          <stop offset="1" stopColor="#3A414B" />
        </linearGradient>
      </defs>
      <ellipse cx={0} cy={6} rx={400} ry={12} fill="#000000" opacity={0.45} />

      {/* Chimeneas con humo */}
      {humo(-190, -262, 0)}
      {humo(-122, -312, 40)}
      <rect
        x={-200}
        y={-256}
        width={20}
        height={256}
        fill={`url(#${id}-torre)`}
      />
      <rect x={-200} y={-256} width={20} height={14} fill="#D9482F" />
      <rect x={-200} y={-228} width={20} height={10} fill="#E9E6E0" />
      <rect
        x={-133}
        y={-306}
        width={22}
        height={306}
        fill={`url(#${id}-torre)`}
      />
      <rect x={-133} y={-306} width={22} height={14} fill="#D9482F" />
      <rect x={-133} y={-278} width={22} height={10} fill="#E9E6E0" />

      {/* Silos con cinta transportadora */}
      {[-346, -292, -238].map((px, i) => (
        <g key={px}>
          <rect
            x={px - 24}
            y={-208}
            width={48}
            height={176}
            fill={`url(#${id}-torre)`}
          />
          <path
            d={`M ${px - 26} -208 L ${px} -236 L ${px + 26} -208 Z`}
            fill={ACERO.medio}
          />
          <path
            d={`M ${px - 24} -32 L ${px - 8} -8 L ${px + 8} -8 L ${px + 24} -32 Z`}
            fill={ACERO.oscuro}
          />
          {[-170, -128, -86].map((py) => (
            <rect
              key={py}
              x={px - 24}
              y={py}
              width={48}
              height={3}
              fill="#000000"
              opacity={0.2}
            />
          ))}
          <path
            d={`M ${px - 18} -8 L ${px - 18} 0 M ${px + 18} -8 L ${px + 18} 0`}
            stroke={ACERO.sombra}
            strokeWidth={4}
          />
          {i === 0 ? null : null}
        </g>
      ))}
      <path
        d="M -388 -6 L -346 -246 L -238 -246"
        stroke={ACERO.medio}
        strokeWidth={7}
        fill="none"
        strokeLinejoin="round"
      />
      <path
        d="M -388 -6 L -346 -246 L -238 -246"
        stroke={ACERO.sombra}
        strokeWidth={2}
        fill="none"
        strokeDasharray="6 8"
      />
      <path
        d="M -368 -6 L -356 -120 M -388 -6 L -366 -120"
        stroke={ACERO.oscuro}
        strokeWidth={3}
      />

      {/* Nave de proceso con techo en diente de sierra */}
      <path
        d="M -168 0 L -168 -128 L -116 -166 L -116 -128 L -64 -166 L -64 -128 L -12 -166 L -12 -128 L 40 -166 L 40 0 Z"
        fill={`url(#${id}-nave)`}
      />
      <path
        d="M -168 -128 L -116 -166 L -116 -150 L -168 -112 Z M -116 -128 L -64 -166 L -64 -150 L -116 -112 Z M -64 -128 L -12 -166 L -12 -150 L -64 -112 Z M -12 -128 L 40 -166 L 40 -150 L -12 -112 Z"
        fill={MATERIAL.vidrio}
        opacity={0.5}
      />
      {[-150, -112, -74, -36, 2].map((px, i) => (
        <rect
          key={px}
          x={px}
          y={-92}
          width={24}
          height={30}
          rx={2}
          fill={MATERIAL.luz}
          opacity={
            (0.45 + 0.4 * Math.sin(frame / 14 + i * 2.1) ** 2) *
            (0.4 + 0.6 * actividad)
          }
        />
      ))}
      <rect x={-96} y={-46} width={64} height={46} fill="#252A31" />
      <path
        d="M -96 -34 L -32 -34 M -96 -22 L -32 -22 M -96 -10 L -32 -10"
        stroke="#3A414B"
        strokeWidth={2}
      />

      {/* Torres de destilación */}
      {[
        { px: 66, alto: 330 },
        { px: 112, alto: 280 },
      ].map(({ px, alto }) => (
        <g key={px}>
          <rect
            x={px - 15}
            y={-alto}
            width={30}
            height={alto}
            fill={`url(#${id}-torre)`}
          />
          <path
            d={`M ${px - 15} ${-alto} Q ${px} ${-alto - 22} ${px + 15} ${-alto} Z`}
            fill={ACERO.medio}
          />
          {new Array(Math.floor(alto / 58)).fill(null).map((_, i) => (
            <g key={i}>
              <rect
                x={px - 24}
                y={-alto + 40 + i * 58}
                width={48}
                height={5}
                fill={ACERO.sombra}
              />
              <path
                d={`M ${px - 24} ${-alto + 40 + i * 58} L ${px - 24} ${-alto + 26 + i * 58} L ${px + 24} ${-alto + 26 + i * 58} L ${px + 24} ${-alto + 40 + i * 58}`}
                stroke={ACERO.medio}
                strokeWidth={2}
                fill="none"
              />
            </g>
          ))}
          <circle
            cx={px}
            cy={-alto - 16}
            r={5}
            fill="#FF5A4D"
            opacity={
              (0.3 + 0.7 * (Math.sin(frame / 6 + px) > 0.2 ? 1 : 0)) * actividad
            }
          />
        </g>
      ))}
      <path
        d="M 66 -300 C 90 -330 96 -300 112 -262"
        stroke={ACERO.medio}
        strokeWidth={6}
        fill="none"
      />

      {/* Cañerías hacia los tanques */}
      {[150, 200, 250, 300, 350].map((px) => (
        <path
          key={px}
          d={`M ${px} -86 L ${px} 0`}
          stroke={ACERO.sombra}
          strokeWidth={5}
        />
      ))}
      <LineaFlujo
        d="M 40 -84 L 384 -84"
        color={color}
        grosor={12}
        flujo={actividad}
        colorFondo={ACERO.oscuro}
      />
      <LineaFlujo
        d="M 112 -110 L 150 -110 L 150 -62 L 384 -62"
        color={color}
        grosor={9}
        flujo={actividad}
        velocidad={2}
        colorFondo={ACERO.oscuro}
      />

      {/* Tanques de almacenamiento */}
      <TanqueIndustrial
        x={226}
        y={0}
        ancho={150}
        alto={196}
        color={color}
        nivel={nivel}
        rotulo={rotulo}
      />
      <TanqueIndustrial
        x={344}
        y={0}
        ancho={92}
        alto={150}
        color={color}
        nivel={nivel * 0.8}
      />
    </g>
  );
};
