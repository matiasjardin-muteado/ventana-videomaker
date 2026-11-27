import { ACERO, MATERIAL, type PropsIlustracion, ubicar } from "../estilo";
import { useIdSvg } from "../ids";
import { Rueda } from "./Rueda";

type CosechadoraProps = PropsIlustracion & {
  readonly color?: string;
  /** Giro de las ruedas en grados (ver `giroPorAvance`). */
  readonly giro?: number;
  /** Giro del molinete delantero, en grados. */
  readonly molinete?: number;
};

// Cosechadora de costado, con el cabezal a la derecha. Unos 520 × 300.
export const Cosechadora: React.FC<CosechadoraProps> = ({
  x,
  y,
  escala,
  espejo,
  opacidad = 1,
  color = "#E0672B",
  giro = 0,
  molinete = 0,
}) => {
  const id = useIdSvg();

  return (
    <g transform={ubicar(x, y, escala, espejo)} opacity={opacidad}>
      <defs>
        <linearGradient id={`${id}-chapa`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.28" />
          <stop offset="0.5" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="1" stopColor="#000000" stopOpacity="0.32" />
        </linearGradient>
        <linearGradient id={`${id}-vidrio`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4F87AC" />
          <stop offset="1" stopColor={MATERIAL.vidrioOscuro} />
        </linearGradient>
      </defs>
      <ellipse cx={10} cy={3} rx={270} ry={12} fill="#000000" opacity={0.55} />
      {/* Tubo de descarga */}
      <g transform="rotate(-14 -60 -232)">
        <rect
          x={-262}
          y={-240}
          width={210}
          height={16}
          rx={7}
          fill={ACERO.claro}
        />
        <rect
          x={-262}
          y={-240}
          width={210}
          height={5}
          rx={2}
          fill="#FFFFFF"
          opacity={0.35}
        />
        <path
          d="M -262 -240 L -276 -238 L -280 -214 L -262 -224 Z"
          fill={ACERO.medio}
        />
      </g>
      {/* Tolva de granos */}
      <path
        d="M -176 -200 L -190 -238 L 14 -238 L 4 -200 Z"
        fill={ACERO.oscuro}
      />
      <path d="M -180 -238 Q -90 -262 6 -238 Z" fill="#E0A21A" />
      {/* Escape */}
      <rect x={28} y={-304} width={9} height={44} fill={ACERO.oscuro} />
      {/* Cuerpo */}
      <path
        id={`${id}-cuerpo`}
        d="M -222 -70 L -234 -150 Q -234 -200 -196 -200 L 44 -200 L 62 -124 L 62 -70 Z"
        fill={color}
      />
      <use href={`#${id}-cuerpo`} fill={`url(#${id}-chapa)`} />
      <path
        d="M -228 -112 L 62 -112 L 62 -70 L -222 -70 Z"
        fill="#000000"
        opacity={0.2}
      />
      <rect
        x={-200}
        y={-176}
        width={170}
        height={10}
        rx={5}
        fill="#FFFFFF"
        opacity={0.85}
      />
      {[-190, -160, -130, -100].map((px) => (
        <rect
          key={px}
          x={px}
          y={-150}
          width={16}
          height={26}
          rx={3}
          fill="#000000"
          opacity={0.28}
        />
      ))}
      {/* Cabina */}
      <path
        d="M 40 -200 L 40 -264 Q 40 -274 50 -274 L 112 -274 Q 122 -274 126 -264 L 142 -200 Z"
        fill={ACERO.sombra}
      />
      <path
        d="M 50 -206 L 50 -264 L 110 -264 L 130 -206 Z"
        fill={`url(#${id}-vidrio)`}
      />
      <path
        d="M 60 -260 L 76 -260 L 66 -210 L 54 -210 Z"
        fill="#FFFFFF"
        opacity={0.16}
      />
      <rect x={36} y={-280} width={96} height={10} rx={5} fill={color} />
      {/* Embocador */}
      <path d="M 62 -134 L 184 -78 L 184 -36 L 62 -78 Z" fill={ACERO.oscuro} />
      <path d="M 62 -134 L 184 -78 L 184 -70 L 62 -124 Z" fill={ACERO.medio} />
      {/* Cabezal */}
      <path d="M 168 -40 L 266 -40 L 272 -18 L 168 -18 Z" fill={color} />
      <path
        d="M 168 -40 L 266 -40 L 272 -18 L 168 -18 Z"
        fill="#000000"
        opacity={0.25}
      />
      <path d="M 168 -18 L 284 -18 L 278 -10 L 168 -10 Z" fill={ACERO.medio} />
      <g transform={`translate(224 -68) rotate(${molinete})`}>
        <circle r={44} fill="none" stroke={ACERO.claro} strokeWidth={4} />
        {[0, 60, 120, 180, 240, 300].map((angulo) => (
          <g key={angulo} transform={`rotate(${angulo})`}>
            <rect x={-2.5} y={-44} width={5} height={44} fill={ACERO.medio} />
            <rect
              x={-10}
              y={-50}
              width={20}
              height={9}
              rx={3}
              fill={ACERO.brillo}
            />
          </g>
        ))}
        <circle r={9} fill={ACERO.sombra} />
      </g>
      {/* Ruedas: la delantera es la grande */}
      <Rueda cx={20} cy={-58} r={58} giro={giro} colorLlanta="#E9C24A" />
      <Rueda
        cx={-172}
        cy={-34}
        r={34}
        giro={giro * (58 / 34)}
        colorLlanta="#E9C24A"
      />
    </g>
  );
};
