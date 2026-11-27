import { ACERO, PIEL, type PropsIlustracion, ubicar } from "../estilo";

export type RolTrabajador = "rural" | "operario" | "conductor" | "tecnico";

type TrabajadorProps = PropsIlustracion & {
  readonly rol: RolTrabajador;
  /** Ángulo del brazo derecho, en grados. 0 = caído; 150 = levantado. */
  readonly brazo?: number;
  /** Tono de piel: 0, 1 o 2. */
  readonly tono?: 0 | 1 | 2;
};

const ROPA = {
  rural: { camisa: "#6FA8DC", pantalon: "#8A7A52", calzado: "#3B2D20" },
  operario: { camisa: "#F2812B", pantalon: "#2E3F5C", calzado: "#17181B" },
  conductor: { camisa: "#8D96A3", pantalon: "#34425A", calzado: "#17181B" },
  tecnico: { camisa: "#2F5FA8", pantalon: "#2F5FA8", calzado: "#17181B" },
} as const;

// Persona de pie, de frente, con la ropa de su oficio. Unos 90 × 210.
export const Trabajador: React.FC<TrabajadorProps> = ({
  x,
  y,
  escala,
  espejo,
  opacidad = 1,
  rol,
  brazo = 8,
  tono = 0,
}) => {
  const ropa = ROPA[rol];
  const piel = PIEL[tono];

  return (
    <g transform={ubicar(x, y, escala, espejo)} opacity={opacidad}>
      <ellipse cx={0} cy={3} rx={42} ry={7} fill="#000000" opacity={0.5} />
      {/* Piernas y calzado */}
      <rect
        x={-19}
        y={-92}
        width={17}
        height={86}
        rx={7}
        fill={ropa.pantalon}
      />
      <rect x={2} y={-92} width={17} height={86} rx={7} fill={ropa.pantalon} />
      <rect
        x={-19}
        y={-92}
        width={38}
        height={22}
        rx={6}
        fill={ropa.pantalon}
      />
      <path
        d="M -24 0 Q -24 -12 -12 -12 L -2 -12 L -2 0 Z"
        fill={ropa.calzado}
      />
      <path d="M 24 0 Q 24 -12 12 -12 L 2 -12 L 2 0 Z" fill={ropa.calzado} />
      {/* Brazo izquierdo */}
      <g transform="translate(-27 -150) rotate(8)">
        <rect x={-7} y={0} width={14} height={64} rx={7} fill={ropa.camisa} />
        <circle cx={0} cy={68} r={8} fill={piel} />
      </g>
      {/* Torso */}
      <path
        d="M -30 -156 Q -30 -164 -22 -164 L 22 -164 Q 30 -164 30 -156 L 24 -84 L -24 -84 Z"
        fill={ropa.camisa}
      />
      {rol === "operario" ? (
        <>
          <path
            d="M -30 -112 L 30 -112 L 29 -100 L -29 -100 Z M -30 -138 L 30 -138 L 30 -127 L -30 -127 Z"
            fill="#F5F0A6"
          />
          <path
            d="M -6 -164 L 0 -150 L 6 -164 Z"
            fill="#17181B"
            opacity={0.35}
          />
        </>
      ) : null}
      {rol === "tecnico" ? (
        <>
          <path
            d="M -18 -164 L -12 -164 L -10 -120 L -16 -120 Z M 18 -164 L 12 -164 L 10 -120 L 16 -120 Z"
            fill="#1F4279"
          />
          <rect x={-16} y={-126} width={32} height={26} rx={4} fill="#1F4279" />
        </>
      ) : null}
      {rol === "rural" ? (
        <path
          d="M -12 -164 L 0 -146 L 12 -164 L 6 -164 L 0 -154 L -6 -164 Z"
          fill="#D9482F"
        />
      ) : null}
      {rol === "conductor" ? (
        <path d="M -8 -164 L 0 -152 L 8 -164 Z" fill="#FFFFFF" opacity={0.7} />
      ) : null}
      <rect
        x={-24}
        y={-90}
        width={48}
        height={8}
        rx={3}
        fill="#000000"
        opacity={0.3}
      />
      {/* Brazo derecho, con herramienta si es técnico */}
      <g transform={`translate(27 -150) rotate(${-brazo})`}>
        <rect x={-7} y={0} width={14} height={64} rx={7} fill={ropa.camisa} />
        <circle cx={0} cy={68} r={8} fill={piel} />
        {rol === "tecnico" ? (
          <g transform="translate(0 70) rotate(18)">
            <rect
              x={-3.5}
              y={-6}
              width={7}
              height={44}
              rx={3}
              fill={ACERO.claro}
            />
            <path
              d="M -11 38 A 11 11 0 1 0 11 38 L 5 38 L 5 46 L -5 46 L -5 38 Z"
              fill={ACERO.claro}
            />
          </g>
        ) : null}
      </g>
      {/* Cabeza */}
      <rect x={-7} y={-172} width={14} height={12} fill={piel} />
      <circle cx={0} cy={-186} r={19} fill={piel} />
      <circle cx={-19} cy={-186} r={4} fill={piel} />
      <circle cx={19} cy={-186} r={4} fill={piel} />
      {/* Sombrero, casco o gorra */}
      {rol === "rural" ? (
        <>
          <ellipse cx={0} cy={-198} rx={36} ry={8} fill="#C9A96A" />
          <path
            d="M -19 -198 Q -19 -224 0 -224 Q 19 -224 19 -198 Z"
            fill="#D9BC80"
          />
          <rect x={-19} y={-204} width={38} height={6} fill="#6B4E2A" />
        </>
      ) : null}
      {rol === "operario" || rol === "tecnico" ? (
        <>
          <path
            d="M -22 -194 Q -22 -220 0 -220 Q 22 -220 22 -194 Z"
            fill={rol === "operario" ? "#F2C230" : "#F1EEE7"}
          />
          <rect
            x={-26}
            y={-198}
            width={52}
            height={7}
            rx={3}
            fill={rol === "operario" ? "#D9A719" : "#CFCBC2"}
          />
          <rect
            x={-3}
            y={-220}
            width={6}
            height={22}
            fill="#FFFFFF"
            opacity={0.3}
          />
        </>
      ) : null}
      {rol === "conductor" ? (
        <>
          <path
            d="M -20 -194 Q -20 -214 0 -214 Q 20 -214 20 -194 Z"
            fill="#2B3B55"
          />
          <path
            d="M 6 -198 L 34 -196 Q 36 -190 30 -190 L 6 -192 Z"
            fill="#1E2A3E"
          />
        </>
      ) : null}
    </g>
  );
};
